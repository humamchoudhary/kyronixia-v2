/**
 * One drawn subject per plate, engraved in the panel's own technique:
 * line carries the form, SVG hatch patterns carry the tone, and the cord
 * colour is the only saturation. Replaceable by real photography later.
 */

const STROKE = "#C08A2E";
const FAINT = "#6B5B4A";
const PAPER = "#EFE7D6";

function Hatch({ id, angle }: { id: string; angle: number }) {
  return (
    <pattern
      id={id}
      width="6"
      height="6"
      patternUnits="userSpaceOnUse"
      patternTransform={`rotate(${angle})`}
    >
      <line x1="0" y1="0" x2="0" y2="6" stroke={FAINT} strokeWidth="1" strokeOpacity="0.55" />
    </pattern>
  );
}

const frame = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 400 300",
  preserveAspectRatio: "xMidYMid slice",
} as const;

function Web({ cord }: { cord: string }) {
  return (
    <svg {...frame} className="h-full w-full" aria-hidden focusable="false">
      <defs><Hatch id="hw" angle={35} /></defs>
      <rect width="400" height="300" fill="#15110E" />
      <rect x="54" y="54" width="292" height="196" fill="url(#hw)" fillOpacity="0.5" stroke={STROKE} strokeWidth="1.5" />
      <line x1="54" y1="84" x2="346" y2="84" stroke={STROKE} strokeWidth="1.5" />
      <circle cx="68" cy="69" r="3.5" fill="none" stroke={STROKE} strokeWidth="1.2" />
      <circle cx="80" cy="69" r="3.5" fill="none" stroke={STROKE} strokeWidth="1.2" />
      <circle cx="92" cy="69" r="3.5" fill="none" stroke={STROKE} strokeWidth="1.2" />
      <rect x="72" y="104" width="118" height="9" fill={PAPER} fillOpacity="0.85" />
      <rect x="72" y="122" width="86" height="6" fill={FAINT} />
      <rect x="72" y="136" width="100" height="6" fill={FAINT} />
      <rect x="72" y="160" width="62" height="18" fill={cord} />
      <rect x="214" y="104" width="112" height="74" fill="none" stroke={STROKE} strokeWidth="1.5" />
      <path d="M214 178 L252 136 L278 162 L300 142 L326 170 L326 178 Z" fill={FAINT} fillOpacity=".7" stroke={STROKE} strokeWidth="1.2" />
      <circle cx="300" cy="120" r="8" fill="none" stroke={STROKE} strokeWidth="1.2" />
      <rect x="72" y="200" width="254" height="6" fill={FAINT} fillOpacity=".7" />
      <rect x="72" y="214" width="190" height="6" fill={FAINT} fillOpacity=".5" />
    </svg>
  );
}

function Mobile({ cord }: { cord: string }) {
  return (
    <svg {...frame} className="h-full w-full" aria-hidden focusable="false">
      <defs><Hatch id="hm" angle={-40} /></defs>
      <rect width="400" height="300" fill="#15110E" />
      <rect x="146" y="32" width="108" height="236" rx="14" fill="url(#hm)" fillOpacity="0.5" stroke={STROKE} strokeWidth="1.5" />
      <rect x="156" y="52" width="88" height="196" fill="none" stroke={STROKE} strokeWidth="1.2" />
      <rect x="183" y="39" width="34" height="5" rx="2.5" fill={FAINT} />
      <rect x="166" y="64" width="54" height="8" fill={PAPER} fillOpacity=".85" />
      <rect x="166" y="82" width="68" height="5" fill={FAINT} />
      <rect x="166" y="100" width="68" height="40" fill="none" stroke={STROKE} strokeWidth="1.2" />
      <path d="M166 140 L190 118 L206 132 L220 120 L234 136 L234 140 Z" fill={FAINT} fillOpacity=".7" />
      <rect x="166" y="152" width="68" height="5" fill={FAINT} />
      <rect x="166" y="164" width="44" height="5" fill={FAINT} fillOpacity=".6" />
      <rect x="166" y="188" width="68" height="20" fill={cord} />
      <circle cx="200" cy="256" r="7" fill="none" stroke={STROKE} strokeWidth="1.2" />
      <g stroke={STROKE} strokeWidth="1.2" fill="none" strokeOpacity=".8">
        <path d="M96 150 C 60 150, 60 96, 96 96" /><path d="M304 150 C 340 150, 340 204, 304 204" />
        <circle cx="96" cy="150" r="4" /><circle cx="304" cy="150" r="4" />
      </g>
    </svg>
  );
}

function Cloud({ cord }: { cord: string }) {
  return (
    <svg {...frame} className="h-full w-full" aria-hidden focusable="false">
      <defs><Hatch id="hc" angle={0} /></defs>
      <rect width="400" height="300" fill="#15110E" />
      {[0, 1, 2].map((r) => (
        <g key={r} transform={`translate(0 ${r * 66})`}>
          <rect x="58" y="70" width="284" height="50" fill="url(#hc)" fillOpacity="0.45" stroke={STROKE} strokeWidth="1.5" />
          <line x1="58" y1="95" x2="342" y2="95" stroke={FAINT} strokeWidth="1" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <rect key={c} x={74 + c * 34} y={78} width="20" height="10" fill="none" stroke={STROKE} strokeWidth="1" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <circle key={c} cx={84 + c * 34} cy={107} r="3" fill={r === 1 && c % 3 === 0 ? cord : FAINT} />
          ))}
        </g>
      ))}
      <line x1="40" y1="52" x2="360" y2="52" stroke={STROKE} strokeWidth="1.5" />
      <line x1="40" y1="52" x2="40" y2="272" stroke={STROKE} strokeWidth="1.5" />
      <line x1="360" y1="52" x2="360" y2="272" stroke={STROKE} strokeWidth="1.5" />
    </svg>
  );
}

function Custom({ cord }: { cord: string }) {
  return (
    <svg {...frame} className="h-full w-full" aria-hidden focusable="false">
      <defs><Hatch id="hx" angle={60} /></defs>
      <rect width="400" height="300" fill="#15110E" />
      <g stroke={STROKE} strokeWidth="1.4" fill="none">
        <path d="M86 72 L200 72 L200 150" /><path d="M86 150 L200 150" />
        <path d="M86 228 L200 228 L200 150" /><path d="M200 150 L302 150" />
      </g>
      <rect x="46" y="56" width="80" height="32" fill="url(#hx)" fillOpacity=".5" stroke={STROKE} strokeWidth="1.5" />
      <rect x="46" y="134" width="80" height="32" fill="url(#hx)" fillOpacity=".5" stroke={STROKE} strokeWidth="1.5" />
      <rect x="46" y="212" width="80" height="32" fill="url(#hx)" fillOpacity=".5" stroke={STROKE} strokeWidth="1.5" />
      <rect x="56" y="66" width="48" height="5" fill={FAINT} />
      <rect x="56" y="144" width="56" height="5" fill={FAINT} />
      <rect x="56" y="222" width="40" height="5" fill={FAINT} />
      <circle cx="200" cy="150" r="20" fill="#15110E" stroke={cord} strokeWidth="2.5" />
      <circle cx="200" cy="150" r="7" fill={cord} />
      <rect x="296" y="112" width="58" height="76" fill="url(#hx)" fillOpacity=".5" stroke={STROKE} strokeWidth="1.5" />
      <rect x="306" y="124" width="38" height="5" fill={PAPER} fillOpacity=".8" />
      <rect x="306" y="136" width="30" height="4" fill={FAINT} />
      <rect x="306" y="146" width="34" height="4" fill={FAINT} />
      <rect x="306" y="164" width="38" height="12" fill={cord} />
    </svg>
  );
}

const PLATES = { web: Web, mobile: Mobile, cloud: Cloud, custom: Custom } as const;

export type PlateKind = keyof typeof PLATES;

export default function TrunkPlate({ kind, cord }: { kind: PlateKind; cord: string }) {
  const Plate = PLATES[kind];
  return <Plate cord={cord} />;
}
