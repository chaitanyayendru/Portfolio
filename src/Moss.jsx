// Moss: an original little forest storyteller with a leaf sprout, a fluttering
// scarf and a playing card always in hand. Pure SVG; poses are CSS classes.
//   pose: "sit" (legs dangle and swing) | "walk" | "idle" | "wave"
export default function Moss({ pose = "idle", facing = 1, className = "", onClick, label }) {
  return (
    <svg
      className={`moss moss-${pose} ${className}`}
      viewBox="0 0 120 170"
      style={{ "--face": facing }}
      onClick={onClick}
      role={onClick ? "button" : "img"}
      aria-label={label || "Moss, the guide"}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined}
    >
      <g className="moss-flip"><g className="moss-body">
        <ellipse className="moss-shadow" cx="60" cy="164" rx="26" ry="4" />
        <g className="moss-speed" stroke="#9BE07A" strokeLinecap="round">
          <path d="M14 70 H-30" strokeWidth="3" />
          <path d="M18 92 H-44" strokeWidth="2" />
          <path d="M12 114 H-24" strokeWidth="3" />
          <path d="M20 136 H-38" strokeWidth="2" />
        </g>

        {/* legs */}
        <g className="moss-leg moss-leg-l">
          <rect x="44" y="118" width="11" height="34" rx="5.5" fill="#3E7A4A" />
          <path d="M41 150 h18 a4 4 0 0 1 0 8 h-14 a6 6 0 0 1 -4 -8z" fill="#E6F0E2" />
        </g>
        <g className="moss-leg moss-leg-r">
          <rect x="64" y="118" width="11" height="34" rx="5.5" fill="#3E7A4A" />
          <path d="M62 150 h18 a4 4 0 0 1 0 8 h-14 a6 6 0 0 1 -4 -8z" fill="#E6F0E2" />
        </g>

        {/* scarf tail, behind the body */}
        <path className="moss-scarf-tail" d="M48 78 C30 80 22 92 10 90 C20 84 24 76 40 72 Z" fill="#9BE07A" />

        {/* cloak */}
        <path d="M34 76 Q60 66 86 76 L92 124 Q60 132 28 124 Z" fill="#1F3A28" />
        <path d="M60 74 L60 128" stroke="#4E9A5B" strokeWidth="2.5" />
        <path d="M30 116 Q60 124 90 116" stroke="#4E9A5B" strokeWidth="3" fill="none" />
        <circle cx="60" cy="98" r="3.2" fill="#9BE07A" />

        {/* back arm */}
        <g className="moss-arm-back">
          <rect x="26" y="80" width="10" height="30" rx="5" fill="#1F3A28" />
          <circle cx="31" cy="111" r="5" fill="#F3D7B5" />
        </g>

        {/* front arm holding a card */}
        <g className="moss-arm-front">
          <rect x="84" y="80" width="10" height="28" rx="5" fill="#1F3A28" />
          <g className="moss-card">
            <rect x="86" y="100" width="18" height="25" rx="2.5" fill="#F1F5EC" stroke="#0A1A10" strokeWidth="1" />
            <path d="M95 106 l4 6 l-4 6 l-4 -6z" fill="#E2553F" />
          </g>
          <circle cx="90" cy="108" r="5" fill="#F3D7B5" />
        </g>

        {/* scarf wrap */}
        <path d="M38 72 Q60 82 82 72 L84 80 Q60 90 36 80 Z" fill="#9BE07A" />

        {/* head */}
        <g className="moss-head">
          <circle cx="60" cy="44" r="30" fill="#F3D7B5" />
          {/* hair: a soft dark-green cap with a side sweep */}
          <path d="M30 44 C28 18 50 8 64 12 C82 14 94 28 90 46 C84 34 74 28 62 30 C52 31 44 26 40 22 C38 32 34 38 30 44 Z" fill="#163221" />
          {/* leaf sprout */}
          <g className="moss-sprout">
            <path d="M60 13 C60 6 61 2 63 -2" stroke="#4E9A5B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M62 2 C70 -6 82 -4 84 2 C76 8 68 8 62 2 Z" fill="#9BE07A" />
            <path d="M61 4 C54 -2 44 0 42 5 C50 10 56 9 61 4 Z" fill="#4E9A5B" />
          </g>
          {/* eyes */}
          <g className="moss-eyes">
            <ellipse cx="49" cy="48" rx="4" ry="5.5" fill="#0A1A10" />
            <ellipse cx="71" cy="48" rx="4" ry="5.5" fill="#0A1A10" />
            <circle cx="50.5" cy="46" r="1.5" fill="#fff" />
            <circle cx="72.5" cy="46" r="1.5" fill="#fff" />
          </g>
          <ellipse cx="42" cy="58" rx="4.5" ry="2.5" fill="#E2553F" opacity=".28" />
          <ellipse cx="78" cy="58" rx="4.5" ry="2.5" fill="#E2553F" opacity=".28" />
          <path className="moss-mouth" d="M54 60 Q60 65 66 60" stroke="#0A1A10" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      </g></g>
    </svg>
  );
}
