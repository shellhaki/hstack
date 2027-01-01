package main

import (
	"bufio"
	"io/fs"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/shellhaki/hstack"
)

// Go leaves vendor directories out of module downloads, so `go install ...@main` would silently
// build a CLI without their files. A checkout still has them, so other tests can't notice.
func TestNoVendorDirectories(t *testing.T) {
	err := fs.WalkDir(hstack.Assets, ".", func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if entry.IsDir() && entry.Name() == "vendor" {
			t.Errorf("%s would be missing after go install; use third_party instead", path)
		}
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
}

// The Blender tools import _bpyx.py from their own folder. A plain go:embed pattern drops names that
// start with "_", so compare the bundle with the files on disk.
func TestBlenderToolsAreComplete(t *testing.T) {
	const dir = "skills/hstack-blender/third_party"
	files := 0
	err := filepath.WalkDir(filepath.Join("..", "..", dir), func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if entry.IsDir() {
			return nil
		}
		files++
		relative, err := filepath.Rel(filepath.Join("..", ".."), path)
		if err != nil {
			return err
		}
		if _, err := hstack.Assets.ReadFile(filepath.ToSlash(relative)); err != nil {
			t.Errorf("%s is not in the installed bundle", relative)
		}
		return nil
	})
	if err != nil || files == 0 {
		t.Fatalf("found %d files: %v", files, err)
	}
	paths, err := skillPaths()
	if err != nil {
		t.Fatal(err)
	}
	if paths["hstack-blender"] == "" || paths["blender-core"] != "" {
		t.Error("only hstack-blender should be linked for the Blender skills")
	}
}

func TestSkillInstall(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	t.Setenv("CLAUDE_CONFIG_DIR", filepath.Join(home, ".claude"))
	t.Setenv("CODEX_HOME", filepath.Join(home, ".codex"))
	t.Setenv("HERMES_HOME", filepath.Join(home, ".hermes"))
	for _, agent := range []string{"claude", "muse", "codex", "hermes"} {
		if err := install(agent); err != nil {
			t.Fatal(err)
		}
		dir, _ := skillTargets(agent)
		paths, err := skillPaths()
		if err != nil {
			t.Fatal(err)
		}
		for name, relative := range paths {
			src, err := os.Readlink(filepath.Join(dir, name))
			if err != nil || src != filepath.Join(hstackHome(), relative) {
				t.Errorf("%s: unexpected link for %s: %s, %v", agent, name, src, err)
			}
			data, err := os.ReadFile(filepath.Join(dir, name, "SKILL.md"))
			if err != nil || strings.Contains(string(data), "user-invocable: false") {
				t.Errorf("%s is unavailable: %v", name, err)
			}
		}
		root := filepath.Join(dir, "hstack")
		if _, err := os.Stat(filepath.Join(root, "route.py")); err != nil {
			t.Fatal(err)
		}
		index, err := os.ReadFile(filepath.Join(root, "DOMAINS.md"))
		if err != nil {
			t.Fatal(err)
		}
		for _, row := range strings.Split(string(index), "\n") {
			if !strings.HasPrefix(row, "| hstack-") {
				continue
			}
			name := strings.TrimSpace(strings.Split(row, "|")[1])
			content, err := os.ReadFile(filepath.Join(dir, name, "SKILL.md"))
			if err != nil || !strings.Contains(string(content), "\nname: "+name+"\n") {
				t.Errorf("%s missing or mismatched %s: %v", agent, name, err)
			}
		}
	}
}

func TestUninstallPreservesForeignLinks(t *testing.T) {
	home := t.TempDir()
	t.Setenv("HOME", home)
	for _, env := range []string{"CODEX_HOME", "CLAUDE_CONFIG_DIR", "HERMES_HOME"} {
		t.Setenv(env, filepath.Join(home, env))
	}
	skills, _ := skillTargets("claude")
	if err := os.MkdirAll(skills, 0755); err != nil {
		t.Fatal(err)
	}
	foreign := filepath.Join(skills, "hstack-api")
	if err := os.Symlink(home, foreign); err != nil {
		t.Fatal(err)
	}
	if err := install("claude"); err != nil {
		t.Fatal(err)
	}
	prev := in
	in = bufio.NewReader(strings.NewReader("n\n"))
	defer func() { in = prev }()
	if err := cmdUninstall(); err != nil {
		t.Fatal(err)
	}
	if target, err := os.Readlink(foreign); err != nil || target != home {
		t.Fatal("removed a foreign link")
	}
	for _, name := range []string{"hstack", "hstack-ui-review", "hstack-go-safety", "hstack-verify"} {
		if _, err := os.Lstat(filepath.Join(skills, name)); !os.IsNotExist(err) {
			t.Errorf("did not remove %s", name)
		}
	}
}

func TestReplaceAssetsKeepsPreviousBundleOnInvalidTarget(t *testing.T) {
	dir := t.TempDir()
	if err := replaceAssets(dir); err != nil {
		t.Fatal(err)
	}
	marker := filepath.Join(dir, "skills", "custom.txt")
	if err := os.WriteFile(marker, []byte("original"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Rename(filepath.Join(dir, "models"), filepath.Join(dir, "models.saved")); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, "models"), []byte("preserve"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := replaceAssets(dir); err == nil {
		t.Fatal("unexpected success on a non-directory")
	}
	if data, err := os.ReadFile(marker); err != nil || string(data) != "original" {
		t.Fatalf("previous bundle lost: %v", err)
	}
	if entries, _ := filepath.Glob(filepath.Join(dir, ".install-*")); len(entries) != 0 {
		t.Error("staging files left behind")
	}
}
