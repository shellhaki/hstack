---
name: hstack-cli
description: "Command-line tools and shell safety. Use for /hstack-cli or CLI, shell script, Bash, command line, terminal command, Makefile, zsh."
metadata:
  version: "1.0.0"
---

# Command-line tools and shell safety

Specify stdin, stdout, stderr and exit status independently. Keep machine output stable when piped, diagnostics on stderr and prompts limited to interactive use. Test help, invalid options, end-of-options and empty input.

Pass arguments as arrays and quote expansions. Avoid eval and parsing filenames by whitespace. Check the declared shell before using Bash features. Preserve the producer's failure status through pipelines. Make cleanup own only resources allocated by this run. Never put secrets into command arguments.

Run in an isolated fixture with spaces, leading dashes, missing files, downstream failure, interruption and a second invocation. Assert exact bytes and exit code. Run the project's shell lint and test supported shells.

## References

- <https://www.gnu.org/software/bash/manual/html_node/Pipelines.html>
- <https://docs.python.org/3/library/argparse.html>
