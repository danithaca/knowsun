/* The hero's rising sun. Ray rhythm echoes the Knowsun logo:
   long blue rays on the cardinal/diagonal points, short amber rays between. */

const RAYS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * 360) / 24;
  const long = i % 2 === 0;
  return {
    angle,
    inner: 168,
    outer: long ? 262 : 220,
    width: long ? 13 : 9,
    color: long ? "var(--sky)" : "var(--sun)",
  };
});

export default function SunMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sunFace" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#FFE3A3" />
          <stop offset="55%" stopColor="#FFC85A" />
          <stop offset="100%" stopColor="#F5A524" />
        </radialGradient>
      </defs>
      <g className="sun-rays">
        {RAYS.map((r) => (
          <line
            key={r.angle}
            x1="300"
            y1={300 - r.inner}
            x2="300"
            y2={300 - r.outer}
            stroke={r.color}
            strokeWidth={r.width}
            strokeLinecap="round"
            transform={`rotate(${r.angle} 300 300)`}
          />
        ))}
      </g>
      <circle cx="300" cy="300" r="140" fill="url(#sunFace)" />
      <circle cx="300" cy="300" r="140" fill="none" stroke="var(--ink)" strokeOpacity="0.08" strokeWidth="2" />
    </svg>
  );
}
