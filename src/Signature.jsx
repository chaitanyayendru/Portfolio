// Every project gets its own Lissajous figure, derived from its name, so the
// index reads like a rack of tuned channels.
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export default function Signature({ name, size = 84 }) {
  const h = hash(name);
  const a = 1 + (h % 5);
  let b = 1 + ((h >>> 3) % 4);
  if (b === a) b = a + 1;
  const d = Math.PI / 4 + ((h >>> 6) % 5) * (Math.PI / 10);
  const r = size / 2 - 4;
  const pts = [];
  for (let i = 0; i <= 360; i++) {
    const t = (i / 360) * Math.PI * 2;
    pts.push(`${(size / 2 + r * Math.sin(a * t + d)).toFixed(2)},${(size / 2 + r * Math.sin(b * t)).toFixed(2)}`);
  }
  return (
    <svg className="sig" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <rect x="0.5" y="0.5" width={size - 1} height={size - 1} rx="10" />
      <polyline points={pts.join(" ")} pathLength="1" />
    </svg>
  );
}
