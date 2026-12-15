// Every claim on the site, rerun on 2026-12-09. Source: evals/results/2026-12-09-claims.md.

type Claim = { claim: string; result: string; detail: string };

const held: Claim[] = [
  {
    claim: "Cheaper than the frontier alone, same quality",
    result: "−46%",
    detail:
      "Benchmark 2, four runs per side: −53%, −48%, −44%, −36%. Benchmark 1: −20%. Hidden tests equal on every run (20/20, 82/82), clean typecheck on every run.",
  },
  {
    claim: "The frontier stops typing",
    result: "−91%",
    detail: "Opus wrote 89–94% fewer output tokens on every benchmark 2 run, and 82% fewer on benchmark 1.",
  },
  {
    claim: "/hstack makes smaller models more correct",
    result: "178 vs 166",
    detail:
      "Claude Haiku 5.5, 14 tasks with hidden tests, two rounds: 178/194 with hstack, 166/194 without. Muse Spark 1.3: 176/194 vs 169/194. hstack scored higher in all four rounds.",
  },
  {
    claim: "It tests its own work",
    result: "277 vs 184",
    detail: "Haiku wrote 277 tests with hstack across the 28 runs, and 184 without.",
  },
  {
    claim: "It opens the right language guide on its own",
    result: "8 / 8",
    detail:
      "Canary tokens planted only in the Go, TypeScript and Python guides. The prompt never mentions languages. After the routing fix, every run opened the right guide.",
  },
  {
    claim: "Runs inside the agent you already use",
    result: "2 harnesses",
    detail: "Every benchmark ran in Claude Code; every Muse Spark eval ran in Muse Code.",
  },
];

const notHeld: Claim[] = [
  {
    claim: "“53% cheaper”",
    result: "best of four",
    detail: "Our first headline was the best of four runs. This page now shows the average.",
  },
  {
    claim: "Small tasks stay with the frontier",
    result: "+20%",
    detail:
      "One-line fixes did (2/2). One-function tasks went to the worker and cost 20% more than Opus alone. For those, use /hstack.",
  },
  {
    claim: "Gains on unseen tasks",
    result: "no change",
    detail: "On the two tasks no guide rule was written from, hstack scored the same as plain.",
  },
  {
    claim: "Solo mode is free",
    result: "1.4× cost",
    detail: "Haiku with hstack used about 1.6× the tokens and 1.4× the money: the extra tests and checks.",
  },
];

function Row({ c, ok }: { c: Claim; ok: boolean }) {
  return (
    <li className="flex flex-col gap-2 border-t border-line py-5 sm:flex-row sm:items-baseline sm:gap-8">
      <div className={`w-[150px] shrink-0 text-2xl font-semibold tabular-nums tracking-[-0.02em] ${ok ? "text-ink" : "text-ink-2"}`}>
        {c.result}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-[15px] font-semibold">
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${ok ? "bg-good" : "bg-small"}`} aria-hidden />
          {c.claim}
        </div>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-ink-2">{c.detail}</p>
      </div>
    </li>
  );
}

/** The claims check, as two lists: what held, and what didn't. */
export function ClaimsTested() {
  return (
    <div className="flex flex-col gap-12">
      <div>
        <h3 className="mb-2 text-sm font-medium text-good">Held</h3>
        <ul>{held.map((c) => <Row key={c.claim} c={c} ok />)}</ul>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-small">Didn&apos;t hold, or costs you something</h3>
        <ul>{notHeld.map((c) => <Row key={c.claim} c={c} ok={false} />)}</ul>
      </div>
      <p className="text-[13px] text-ink-3">
        Not yet tested: Codex and Hermes Agent runs, and with/without results for the UI, motion, logo, research and learn skills.
      </p>
    </div>
  );
}
