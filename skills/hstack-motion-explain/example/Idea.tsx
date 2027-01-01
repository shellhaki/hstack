import { useCurrentFrame } from "remotion";
import { C, ramp } from "./kit";
import { At, at, between, Chip, Cursor, Disk, FileIcon, glide, hit, Machine, mix, Pages, Person, pop, say, Scene, split, Svg, T, tint, wob } from "./stage";

const S1 = at("s1") - 6, H1 = at("h1") - 8, M1 = at("m1") - 5, U1 = at("u1") - 6;
export const BUILD = at("b1") - 6;
// The copies go on from the count that was frozen, each at its own pace.
const awake = (f: number, i: number) => 50 + Math.max(0, 1 + Math.floor((f - say("h3", "wakes") - 4 - i * 4) / (9 + i * 2)));
const ODD = ["404", "!", "?", "×", "403", "E:", "NaN", "0%", "…", "null", "500", "#!", "{ ]", "!!", "-1", "≠", "%", "??", "1/0", "¶", "E2", "×", "0x", "!?", ";", "418", "—", "::", "\\n", "…?"];

function Problem() {
  const f = useCurrentFrame(), lap = say("p1", "thirty", 1), bad = say("p1", "thirty", 2), not = say("p2", "and");
  const turn = between(f, not + 3, S1 + 6);
  const a = turn * Math.PI * 2 - Math.PI / 2, far = 1300;
  return (
    <Scene from={0} to={S1 + 4} bg={C.sun}><Svg>
      {Array.from({ length: 30 }, (_, i) => {
        const col = i % 6, row = Math.floor(i / 6), x = 160 + col * 320, y = 112 + row * 216, late = ((i * 11) % 30) * 0.55;
        const p = pop(f, 8 + late), l = pop(f, lap + late), b = pop(f, bad + late * 0.8, 9, 260);
        const shake = b > 0 ? Math.sin(f * 2.1 + i) * (2 + 7 * hit(f, bad + late, 14)) : 0;
        return (
          <g key={i} transform={`translate(${x + shake} ${y})`}>
            <At x={0} y={mix(14, -38, l)} k={p * mix(0.82, 0.5, l)}><Person /></At>
            <At x={0} y={36} k={l * 1.06}>
              <rect x={-98} y={-64} width={196} height={118} rx={16} fill={b > 0 ? ["#b3261e", C.orange, C.violet, C.ink, "#2f6fde"][i % 5] : C.ink} />
              <rect x={-122} y={58} width={244} height={17} rx={8} fill={C.ink} />
              <T x={0} y={22} size={70} fill="#fff" k={b}>{ODD[i]}</T>
            </At>
          </g>
        );
      })}
      {turn > 0 && <>
        <path d={turn >= 1 ? "M-400-400H2400V1500H-400Z" : `M960 540L960 ${540 - far}A${far} ${far} 0 ${turn > 0.5 ? 1 : 0} 1 ${960 + Math.cos(a) * far} ${540 + Math.sin(a) * far}Z`} fill={C.orange} />
        <path d={`M960 540L${960 + Math.cos(a) * 1250} ${540 + Math.sin(a) * 1250}`} stroke={C.ink} strokeWidth={26} strokeLinecap="round" />
        <circle cx={960} cy={540} r={44} fill={C.ink} />
      </>}
    </Svg></Scene>
  );
}

function Solution() {
  const f = useCurrentFrame();
  const drop = say("s1", "one"), click = say("s3", "click"), every = say("s3", "every"), steps = [0, 7, 14, 21, 28].map((d) => every - 8 + d);
  const parts = [pop(f, say("s2", "files")), pop(f, say("s2", "database")), pop(f, say("s2", "server"))];
  const n = Math.round(ramp(f, say("s2", "server") + 4, say("s2", "running") + 12, 0, 43)), tick = say("s4", "instant");
  const press = 1 - 0.1 * hit(f, click, 8), leave = glide(f, click + 4, 12);
  const start = { x: 1230, y: 540, s: 860 }, grown = pop(f, drop - 4, 12, 170);
  const bar = pop(f, say("s4", "fresh") - 3) * (1 - glide(f, say("s4", "the") - 4, 6));
  const cur = glide(f, click - 18, 16);
  return (
    <Scene from={S1 + 4} to={H1} bg={C.orange}><Svg>
      <At x={mix(430, -400, leave)} y={690} k={3.1 * pop(f, say("s1", "teacher") - 4) * (1 + wob(f, 0, 0.008))}><Person /></At>
      {Array.from({ length: 24 }, (_, i) => 23 - i).map((i) => {
        const p = split(f, i, start, steps);
        if (!p) return null;
        const big = f < steps[0], done = f > tick, wave = i % 6 + Math.floor(i / 6);
        const turned = f > say("s3", "live") + wave * 1.5;
        return <Machine key={i} x={p.x} y={p.y + (big ? (1 - grown) * -900 : wob(f, i, 3))} s={p.s} color={turned ? tint(i) : C.sun} n={done ? 44 : n} f={f}
          lite={glide(f, steps[2], 8)} parts={parts.map((v, q) => q === 2 ? v : v)} r={big ? (1 - grown) * -14 : 0}
          k={press * (1 + 0.16 * hit(f, tick, 10) + 0.1 * hit(f, say("s3", "live") + wave * 1.5, 7))} />;
      })}
      {f > click && f < click + 20 && <circle cx={1230} cy={540} r={ramp(f, click, click + 20, 200, 1300)} fill="none" stroke="#fff" strokeWidth={ramp(f, click, click + 20, 60, 0)} />}
      <At x={mix(700, 1330, cur)} y={mix(1200, 590, cur)} k={1.5 * (1 - 0.18 * hit(f, click, 7)) * (1 - glide(f, every - 4, 6))}><Cursor /></At>
      <At x={960} y={540} k={bar} r={-3}>
        <rect x={-560} y={-150} width={1120} height={300} rx={60} fill="#fff" stroke={C.ink} strokeWidth={16} />
        <T x={-490} y={-20} size={96} anchor="start">Installing</T><T x={490} y={-20} size={96} anchor="end" fill={C.muted}>3%</T>
        <rect x={-490} y={40} width={980} height={50} rx={25} fill={C.line} /><rect x={-490} y={40} width={ramp(f, say("s4", "fresh"), say("s4", "the"), 30, 64)} height={50} rx={25} fill={C.ink} />
        <path d="M-600 190L600-190" stroke="#b3261e" strokeWidth={44} strokeLinecap="round" strokeDasharray={1300} strokeDashoffset={1300 * (1 - glide(f, say("s4", "install") - 4, 7))} />
      </At>
    </Svg></Scene>
  );
}

function How() {
  const f = useCurrentFrame();
  const files = say("h1", "files"), zero = say("h1", "zero"), cold = say("h2", "freezes"), wake = say("h3", "wakes"), copies = say("h3", "every");
  const gather = glide(f, H1, 16), go = glide(f, say("h2", "virtax") - 2, 12), fly = between(f, files - 6, files + 9);
  const ice = ramp(f, cold, cold + 24, 0, 2400, (t) => t), up = glide(f, say("h2", "processor") - 12, 12), back = glide(f, at("h3") - 5, 8);
  const cards = [["Processor", "processor"], ["Disk", "disk"], ["Memory", "memory"]] as const;
  const x = mix(500, 960, go), y = mix(mix(520, 540, go), 285, up), s = mix(mix(660, 720, go), 440, up);
  const isBox = f > say("h1", "container") - 3 && go < 0.5;
  return (
    <Scene from={H1} to={M1} bg={C.sand}><Svg>
      <circle cx={960} cy={540} r={ice} fill={C.blue} />
      {gather < 1 && Array.from({ length: 24 }, (_, i) => <Machine key={i} x={mix(322 + (i % 6) * 255, 500, gather)} y={mix(158 + Math.floor(i / 6) * 255, 520, gather)} s={mix(225, 420, gather)} color={tint(i)} n={44} lite={1} />)}
      {/* What a container does: the file goes over, and the program starts from zero. */}
      <g opacity={1 - go}>
        <At x={1420} y={520} k={(660 / 600) * pop(f, say("h1", "copies") - 4)}>
          <rect x={-300} y={-300} width={600} height={600} rx={96} fill="#fff" stroke={C.ink} strokeWidth={14} strokeDasharray="44 30" strokeDashoffset={-f * 1.5} />
          <At x={-140} y={-130} k={fly >= 1 ? 1 + 0.25 * hit(f, files + 9) : 0}><FileIcon /></At>
          <At x={0} y={130} k={pop(f, say("h1", "starts"))}><rect x={-235} y={-105} width={470} height={210} rx={44} fill={C.ink} />
            {f < zero ? [0, 1, 2].map((i) => <circle key={i} cx={-70 + i * 70} cy={0} r={18 + 9 * Math.sin(f / 2.2 - i)} fill="#8b8179" />) : <T x={0} y={58} size={170} fill="#ff8a7a" k={pop(f, zero, 9, 260)}>0</T>}</At>
        </At>
        {fly > 0 && fly < 1 && <At x={mix(346, 1266, fly)} y={377 - Math.sin(fly * Math.PI) * 260} k={1.1} r={fly * 360}><FileIcon /></At>}
        <T x={500} y={985} size={92} k={pop(f, say("h1", "container"))}>Container</T><T x={1420} y={985} size={92} k={pop(f, say("h1", "copy", 0) - 2)}>Its copy</T>
      </g>
      {cards.map(([name, word], i) => {
        const p = pop(f, say("h2", word), 13, 190) * (1 - back), cx = 360 + i * 600;
        return <g key={name}>
          <path d={`M960 ${y + 180}C960 620 ${cx} 480 ${cx} 700`} stroke={C.ink} strokeWidth={16} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - p)} opacity={p > 0 ? 1 : 0} />
          <At x={mix(960, cx, p)} y={mix(y, 800, p)} k={p}><rect x={-240} y={-210} width={480} height={430} rx={64} fill="#fff" />
            <At x={0} y={-50} k={1.05}>{i === 0 ? <Chip /> : i === 1 ? <Disk fill={C.sun} /> : <Pages f={f} />}</At><T x={0} y={178} size={70}>{name}</T></At></g>;
      })}
      {[0, 1, 2].map((i) => {
        const p = pop(f, copies + i * 4, 14, 170), thaw = glide(f, wake + i * 3, 12);
        return <Machine key={i} x={mix(960, 360 + i * 600, p)} y={mix(285, 790, p)} s={450} k={p * (1 + 0.1 * hit(f, wake + i * 3))} ice={1 - thaw} color={tint(i + 1)} f={f + i * 3}
          n={awake(f, i)} />;
      })}
      {gather > 0.7 && <Machine x={x} y={y} s={s} color={isBox ? "#d8cfc4" : C.sun} n={f < cold ? 44 + Math.floor((f - H1) / 24) : 50} f={f} ice={ramp(f, cold, cold + 8)} k={1 + 0.14 * hit(f, cold, 10) + 0.08 * hit(f, say("h2", "whole"), 10)} />}
    </Svg></Scene>
  );
}

function Memory() {
  const f = useCurrentFrame();
  const share = say("m1", "share"), change = say("m1", "changes"), big = at("m2") - 4, work = say("m2", "hard"), two = say("m2", "two");
  const out = glide(f, big, 10), left = glide(f, say("m2", "they"), 10);
  return (
    <Scene from={M1} to={U1} bg={C.white} y={790}><Svg>
      <g transform={`translate(0 ${-out * 1150})`}>
        {[0, 1, 2].map((i) => {
          const draw = glide(f, share - 2 + i * 4, 14), x = 360 + i * 600;
          return <path key={i} d={`M${x} 360C${x} 520 ${660 + i * 300} 450 ${660 + i * 300} 610`} stroke={tint(i + 1)} strokeWidth={34} fill="none" strokeDasharray={500} strokeDashoffset={500 * (1 - draw)} />;
        })}
        {Array.from({ length: 64 }, (_, i) => {
          const col = i % 16, row = Math.floor(i / 16), p = pop(f, M1 + 4 + (col + row) * 0.7, 14);
          return <At key={i} x={180 + col * 104} y={660 + row * 104} k={p * (1 + 0.14 * hit(f, share + 8 + Math.abs(col - 7.5) * 1.2, 8))}><rect x={-44} y={-44} width={88} height={88} rx={18} fill={C.blue} /></At>;
        })}
        {[[1, 23, 0], [0, 35, 9], [2, 12, 15]].map(([who, page, late], i) => {
          const t = pop(f, change + late, 15, 150), px = 180 + (page % 16) * 104, py = 660 + Math.floor(page / 16) * 104;
          return t > 0 && <At key={i} x={mix(px, 360 + who * 600 + 215, t)} y={mix(py, 320, t)} k={1 + t * 0.35} r={t * 360}><rect x={-44} y={-44} width={88} height={88} rx={18} fill={C.orange} stroke={C.ink} strokeWidth={10} /></At>;
        })}
        {[0, 1, 2].map((i) => <Machine key={i} x={360 + i * 600} y={mix(790, 205, pop(f, M1, 16, 130))} s={mix(450, 330, glide(f, M1, 14))} color={tint(i + 1)} f={f + i * 3} n={awake(f, i)} k={1 + 0.12 * hit(f, change + [9, 0, 15][i])} />)}
      </g>
      <g transform={`translate(0 ${(1 - out) * 1150})`}>
        {Array.from({ length: 28 }, (_, i) => {
          const p = pop(f, big + 6 + i * 1.5), mine = i < 2, busy = f > work && left < 0.5 ? Math.sin(f * 1.7 + i) * 5 : 0;
          const full = mine ? pop(f, say("m2", "just") - 4 + i * 5, 10, 240) : 0;
          return <At key={i} x={800 + (i % 7) * 165 + busy} y={245 + Math.floor(i / 7) * 198} k={p}>
            <rect x={-74} y={-90} width={148} height={180} rx={34} fill={left > 0 ? C.sand : tint(i)} stroke={left > 0 ? C.line : "none"} strokeWidth={6} /><rect x={-74} y={-90} width={148} height={180} rx={34} fill={tint(i)} opacity={1 - left} />
            {mine && <At x={0} y={0} k={full}><rect x={-80} y={-96} width={160} height={192} rx={36} fill={C.orange} /></At>}
          </At>;
        })}
        <At x={110} y={520} k={(1 - left) * (1 + 0.06 * hit(f, say("m2", "gigabytes")))}><T x={0} y={0} size={330} anchor="start">{Math.round(ramp(f, big + 6, big + 50, 1, 28, (t) => t))}</T><T x={10} y={95} size={74} anchor="start">GiB promised</T></At>
        <At x={110} y={520} k={pop(f, two - 3, 10, 240)}><T x={0} y={0} size={330} anchor="start" fill={C.orange}>2.1</T><T x={10} y={95} size={74} anchor="start">GiB added</T></At>
      </g>
    </Svg></Scene>
  );
}

const CODE = [[150, 90], [60, 210, 80], [110, 60, 120], [190, 70], [80, 160], [130, 50, 90]];
function Typing({ f, dark }: { f: number; dark?: boolean }) {
  const chars = Math.max(0, f) * 13; let used = 0;
  return <g><rect x={-245} y={-245} width={490} height={240} rx={40} fill={C.ink} /><clipPath id={dark ? "cd" : "cl"}><rect x={-245} y={-235} width={490} height={220} /></clipPath>
    <g clipPath={`url(#${dark ? "cd" : "cl"})`}><g transform={`translate(0 ${-Math.max(0, chars / 245 - 3.6) * 50})`}>{Array.from({ length: 12 }, (_, l) => { let x = -210; return CODE[l % 6].map((w, i) => { const show = Math.min(w, Math.max(0, chars - used)); used += w; const at0 = x; x += w + 20; return show > 0 && <rect key={`${l}${i}`} x={at0} y={-205 + l * 50} width={show} height={26} rx={13} fill={[C.sun, "#fff", C.mint][(l + i) % 3]} />; }); })}</g></g></g>;
}
const Bug = ({ f }: { f: number }) => <g stroke={C.ink} strokeWidth={12} strokeLinecap="round">{[-34, 0, 34].map((y, i) => <path key={y} d={`M-46 ${y}L${-96 + Math.sin(f * 1.3 + i * 2) * 10} ${y * 1.6}M46 ${y}L${96 - Math.sin(f * 1.3 + i * 2) * 10} ${y * 1.6}`} />)}<path d="M-14-70L-34-104M14-70L34-104" /><ellipse rx={56} ry={72} fill="#b3261e" /><path d="M0-66V68" /></g>;

function Help() {
  const f = useCurrentFrame();
  const fork = say("u1", "forks"), bug = say("u1", "bug"), copy = say("u1", "copy"), types = say("u1", "keeps");
  const broke = say("u2", "broken"), fresh = say("u2", "fresh"), one = glide(f, broke - 10, 10);
  const peel = pop(f, fork, 15, 130), stuck = f < fork + 4, lens = glide(f, say("u1", "finds") - 6, 14), dead = pop(f, copy + 6, 11, 240);
  const burst = ramp(f, broke, broke + 34, 0, 1, (t) => 1 - (1 - t) ** 3), lx = mix(1900, 1525, lens), x = mix(mix(960, 500, peel), 960, one), s = mix(700, 720, one);
  return (
    <Scene from={U1} to={BUILD} bg={C.lime}><Svg>
      <At x={1420} y={540} k={1} o={1 - one}>
        {peel > 0 && <Machine x={mix(-460, 0, peel)} y={0} s={700} color={C.sun} edge={C.ink} k={1 + 0.06 * hit(f, copy + 6)} n={51} f={f} screen={<Typing f={f - U1 > 30 ? fork - U1 : f - U1} dark />} />}
      </At>
      {f < broke && <Machine x={x} y={540} s={s} color={stuck ? C.ink : C.mint} lite={stuck ? 1 : 0} n={stuck ? "?" : 51 + Math.floor((f - fork) / 20)} f={f} k={1 + 0.1 * hit(f, say("u1", "stuck")) + 0.05 * hit(f, types, 12) + (f > types ? 0.012 * Math.sin(f * 1.6) : 0)} screen={<Typing f={stuck ? f - U1 - 300 : f - U1} />} />}
      {lens > 0 && one < 1 && <g opacity={1 - one}>
        <At x={lx - 105 + Math.sin(f / 7) * (dead > 0 ? 0 : 14)} y={415 + Math.cos(f / 9) * (dead > 0 ? 0 : 12)} k={1.5 * (1 + 0.15 * hit(f, copy + 6))}>
          <path d="M104 104L236 236" stroke={C.orange} strokeWidth={54} strokeLinecap="round" /><circle r={142} fill={dead > 0 ? "#63d8a8" : "#fff"} stroke={C.orange} strokeWidth={28} />
          <At x={0} y={0} k={pop(f, bug - 6, 12, 220) * (1 - Math.min(1, dead))}><Bug f={f} /></At>
          <At x={0} y={0} k={dead}><path d="M-62 4L-16 52L66-46" fill="none" stroke={C.ink} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /></At>
        </At>
      </g>}
      {f >= types - 3 && f < broke - 6 && [0, 1, 2, 3].map((i) => { const down = Math.floor(f / 3) % 4 === i; return <At key={i} x={260 + i * 160} y={990 + (down ? 16 : 0)} k={pop(f, types - 3 + i * 2)}><rect x={-66} y={-54} width={132} height={108} rx={26} fill={down ? C.orange : "#fff"} stroke={C.ink} strokeWidth={12} /></At>; })}
      {f >= broke && Array.from({ length: 16 }, (_, i) => { const c = i % 4 - 1.5, r = Math.floor(i / 4) - 1.5; return <At key={i} x={960 + c * 180 + c * burst * 560} y={540 + r * 180 + r * burst * 380 + burst * burst * 420} r={burst * (i * 67 % 240 - 120)} k={1 - burst * 0.25}><rect x={-88} y={-88} width={176} height={176} rx={22} fill={i > 7 ? C.ink : C.mint} /></At>; })}
      <Machine x={960} y={540} s={640} color={C.mint} n={44} f={f} k={pop(f, fresh - 2, 11, 200)} />
      {f >= fresh && <path d={`M960 70A470 470 0 1 1 959 70`} fill="none" stroke={C.ink} strokeWidth={34} strokeLinecap="round" strokeDasharray={2954} strokeDashoffset={2954 * (1 - between(f, fresh, say("u2", "second")))} />}
    </Svg></Scene>
  );
}
export const Idea = () => <><Problem /><Solution /><How /><Memory /><Help /></>;
