/**
 * Every article gets a patch card instead of a missing file: a bakelite plate
 * with cords routed by a hash of the slug, so each is distinct and stable,
 * and none of them can 404. The banner variant carries a denser field for the
 * full-width hero, where a sparse plate would read as empty.
 */

const CORDS = [
  "var(--color-cord-red)",
  "var(--color-cord-green)",
  "var(--color-cord-ochre)",
  "var(--color-cord-blue)",
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const LAYOUT = {
  card: { w: 390, h: 240, cols: 4, rows: [70, 170], x0: 60, gap: 90, cords: 2, r: 11, strip: 28 },
  banner: { w: 820, h: 360, cols: 8, rows: [74, 176, 268], x0: 62, gap: 99, cords: 5, r: 12, strip: 32 },
} as const;

export default function PatchCard({
  slug,
  no,
  label,
  variant = "card",
  className = "",
}: {
  slug: string;
  /** The article's catalogue number — one real sequence, not a hash. */
  no?: string;
  label?: string;
  variant?: "card" | "banner";
  className?: string;
}) {
  const L = LAYOUT[variant];
  const h = hash(slug);
  const grainId = `pc-grain-${variant}-${slug.replace(/[^a-z0-9]+/gi, "-")}`;
  const patchNo = no ?? "00";

  const cols = Array.from({ length: L.cols }, (_, i) => L.x0 + i * L.gap);
  const rows = [...L.rows];
  const stripY = L.h - L.strip;

  // Cords are patched between jacks on neighbouring rows, routed from the hash.
  const cords = Array.from({ length: L.cords }, (_, i) => {
    const s = h >> (i * 3);
    const rowA = (s + i) % (rows.length - 1);
    const p = { x: cols[(s + i * 5) % L.cols], y: rows[rowA] };
    const q = { x: cols[(s >> 4) % L.cols], y: rows[rowA + 1] };
    const sag = 40 + ((s >> 2) % 34);
    return {
      d: `M ${p.x} ${p.y} C ${p.x} ${p.y + sag}, ${q.x} ${q.y - sag}, ${q.x} ${q.y}`,
      stroke: CORDS[(s >> 6) % CORDS.length],
    };
  });

  return (
    <svg
      viewBox={`0 0 ${L.w} ${L.h}`}
      preserveAspectRatio="xMidYMid slice"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label={label ? `Patch card for ${label}` : "Patch card"}
    >
      <rect width={L.w} height={L.h} fill="#15110E" />
      <rect width={L.w} height={L.h} fill={`url(#${grainId})`} />
      <defs>
        <pattern id={grainId} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.5" fill="#ffffff" fillOpacity="0.03" />
        </pattern>
      </defs>

      <g stroke="#000" strokeOpacity=".55" strokeWidth="9" fill="none" strokeLinecap="round">
        {cords.map((c, i) => (
          <path key={i} d={c.d} />
        ))}
      </g>
      <g strokeWidth="5.5" fill="none" strokeLinecap="round">
        {cords.map((c, i) => (
          <path key={i} d={c.d} stroke={c.stroke} />
        ))}
      </g>

      {rows.map((y) =>
        cols.map((x) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={L.r + 3} fill="#100D0B" />
            <circle cx={x} cy={y} r={L.r} fill="none" stroke="#C08A2E" strokeWidth="2.5" />
            <circle cx={x} cy={y} r="4" fill="#100D0B" />
          </g>
        )),
      )}

      <rect x="0" y={stripY} width={L.w} height={L.strip} fill="#EFE7D6" />
      <text
        x="16"
        y={stripY + L.strip * 0.68}
        fontFamily="var(--font-chivo), sans-serif"
        fontSize={variant === "banner" ? 12 : 11}
        fontWeight="700"
        letterSpacing="3"
        fill="#1A1512"
      >
        PATCH {patchNo}
      </text>
      <circle cx={L.w - 24} cy={stripY + L.strip / 2} r="5" fill="#F0B429" />
    </svg>
  );
}
