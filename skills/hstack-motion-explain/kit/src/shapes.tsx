// Simple drawings, each centred on 0,0 and about 200 units wide. Place one with <At x y k>.
// Draw the subject's own objects in the same way: flat fill, ink outline 14 wide, round ends.
import type { ReactNode } from "react";
import { At, C, mix, T } from "./stage";

export const FileIcon = () => <g><path d="M-80-105H30L80-55V105H-80Z" fill="#fff" stroke={C.ink} strokeWidth={14} strokeLinejoin="round" /><path d="M-40-20H40M-40 20H40M-40 60H10" stroke={C.ink} strokeWidth={14} strokeLinecap="round" /></g>;
export const Disk = ({ fill = "#fff" }: { fill?: string }) => <g stroke={C.ink} strokeWidth={14} fill={fill}><path d="M-90-70V70C-90 120 90 120 90 70V-70" /><ellipse cy={-70} rx={90} ry={36} /><path d="M-90 0C-90 48 90 48 90 0" fill="none" /></g>;
export const Chip = () => <g stroke={C.ink} strokeWidth={14} strokeLinecap="round">{[-50, 0, 50].map((p) => <path key={p} d={`M${p}-120V120M-120 ${p}H120`} />)}<rect x={-85} y={-85} width={170} height={170} rx={24} fill="#fff" /><rect x={-36} y={-36} width={72} height={72} rx={10} fill={C.orange} stroke="none" /></g>;
export const Pages = ({ f = 0 }: { f?: number }) => <g>{Array.from({ length: 16 }, (_, i) => <rect key={i} x={-106 + (i % 4) * 54} y={-106 + Math.floor(i / 4) * 54} width={46} height={46} rx={9} fill={(i * 5 + Math.floor(f / 5)) % 7 < 3 ? C.sun : "#fff"} stroke={C.ink} strokeWidth={8} />)}</g>;
export const Person = ({ fill = C.ink }: { fill?: string }) => <g fill={fill}><circle cy={-62} r={58} /><path d="M-105 110C-105 30-55 12 0 12S105 30 105 110Z" /></g>;
export const Cursor = () => <path d="M0 0V120L32 92L54 142L80 130L58 82H104Z" fill={C.ink} stroke="#fff" strokeWidth={9} strokeLinejoin="round" />;

export const Bug = ({ f }: { f: number }) => <g stroke={C.ink} strokeWidth={12} strokeLinecap="round">{[-34, 0, 34].map((y, i) => <path key={y} d={`M-46 ${y}L${-96 + Math.sin(f * 1.3 + i * 2) * 10} ${y * 1.6}M46 ${y}L${96 - Math.sin(f * 1.3 + i * 2) * 10} ${y * 1.6}`} />)}<path d="M-14-70L-34-104M14-70L34-104" /><ellipse rx={56} ry={72} fill="#b3261e" /><path d="M0-66V68" /></g>;

export const Check = ({ fill = C.ink }: { fill?: string }) => <path d="M-62 4L-16 52L66-46" fill="none" stroke={fill} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />;
// A magnifier. What is found goes inside it: <Magnifier><Bug f={f} /></Magnifier>
export const Magnifier = ({ children, fill = "#fff" }: { children?: ReactNode; fill?: string }) => <g>
  <path d="M104 104L236 236" stroke={C.orange} strokeWidth={54} strokeLinecap="round" /><circle r={142} fill={fill} stroke={C.orange} strokeWidth={28} />{children}</g>;
// THE HERO of the sample film: one computer, 600 units wide, drawn around its centre. s is its size in pixels.
// Replace it with the hero of your film and keep the idea: parts that can arrive one by one (parts), a live
// sign that it is running (n), a simple version for small sizes (lite) and a second state (ice).
export function Machine({ x, y, s, color = C.sun, n, parts = [1, 1, 1], ice = 0, lite = 0, f = 0, r = 0, o = 1, k = 1, screen, edge }: {
  x: number; y: number; s: number; color?: string; n: number | string; parts?: number[]; ice?: number; lite?: number; f?: number; r?: number; o?: number; k?: number; screen?: ReactNode; edge?: string;
}) {
  const on = Math.floor(f / 6) % 2 === 0 && ice < 0.5;
  return (
    <At x={x} y={y} k={(s / 600) * k} r={r} o={o}>
      <rect x={-300} y={-300} width={600} height={600} rx={96} fill={color} stroke={edge} strokeWidth={edge ? 34 : 0} />
      {lite < 1 && <g opacity={1 - lite}>
        {screen ?? <><At x={-140} y={-130} k={parts[0]}><FileIcon /></At><At x={140} y={-130} k={parts[1]}><Disk /></At></>}
      </g>}
      <At x={0} y={mix(130, 0, lite)} k={parts[2]}>
        <rect x={-235} y={mix(-105, -190, lite)} width={470} height={mix(210, 380, lite)} rx={44} fill={C.ink} />
        {lite < 0.6 && [0, 1, 2].map((i) => <circle key={i} cx={-175} cy={-52 + i * 52} r={15} fill={(i === 0 || on) ? "#63d8a8" : "#4b423b"} />)}
        <text x={mix(45, 0, lite)} y={mix(56, 92, lite)} textAnchor="middle" fontSize={mix(160, 270, lite)} fontWeight={800} letterSpacing="-.05em" fill={C.sun} style={{ fontVariantNumeric: "tabular-nums" }}>{n}</text>
      </At>
      {ice > 0 && <g opacity={ice}><rect x={-300} y={-300} width={600} height={600} rx={96} fill="#d9efff" opacity={0.74} /><path d="M-230-120L-90-250M-230 20L40-250M120 250L250 120" stroke="#fff" strokeWidth={22} strokeLinecap="round" /></g>}
    </At>
  );
}

// A message that travels along a line.
export const Packet = ({ x, y, r = 0, color = C.sun, k = 1 }: { x: number; y: number; r?: number; color?: string; k?: number }) => <At x={x} y={y} r={r} k={k}><rect x={-30} y={-22} width={60} height={44} rx={13} fill={color} stroke={C.ink} strokeWidth={9} /></At>;
// A big named part of a system: a browser, a server.
export function Block({ x, w, k, color, name, children, shake = 0 }: { x: number; w: number; k: number; color: string; name: string; children?: ReactNode; shake?: number }) {
  return <At x={x + w / 2 + shake} y={520} k={k}><rect x={-w / 2} y={-270} width={w} height={540} rx={70} fill={color} />{children}<T x={0} y={215} size={84} fill={color === C.ink ? "#fff" : C.ink}>{name}</T></At>;
}

