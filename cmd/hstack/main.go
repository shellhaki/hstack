// Command hstack installs skills and worker definitions for supported coding agents.
//
//	hstack            install for Claude Code (same as `hstack install`)
//	hstack install    [--agent claude|muse|codex|hermes]
//	hstack models     show the model list used to validate workers (live from the harness's catalog when it has one)
//	hstack status     show the saved setup
//	hstack uninstall  remove the installed links and setup
package main

import (
	"bufio"
	"encoding/json"
	"flag"
	"fmt"
	"io/fs"
	"os"
	"os/exec"
	"path/filepath"
	"strings"

	"github.com/shellhaki/hstack"
)

var version = "dev"

type Model struct {
	ID    string   `json:"id"`
	Alias string   `json:"alias"`
	Name  string   `json:"name"`
	Names []string `json:"names"`
	Note  string   `json:"note"`
}

type ModelList struct {
	Updated       string  `json:"updated"`
	DefaultWorker string  `json:"default_worker"`
	OrderNote     string  `json:"order_note"`
	Models        []Model `json:"models"`
	Benchmarks    []struct {
		Name  string `json:"name"`
		Tests string `json:"tests"`
	} `json:"benchmarks"`
}

type Config struct {
	Version int    `json:"version"`
	Agent   string `json:"agent"`
	Home    string `json:"home"`
}

func home() string       { h, _ := os.UserHomeDir(); return h }
func hstackHome() string { return filepath.Join(home(), ".config", "hstack") }
func configPath() string { return filepath.Join(hstackHome(), "config.json") }
func claudeHome() string {
	if d := os.Getenv("CLAUDE_CONFIG_DIR"); d != "" {
		return d
	}
	return filepath.Join(home(), ".claude")
}

func bold(s string) string { return "\033[1m" + s + "\033[0m" }
func dim(s string) string  { return "\033[2m" + s + "\033[0m" }

// agentsHome is the shared skills root that Muse Code and Codex read (Muse also reads ~/.claude/skills).
func agentsHome() string { return filepath.Join(home(), ".agents") }

// skillTargets lists where an agent loads skills and sub-agents from.
func skillTargets(agent string) (skills string, agents string) {
	if agent == "hermes" {
		// Hermes has no sub-agent files: a worker is a separate `hermes chat`
		// process whose prompt points at <home>/agents/hstack-worker.md.
		// $HERMES_HOME covers profiles: `hermes -p <profile>` points it at
		// the profile's home.
		return filepath.Join(hermesHome(), "skills"), ""
	}
	if agent == "muse" || agent == "codex" {
		// Muse has no sub-agent files: its workers read <home>/agents/*.md as instructions.
		// Codex sub-agents are TOML files written by installCodexAgents instead of links.
		return filepath.Join(agentsHome(), "skills"), ""
	}
	return filepath.Join(claudeHome(), "skills"), filepath.Join(claudeHome(), "agents")
}

func loadModels(agent string) (*ModelList, error) {
	b, err := hstack.Assets.ReadFile("models/" + agent + ".json")
	if err != nil {
		return nil, err
	}
	var m ModelList
	return &m, json.Unmarshal(b, &m)
}

var in = bufio.NewReader(os.Stdin)

func ask(prompt, def string) string {
	fmt.Printf("%s [%s]: ", prompt, def)
	line, err := in.ReadString('\n')
	line = strings.TrimSpace(line)
	if line == "" || err != nil {
		return def
	}
	return line
}

// Collect the public names from the packaged frontmatter. Topic guides may be
// several directories below a skill, even on hosts with a flat skill picker.
func skillPaths() (map[string]string, error) {
	result := make(map[string]string)
	err := fs.WalkDir(hstack.Assets, "skills", func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		// Skills copied from other projects are read through the hstack skill that holds them.
		if entry.IsDir() && entry.Name() == "third_party" {
			return fs.SkipDir
		}
		if entry.IsDir() || entry.Name() != "SKILL.md" {
			return nil
		}
		data, err := hstack.Assets.ReadFile(path)
		if err != nil {
			return err
		}
		lines := strings.SplitN(string(data), "\n", 4)
		if len(lines) < 3 || lines[0] != "---" || !strings.HasPrefix(lines[1], "name: ") {
			return fmt.Errorf("missing skill name in %s", path)
		}
		name := strings.TrimSpace(strings.TrimPrefix(lines[1], "name: "))
		if name != "hstack" && (!strings.HasPrefix(name, "hstack-") || strings.ContainsFunc(name, func(r rune) bool {
			return !(r >= 'a' && r <= 'z' || r >= '0' && r <= '9' || r == '-')
		})) {
			return fmt.Errorf("invalid skill name %q in %s", name, path)
		}
		if prior, ok := result[name]; ok {
			return fmt.Errorf("duplicate %s in %s and %s", name, prior, path)
		}
		result[name] = filepath.Dir(path)
		return nil
	})
	return result, err
}

func ownsLink(path, root string) bool {
	dest, err := os.Readlink(path)
	if err != nil {
		return false
	}
	if !filepath.IsAbs(dest) {
		dest = filepath.Join(filepath.Dir(path), dest)
	}
	rel, err := filepath.Rel(root, dest)
	return err == nil && filepath.IsLocal(rel) && rel != "."
}

// Prepare a complete bundle on the same volume before replacing installed files.
// Keep the previous directories for rollback until every rename has succeeded.
func replaceAssets(dst string) error {
	if err := os.MkdirAll(dst, 0755); err != nil {
		return err
	}
	stage, err := os.MkdirTemp(dst, ".install-")
	if err != nil {
		return err
	}
	cleanup := true
	defer func() {
		if cleanup {
			os.RemoveAll(stage)
		}
	}()
	err = fs.WalkDir(hstack.Assets, ".", func(p string, d fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		target := filepath.Join(stage, p)
		if d.IsDir() {
			return os.MkdirAll(target, 0o755)
		}
		b, err := hstack.Assets.ReadFile(p)
		if err != nil {
			return err
		}
		return os.WriteFile(target, b, 0o644)
	})
	if err != nil {
		return err
	}

	type move struct{ from, to string }
	var applied []move
	rename := func(from, to string) error {
		if err := os.Rename(from, to); err != nil {
			for i := len(applied) - 1; i >= 0; i-- {
				m := applied[i]
				if rollback := os.Rename(m.to, m.from); rollback != nil {
					cleanup = false
					return fmt.Errorf("install failed (%v), recovery files retained at %s: %w", err, stage, rollback)
				}
			}
			return err
		}
		applied = append(applied, move{from, to})
		return nil
	}
	groups := []string{"skills", "agents", "models"}
	existing := make(map[string]bool)
	for _, group := range groups {
		path := filepath.Join(dst, group)
		info, err := os.Lstat(path)
		if os.IsNotExist(err) {
			continue
		}
		if err != nil {
			return err
		}
		if !info.IsDir() {
			return fmt.Errorf("refusing to replace non-directory %s", path)
		}
		existing[group] = true
	}
	for _, group := range groups {
		live := filepath.Join(dst, group)
		if existing[group] {
			if err := rename(live, filepath.Join(stage, "old-"+group)); err != nil {
				return err
			}
		}
		if err := rename(filepath.Join(stage, group), live); err != nil {
			return err
		}
	}
	return nil
}

// install extracts the embedded files into ~/.config/hstack and links skills (and, for Claude Code,
// sub-agents) where the agent loads them.
func install(agent string) error {
	paths, err := skillPaths()
	if err != nil {
		return err
	}
	dst := hstackHome()
	if err := replaceAssets(dst); err != nil {
		return err
	}
	link := func(src, dest string) error {
		if fi, err := os.Lstat(dest); err == nil {
			if fi.Mode()&os.ModeSymlink == 0 || !ownsLink(dest, dst) {
				fmt.Printf("  skip %s: exists and is not an hstack link\n", dest)
				return nil
			}
			if current, _ := os.Readlink(dest); current == src {
				return nil
			}
			if err := os.Remove(dest); err != nil {
				return err
			}
		}
		if err := os.Symlink(src, dest); err != nil {
			return err
		}
		fmt.Printf("  %s %s\n", dim("linked"), dest)
		return nil
	}
	skillsDir, agentsDir := skillTargets(agent)
	for sub, target := range map[string]string{"skills": skillsDir, "agents": agentsDir} {
		if target == "" {
			continue
		}
		if err := os.MkdirAll(target, 0o755); err != nil {
			return err
		}
		// Drop our links whose skill or agent no longer exists.
		old, err := os.ReadDir(target)
		if err != nil {
			return err
		}
		for _, e := range old {
			p := filepath.Join(target, e.Name())
			if ownsLink(p, filepath.Join(dst, sub)) && (e.Name() == "hstack" || strings.HasPrefix(e.Name(), "hstack-")) {
				if _, err := os.Stat(p); os.IsNotExist(err) {
					if err := os.Remove(p); err != nil {
						return err
					}
					fmt.Printf("  %s %s\n", dim("removed"), p)
				}
			}
		}
		if sub == "skills" {
			for name, relative := range paths {
				if err := link(filepath.Join(dst, relative), filepath.Join(target, name)); err != nil {
					return err
				}
			}
			continue
		}
		entries, err := os.ReadDir(filepath.Join(dst, sub))
		if err != nil {
			return err
		}
		for _, e := range entries {
			if err := link(filepath.Join(dst, sub, e.Name()), filepath.Join(target, e.Name())); err != nil {
				return err
			}
		}
	}
	if agent == "codex" {
		return installCodexAgents()
	}
	return nil
}

func cmdInstall(args []string) error {
	fl := flag.NewFlagSet("install", flag.ExitOnError)
	agent := fl.String("agent", "claude", "harness: claude (Claude Code), muse (Muse Code), codex (Codex) or hermes (Hermes Agent)")
	_ = fl.Parse(args)

	names := map[string]string{"claude": "Claude Code", "muse": "Muse Code", "codex": "Codex", "hermes": "Hermes Agent"}
	if names[*agent] == "" {
		return fmt.Errorf("unknown --agent %q (use claude, muse, codex or hermes)", *agent)
	}
	fmt.Println(bold("hstack") + dim("  small models do the work, frontier models direct it"))
	fmt.Println("Installing for " + names[*agent])
	if _, err := exec.LookPath(*agent); err != nil {
		fmt.Printf("  note: `%s` is not on your PATH; installing anyway.\n", *agent)
	}
	if err := install(*agent); err != nil {
		return err
	}
	cfg := Config{Version: 3, Agent: *agent, Home: hstackHome()}
	b, _ := json.MarshalIndent(cfg, "", "  ")
	if err := os.WriteFile(configPath(), append(b, '\n'), 0o644); err != nil {
		return err
	}

	fmt.Println()
	fmt.Println(bold("Done.") + " In a session, run  /hstack  to turn the guides on (or  /hstack-team  to direct a smaller worker).")
	return nil
}

func cmdModels(args []string) error {
	fl := flag.NewFlagSet("models", flag.ContinueOnError)
	agent := fl.String("agent", "", "harness: claude, muse, codex or hermes (default: the one saved by install)")
	frontier := fl.String("frontier", "", "the session's model id; picks the harness by its prefix when --agent is not set (in Hermes always pass --agent hermes: its model ids overlap other harnesses)")
	asJSON := fl.Bool("json", false, "print [{id, name, alias, note, rank}], most to least capable")
	if err := fl.Parse(args); err != nil {
		return err
	}
	a := *agent
	if a == "" && fl.NArg() > 0 {
		a = fl.Arg(0) // older form: hstack models codex
	}
	if a == "" && *frontier != "" {
		var err error
		if a, err = agentForModel(*frontier); err != nil {
			return err
		}
	}
	if a == "" {
		a = "claude"
		if b, err := os.ReadFile(configPath()); err == nil {
			var c Config
			if json.Unmarshal(b, &c) == nil && c.Agent != "" {
				a = c.Agent
			}
		}
	}
	if a != "claude" && a != "muse" && a != "codex" && a != "hermes" {
		return fmt.Errorf("unknown agent %q (use claude, muse, codex or hermes)", a)
	}
	list, err := modelList(a)
	if err != nil {
		return err
	}
	if *asJSON {
		fmt.Fprintln(os.Stderr, "source: "+list.Source)
		b, err := json.MarshalIndent(list.Rows, "", "  ")
		if err != nil {
			return err
		}
		fmt.Println(string(b))
		return nil
	}
	fmt.Println(bold(a + " models, most to least capable"))
	fmt.Println(dim("source: " + list.Source))
	for i, m := range list.Rows {
		note := ""
		if m.Note != "" {
			note = "  " + dim(m.Note)
		}
		fmt.Printf("  %d. %-28s %-22s %s%s\n", i+1, m.Name, m.Alias, dim(m.ID), note)
	}
	if list.OrderNote != "" {
		fmt.Println("\n" + dim(list.OrderNote))
	}
	return nil
}

func cmdStatus() error {
	b, err := os.ReadFile(configPath())
	if err != nil {
		fmt.Println("hstack is not set up yet. Run: hstack")
		return nil
	}
	fmt.Print(string(b))
	return nil
}

func cmdUninstall() error {
	targets := map[string][]string{
		"skills": {filepath.Join(claudeHome(), "skills"), filepath.Join(agentsHome(), "skills"), filepath.Join(hermesHome(), "skills")},
		"agents": {filepath.Join(claudeHome(), "agents")},
	}
	for sub, dirs := range targets {
		for _, dir := range dirs {
			entries, err := os.ReadDir(dir)
			if os.IsNotExist(err) {
				continue
			}
			if err != nil {
				return err
			}
			for _, entry := range entries {
				path := filepath.Join(dir, entry.Name())
				if (entry.Name() == "hstack" || strings.HasPrefix(entry.Name(), "hstack-")) && ownsLink(path, filepath.Join(hstackHome(), sub)) {
					if err := os.Remove(path); err != nil {
						return err
					}
					fmt.Println("  removed", path)
				}
			}
		}
	}
	removeCodexAgents()
	if strings.EqualFold(ask("Remove "+hstackHome()+" too? (y/N)", "N"), "y") {
		if err := os.RemoveAll(hstackHome()); err != nil {
			return err
		}
		fmt.Println("  removed", hstackHome())
	}
	return nil
}

func main() {
	cmd, args := "install", []string{}
	if len(os.Args) > 1 {
		cmd, args = os.Args[1], os.Args[2:]
		if cmd == "--agent" || strings.HasPrefix(cmd, "--agent=") {
			cmd, args = "install", os.Args[1:]
		}
	}
	var err error
	switch cmd {
	case "install":
		err = cmdInstall(args)
	case "models":
		err = cmdModels(args)
	case "status":
		err = cmdStatus()
	case "uninstall":
		err = cmdUninstall()
	case "version", "--version":
		fmt.Println("hstack", version)
	case "help", "-h", "--help":
		fmt.Println("usage: hstack [install [--agent claude|muse|codex|hermes]|models [--agent claude|muse|codex|hermes] [--frontier <model id>] [--json]|status|uninstall|version]")
	default:
		err = fmt.Errorf("unknown command %q (try: hstack help)", cmd)
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, "error:", err)
		os.Exit(1)
	}
}
