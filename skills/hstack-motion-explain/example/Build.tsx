import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { BoardView, C, ramp, run } from "./kit";
import type { Board } from "./kit";
import { At, at, between, glide, hit, Machine, mix, pop, say, Scene, split, Svg, T, tint, CREDITS, TOTAL, wob } from "./stage";
import { BUILD } from "./Idea";

const NET = at("b5") - 8, GAME = at("g1") - 8, END = at("e1") - 8;

const Packet = ({ x, y, r = 0, color = C.sun, k = 1 }: { x: number; y: number; r?: number; color?: string; k?: number }) => <At x={x} y={y} r={r} k={k}><rect x={-30} y={-22} width={60} height={44} rx={13} fill={color} stroke={C.ink} strokeWidth={9} /></At>;
function Block({ x, w, k, color, name, children, shake = 0 }: { x: number; w: number; k: number; color: string; name: string; children?: React.ReactNode; shake?: number }) {
  return <At x={x + w / 2 + shake} y={520} k={k}><rect x={-w / 2} y={-270} width={w} height={540} rx={70} fill={color} />{children}<T x={0} y={215} size={84} fill={color === C.ink ? "#fff" : C.ink}>{name}</T></At>;
}

function Parts() {
  const f = useCurrentFrame();
  const talk = say("b2", "talks"), go = say("b2", "go"), need = say("b3", "needs"), v = say("b3", "virtax"), no = say("b3", "no"), one = say("b4", "one");
  const pan = glide(f, at("b3") - 4, 20), cx = mix(690, 1660, pan) + Math.sin(f / 30) * 8, near = mix(1.5, 1, pan), jolt = 26 * hit(f, one + 2, 12) * Math.sin(f * 2.4);
  const zoom = glide(f, NET, 14), slam = pop(f, one - 5, 16, 260), built = f > one + 4;
  const words = [["Machines", say("b4", "machines")], ["Forks", say("b4", "forks")], ["Networks", say("b4", "networks")], ["Terminals", say("b4", "terminals")]] as const;
  return (
    <Scene from={BUILD} to={NET + 10} bg={C.violet}><Svg>
      <g transform={`translate(${mix(960, 1600, zoom)} ${540 + jolt}) scale(${near * (1 + zoom * 6)}) translate(${-mix(cx, 2300, zoom)} -520)`}>
        {f > talk && <path d="M600 520H780" stroke={C.ink} strokeWidth={60 + 26 * hit(f, say("b2", "live"), 12)} strokeDasharray={200} strokeDashoffset={200 * (1 - glide(f, talk, 8))} />}
        {f > go && [0, 1, 2, 3].map((i) => { const t = ((f * 1.7 + i * 45) % 180); return <Packet key={i} x={i % 2 ? 600 + t : 780 - t} y={520} color={i % 2 ? C.sun : C.mint} k={0.72} />; })}
        <Block x={120} w={480} k={pop(f, say("b1", "how") + 2)} color="#fff" name="Browser">
          <path d="M-240-170H240" stroke={C.ink} strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-190 + i * 44} cy={-218} r={14} fill={[C.orange, C.sun, C.mint][i]} />)}
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-195 + (i % 3) * 136} y={-130 + Math.floor(i / 3) * 124} width={118} height={106} rx={24} fill={f > say("b2", "live") + i * 2 ? tint(i) : C.line} />)}
        </Block>
        <Block x={780} w={480} k={pop(f, go - 4)} color={C.ink} name="Go server">
          {[0, 1, 2].map((i) => <g key={i}><rect x={-180} y={-215 + i * 104} width={360} height={80} rx={24} fill="#3a312b" />{[0, 1, 2].map((d) => <circle key={d} cx={-136 + d * 42} cy={-175 + i * 104} r={12} fill={(Math.floor(f / 4) + d + i * 2) % 3 ? "#63d8a8" : "#6b6058"} />)}</g>)}
        </Block>
        {/* Calls fall into the gap until there is something to carry them. */}
        {!built && f > need && Array.from({ length: 9 }, (_, i) => { const a = f - need - i * 11; if (a < 0 || a > 46) return null; return <Packet key={i} x={1260 + a * 15} y={520 + Math.max(0, a - 6) ** 2 * 0.62} r={a * 11} k={1.25} color={C.orange} />; })}
        {!built && <T x={1660} y={600} size={330} fill={C.ink} k={pop(f, no, 9, 240)}>?</T>}
        <At x={1660} y={mix(-400, 520, slam)}><rect x={-420} y={-130} width={840} height={260} rx={60} fill={C.orange} /><T x={0} y={42} size={130}>Our Go SDK</T></At>
        {built && [0, 1, 2, 3, 4, 5].map((i) => { const t = (f * 2.4 + i * 145) % 870; return <Packet key={i} x={1235 + t} y={i % 2 ? 350 : 690} color={i % 2 ? C.sun : C.mint} k={t < 30 || t > 840 ? 0.5 : 1} />; })}
        <Block x={2060} w={480} k={pop(f, v - 3)} color={C.sand} name="virtax">
          {Array.from({ length: 6 }, (_, i) => <Machine key={i} x={-145 + (i % 3) * 145} y={-170 + Math.floor(i / 3) * 145} s={126} color={tint(i)} n={44 + Math.floor((f + i * 7) / 20) % 9} lite={1} k={built ? pop(f, one + 10 + i * 5) : 0} />)}
        </Block>
        {words.map(([name, when], i) => <At key={name} x={1345 + (i % 2) * 630 - (i % 2 ? 0 : 0)} y={i < 2 ? 165 : 900} k={pop(f, when - 3, 11, 240)} r={[-4, 3, 3, -4][i]}><rect x={-235} y={-76} width={470} height={152} rx={76} fill={C.ink} /><T x={0} y={32} size={92} fill={C.sun}>{name}</T></At>)}
      </g>
    </Svg></Scene>
  );
}

function Networks() {
  const f = useCurrentFrame(), ring = say("b5", "private"), no = say("b5", "nobody");
  const P = Array.from({ length: 6 }, (_, i) => ({ x: 380 + (i % 3) * 580, y: 290 + Math.floor(i / 3) * 500 }));
  return (
    <Scene from={NET + 8} to={GAME} bg={C.sand} x={1600} y={520}><Svg>
      {P.map((p, i) => <g key={i}>
        <circle cx={p.x} cy={p.y} r={222} fill={tint(i)} opacity={0.35 * glide(f, ring + i * 3, 10)} />
        <circle cx={p.x} cy={p.y} r={222 + 14 * hit(f, [no + 8, no + 19, no + 30][i % 3] + 9, 8)} fill="none" stroke={C.ink} strokeWidth={20} strokeDasharray={1500} strokeDashoffset={1500 * (1 - glide(f, ring + i * 3, 14))} />
        <Machine x={p.x} y={p.y + wob(f, i, 3)} s={250} color={tint(i)} n={44 + Math.floor((f + i * 7) / 20) % 9} lite={1} k={pop(f, NET + 4 + i * 2)} /></g>)}
      {[[0, 1, 0], [5, 4, 11], [2, 1, 22], [3, 4, 30], [1, 2, 6], [4, 3, 17]].map(([a, b, late], i) => {
        const t = f - no - late; if (t < 0 || t > 26) return null;
        const d = Math.sign(P[b].x - P[a].x), wall = P[b].x - d * 262, from = P[a].x + d * 130;
        return <Packet key={i} x={t < 9 ? mix(from, wall, t / 9) : wall - d * (t - 9) * 9} y={P[a].y + (t < 9 ? 0 : (t - 9) ** 2 * 0.9 - (t - 9) * 9)} r={t < 9 ? 0 : d * -t * 14} color={C.orange} k={1.2 * (t > 20 ? (26 - t) / 6 : 1)} />;
      })}
    </Svg></Scene>
  );
}

const R = run.rounds, worst = R[run.worst - 1], last = R.at(-1)!;
const lane = (n: number, i: number) => { const won = R[n].winner, calm = Math.round(11.5 + 7 * Math.sin(n * 0.31) + 2.5 * Math.sin(n * 0.83)); return (i === won ? calm : i === calm ? won : i) / 23; };
function Tree({ w, h, now }: { w: number; h: number; now: number }) {
  const step = w / Math.min(R.length, Math.max(3, now + 0.3)), y = (n: number, i: number) => lane(n, i) * h, from = (n: number) => n ? y(n - 1, R[n - 1].winner) : h / 2;
  return <g>{R.map((r, n) => {
    const open = Math.min(1, Math.max(0, now - n)); if (!open) return null;
    const x0 = n * step, x1 = x0 + step * open, m = (x0 + x1) / 2, a = from(n);
    return <g key={n}>{r.forks.map((k, i) => { const b = mix(a, y(n, i), open), won = i === r.winner; return <g key={i}><path d={`M${x0} ${a}C${m} ${a} ${m} ${b} ${x1} ${b}`} fill="none" stroke={won ? C.orange : k.over ? C.ink : "#a69b8f"} strokeWidth={won ? 12 : 2.4} opacity={won ? 1 : 0.6} /><circle cx={x1} cy={b} r={won ? 11 : 5.5} fill={won ? C.orange : k.over ? C.ink : "#a69b8f"} /></g>; })}</g>;
  })}</g>;
}

function Game() {
  const f = useCurrentFrame();
  const game = say("g1", "game"), fork = say("g1", "forked"), best = say("g2", "best"), again = [say("g2", "fork"), say("g2", "again"), say("g2", "again", 1), say("g2", "again", 2)], won = say("g3", "won"), never = say("g3", "never");
  const steps = [0, 6, 12, 18, 24].map((d) => fork + d), one = pop(f, say("g1", "far") - 4, 14, 170);
  const first = Math.min(...worst.forks.map((k) => k.path![0][0])), end = Math.max(...worst.forks.map((k) => k.path!.at(-1)![0]));
  const play = steps[4] + 6, clock = first + between(f, play, best - 2) * (end - first);
  const keep = glide(f, best, 9), away = glide(f, again[0] - 6, 9), start = { x: 960, y: 540, s: 900 }, inBoard = pop(f, game - 2, 13, 190);
  const now = f < again[0] ? 0 : f < again[1] ? between(f, again[0], again[1]) : f < again[2] ? 1 + 3 * between(f, again[1], again[2]) : f < again[3] ? 4 + 7 * between(f, again[2], again[3]) : 11 + 38 * between(f, again[3], say("g3", "computers"));
  const wonIn = pop(f, won - 3, 12, 200), made = Math.round(now) * 24, path = last.forks[last.winner].path!;
  return (
    <Scene from={GAME} to={END} bg={C.sand}>
      <Svg>
        {f < fork && <><At x={960} y={540} k={one * 1.55}><rect x={-300} y={-300} width={600} height={600} rx={80} fill={C.sun} /></At>{inBoard < 0.5 && <Machine x={960} y={540} s={930} color={C.sun} n={44} f={f} k={one} />}</>}
        {away > 0 && wonIn < 0.98 && <g transform="translate(90 330)"><Tree w={1740} h={690} now={now} /></g>}
        {away > 0 && <T x={80} y={250} size={250} anchor="start" k={pop(f, again[0])}>{made.toLocaleString("en")}</T>}
        {away > 0 && <T x={1840} y={250} size={92} anchor="end" k={pop(f, again[0] + 3)} fill={C.orange}>{Math.max(1, Math.round(now))} {now < 1.5 ? "generation" : "generations"}</T>}
      </Svg>
      {f < again[0] + 4 && Array.from({ length: 24 }, (_, i) => i).sort((a, b) => +(a === worst.winner) - +(b === worst.winner)).map((i) => {
        const k = worst.forks[i], p = f < fork ? { ...start, s: 760 } : split(f, i, { ...start, s: 760 }, steps);
        if (!p || (f < fork && i)) return null;
        let b: Board = worst.from; for (const [ms, x] of k.path!) if (ms <= clock && f >= play) b = x;
        const win = i === worst.winner, dead = k.over && f >= play && clock >= k.path!.at(-1)![0] ? 1 : 0;
        const s = win ? mix(p.s, 860, keep) : p.s, x = win ? mix(p.x, 960, keep) : p.x, y = win ? mix(p.y, 540, keep) : p.y, grow = f < fork ? inBoard : 1;
        return <BoardView key={i} board={b} size={s} lost={dead} ring={win && keep > 0 ? C.orange : undefined} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, transform: `scale(${(win ? 1 - away : 1 - keep) * grow})` }} />;
      })}
      {wonIn > 0 && <>
        <AbsoluteFill style={{ background: C.sun, clipPath: `circle(${ramp(f, won - 3, won + 12, 0, 1500)}px at 960px 540px)` }} />
        <div style={{ position: "absolute", left: 90, top: 90, transform: `scale(${wonIn * (1 + 0.05 * hit(f, never))}) rotate(${(1 - wonIn) * -25}deg)` }}><BoardView board={path.at(-1)![1]} size={900} ring={C.ink} /></div>
        <Svg>
          <T x={1090} y={400} size={225} anchor="start" k={pop(f, won + 2)}>1,176</T><T x={1096} y={500} size={88} anchor="start" k={pop(f, won + 5)}>computers</T>
          <T x={1090} y={740} size={225} anchor="start" k={pop(f, never - 4)}>0</T><T x={1096} y={840} size={88} anchor="start" k={pop(f, never)}>restarts</T>
          <T x={1096} y={975} size={34} weight={600} anchor="start" o={glide(f, never, 8)}>From a recorded run on a real server</T>
        </Svg></>}
    </Scene>
  );
}

function End() {
  const f = useCurrentFrame(), logo = pop(f, at("e1") - 2, 14, 170), link = pop(f, say("e1", "live"), 12, 200);
  return (
    <Scene from={END} to={CREDITS} bg={C.orange}><Svg>
      {Array.from({ length: 28 }, (_, i) => { const top = i < 14, x = ((i % 14) * 170 + (top ? f - END : END - f + 2380) * 2.2) % 2380 - 230; return <Machine key={i} x={x + 60} y={top ? 120 : 960} s={148} color={tint(i)} n={44 + Math.floor((f + i * 5) / 18) % 9} lite={1} k={pop(f, END + 5 + (i % 14))} />; })}
      <At x={960} y={690 + (1 - link) * 30} k={link}><rect x={-640} y={-68} width={1280} height={136} rx={68} fill={C.ink} /><T x={0} y={25} size={76} fill={C.sun} weight={700}>github.com/shellhaki/classfork</T></At>
    </Svg>
      <Img src={staticFile("classfork-ink.svg")} style={{ position: "absolute", left: 385, top: 325, width: 1150, transform: `scale(${logo * (1 + between(f, END, CREDITS) * 0.03)})` }} />
    </Scene>
  );
}
const X_LOGO = "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z";
function Credits() {
  const f = useCurrentFrame();
  return (
    <Scene from={CREDITS} to={TOTAL} bg={C.sun} y={690}><Svg>
      <T x={250} y={170} size={92} anchor="start" k={pop(f, CREDITS + 7)}>Built by</T>
      {["@shellhaki", "@kennyydev", "@aboyisalive"].map((name, i) => {
        const on = CREDITS + 11 + i * 8, t = pop(f, on, 16, 190), side = i % 2 ? 1 : -1;
        return <At key={name} x={960 + side * (1 - t) * 1900} y={350 + i * 260 + wob(f, i, 3)} r={side * (1 - t) * 8}>
          <rect x={-720} y={-112} width={1440} height={224} rx={72} fill={[C.orange, C.violet, C.mint][i]} />
          <rect x={-690} y={-82} width={164} height={164} rx={48} fill={C.ink} />
          <g transform="translate(-608 0) scale(4.1) translate(-12 -12)"><path d={X_LOGO} fill="#fff" /></g>
          <T x={-470} y={48} size={140} anchor="start">{name}</T>
        </At>;
      })}
    </Svg></Scene>
  );
}
export const Build = () => <><Parts /><Networks /><Game /><End /><Credits /></>;
