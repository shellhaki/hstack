# Brief 1: developer tool landing page

Build one static HTML page, `index.html`, with inline CSS. No JavaScript frameworks.
Use only the copy and facts below. Do not invent customers, numbers or testimonials.

Product: **Logline**, a command-line tool that searches production logs from a terminal.
Brand color: `#0d7480`.

Copy to use:

- Headline: "Search production logs without opening a dashboard"
- Lede: "Logline queries the log store you already run and prints matching lines in
  your terminal, with the service, level and trace ID on every line."
- Main action: "Install Logline"
- Secondary action: "Read the docs"
- Command and output, exactly:

```text
$ logline search "payment failed" --since 1h
14:02:11 api      error  payment failed: card declined        trace=8f31c2
14:03:47 worker   error  payment failed: gateway timeout      trace=91ab04
2 lines in 0.4s
```

- Install command: `curl -fsSL https://logline.example/install.sh | sh`
- Facts: works with Loki, Elasticsearch and plain files over SSH. Queries run
  read-only. Results can be piped to grep, jq or a file. macOS and Linux builds.
- Questions users ask: "Does Logline store my logs?" (No. It queries your store
  read-only and keeps nothing.) "Which log stores work?" (Loki, Elasticsearch, and
  plain files over SSH.) "Can I script it?" (Yes. Output is plain text or JSON with
  `--json`, and exit codes match grep.)

The page must work at 320px wide with no sideways scroll.
