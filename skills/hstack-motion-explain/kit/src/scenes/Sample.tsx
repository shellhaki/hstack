import { useCurrentFrame } from "remotion";
import { At, at, C, glide, hit, mix, pop, ramp, say, Scene, split, Svg, T, tint, TOTAL, wob } from "../stage";
import { Cursor, Machine, Person } from "../shapes";

// A short sample film that shows the method. Read it, write your own scenes, then delete this file.

// Scene edges. A scene opens a few frames BEFORE its first word, so the picture is there when the word is.
const IDEA = at("s1") - 6, END = at("e1") - 8;

// One thing per student, and the frame is full of them. Each spoken noun changes all thirty.
function Problem() {
  const f = useCurrentFrame(), laptops = say("p1", "thirty", 1), errors = say("p1", "thirty", 2);
  const ODD = ["404", "!", "?", "NaN", "0%", "null", "500", "#!", "-1", "{ ]"];
  return (
    <Scene from={0} to={IDEA} bg={C.sun}><Svg>
      {Array.from({ length: 30 }, (_, i) => {
        const x = 160 + (i % 6) * 320, y = 112 + Math.floor(i / 6) * 216;
        const late = ((i * 11) % 30) * 0.5; // arrive in a mixed order, all within half a second
        const person = pop(f, 8 + late), laptop = pop(f, laptops + late), error = pop(f, errors + late, 9, 260);
        return (
          <g key={i} transform={`translate(${x + (error > 0 ? Math.sin(f * 2.1 + i) * 3 : 0)} ${y})`}>
            <At x={0} y={mix(14, -38, laptop)} k={person * mix(0.82, 0.5, laptop)}><Person /></At>
            <At x={0} y={36} k={laptop}>
              <rect x={-98} y={-64} width={196} height={118} rx={16} fill={error > 0 ? [C.red, C.orange, C.violet, C.ink][i % 4] : C.ink} />
              <rect x={-122} y={58} width={244} height={17} rx={8} fill={C.ink} />
              <T x={0} y={22} size={70} fill="#fff" k={error}>{ODD[i % ODD.length]}</T>
            </At>
          </g>
        );
      })}
    </Svg></Scene>
  );
}

// The hero drops in large, gets its parts on the words that name them, then becomes 24 on "every".
function Idea() {
  const f = useCurrentFrame();
  const one = say("s1", "one"), click = say("s3", "click"), every = say("s3", "every");
  const steps = [0, 7, 14, 21, 28].map((d) => every - 8 + d);
  const parts = [pop(f, say("s2", "files")), pop(f, say("s2", "database")), pop(f, say("s2", "server"))];
  const drop = pop(f, one - 4, 12, 170), start = { x: 1230, y: 540, s: 860 }, hand = glide(f, click - 18, 16);
  const count = Math.round(ramp(f, say("s2", "server") + 4, say("s2", "running") + 12, 0, 43));
  return (
    <Scene from={IDEA} to={END} bg={C.orange}><Svg>
      <At x={mix(430, -400, glide(f, click + 4, 12))} y={690} k={3.1 * pop(f, say("s1", "teacher") - 4)}><Person /></At>
      {/* Drawn last to first, so each copy comes out from behind the one it copies. */}
      {Array.from({ length: 24 }, (_, i) => 23 - i).map((i) => {
        const p = split(f, i, start, steps);
        if (!p) return null;
        const alone = f < steps[0];
        return <Machine key={i} x={p.x} y={p.y + (alone ? (1 - drop) * -900 : wob(f, i, 3))} s={p.s} r={alone ? (1 - drop) * -14 : 0}
          color={f > say("s3", "live") ? tint(i) : C.sun} n={f > say("s3", "copy") ? 44 : count} f={f} parts={parts}
          lite={glide(f, steps[2], 8)} k={(1 - 0.1 * hit(f, click)) * (1 + 0.14 * hit(f, say("s3", "copy")))} />;
      })}
      <At x={mix(700, 1330, hand)} y={mix(1200, 590, hand)} k={1.5 * (1 - 0.18 * hit(f, click, 7)) * (1 - glide(f, every - 4, 6))}><Cursor /></At>
    </Svg></Scene>
  );
}

// The name and where to go. Two rows of the hero keep moving, so the last seconds are alive.
function End() {
  const f = useCurrentFrame();
  return (
    <Scene from={END} to={TOTAL} bg={C.sun}><Svg>
      {Array.from({ length: 28 }, (_, i) => {
        const top = i < 14, run = (f - END) * 2.2, x = (((i % 14) * 170 + (top ? run : 2380 - run)) % 2380) - 170;
        return <Machine key={i} x={x} y={top ? 120 : 960} s={148} color={tint(i)} n={44 + (Math.floor((f + i * 5) / 18) % 9)} lite={1} k={pop(f, END + 5 + (i % 14))} />;
      })}
      <T x={960} y={570} size={260} k={pop(f, at("e1") - 2, 14, 170)}>Classfork</T>
      <At x={960} y={720} k={pop(f, say("e1", "live"), 12, 200)}><rect x={-430} y={-62} width={860} height={124} rx={62} fill={C.ink} /><T x={0} y={24} size={70} fill={C.sun}>your-link-here.com</T></At>
    </Svg></Scene>
  );
}
export const Sample = () => <><Problem /><Idea /><End /></>;
