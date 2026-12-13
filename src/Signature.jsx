// Each project gets its own interference pattern: two sets of rings whose centres
// come from the project's name. Hovering the row moves the sources apart.
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

export default function Signature({ name }) {
  const h = hash(name);
  const style = {
    "--ax": `${15 + (h % 30)}%`,
    "--ay": `${20 + ((h >>> 5) % 40)}%`,
    "--bx": `${55 + ((h >>> 9) % 35)}%`,
    "--by": `${40 + ((h >>> 13) % 45)}%`,
    "--ring": `${5 + ((h >>> 17) % 4)}px`,
  };
  return <span className="sig" style={style} aria-hidden="true" />;
}
