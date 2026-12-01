// Decorative waves band for the start page (design "Horizon"): three wave layers drift slowly
// and the boat (same shapes as Boat.tsx) bobs gently. Purely decorative: aria-hidden, no animation
// with prefers-reduced-motion. Paths taken from the design reference (viewBox 1440 × 220).

const BACK =
  "M0,124 L24,123 L48,118 L72,114 L96,112 L120,114 L144,119 L168,123 L192,124 L216,121 L240,116 L264,112 L288,113 L312,116 L336,121 L360,124 L384,123 L408,118 L432,114 L456,112 L480,114 L504,119 L528,123 L552,124 L576,121 L600,116 L624,112 L648,113 L672,116 L696,121 L720,124 L744,123 L768,118 L792,114 L816,112 L840,114 L864,119 L888,123 L912,124 L936,121 L960,116 L984,112 L1008,113 L1032,116 L1056,121 L1080,124 L1104,123 L1128,118 L1152,114 L1176,112 L1200,114 L1224,119 L1248,123 L1272,124 L1296,121 L1320,116 L1344,112 L1368,113 L1392,116 L1416,121 L1440,124 L1464,123 L1488,118 L1512,114 L1536,112 L1560,114 L1584,119 L1608,123 L1632,124 L1656,121 L1680,116 L1704,112 L1728,113 L1752,116 L1776,121 L1800,124 L1824,123 L1848,118 L1872,114 L1896,112 L1920,114 L1944,119 L1968,123 L1992,124 L2016,121 L2040,116 L2064,112 L2088,113 L2112,116 L2136,121 L2160,124 L2184,123 L2208,118 L2232,114 L2256,112 L2280,114 L2304,119 L2328,123 L2352,124 L2376,121 L2400,116 L2424,112 L2448,113 L2472,116 L2496,121 L2520,124 L2544,123 L2568,118 L2592,114 L2616,112 L2640,114 L2664,119 L2688,123 L2712,124 L2736,121 L2760,116 L2784,112 L2808,113 L2832,116 L2856,121 L2880,124 L2880,260 L0,260 Z";
const FRONT =
  "M0,138 L24,143 L48,147 L72,147 L96,143 L120,138 L144,133 L168,129 L192,129 L216,133 L240,138 L264,143 L288,147 L312,147 L336,143 L360,138 L384,133 L408,129 L432,129 L456,133 L480,138 L504,143 L528,147 L552,147 L576,143 L600,138 L624,133 L648,129 L672,129 L696,133 L720,138 L744,143 L768,147 L792,147 L816,143 L840,138 L864,133 L888,129 L912,129 L936,133 L960,138 L984,143 L1008,147 L1032,147 L1056,143 L1080,138 L1104,133 L1128,129 L1152,129 L1176,133 L1200,138 L1224,143 L1248,147 L1272,147 L1296,143 L1320,138 L1344,133 L1368,129 L1392,129 L1416,133 L1440,138 L1464,143 L1488,147 L1512,147 L1536,143 L1560,138 L1584,133 L1608,129 L1632,129 L1656,133 L1680,138 L1704,143 L1728,147 L1752,147 L1776,143 L1800,138 L1824,133 L1848,129 L1872,129 L1896,133 L1920,138 L1944,143 L1968,147 L1992,147 L2016,143 L2040,138 L2064,133 L2088,129 L2112,129 L2136,133 L2160,138 L2184,143 L2208,147 L2232,147 L2256,143 L2280,138 L2304,133 L2328,129 L2352,129 L2376,133 L2400,138 L2424,143 L2448,147 L2472,147 L2496,143 L2520,138 L2544,133 L2568,129 L2592,129 L2616,133 L2640,138 L2664,143 L2688,147 L2712,147 L2736,143 L2760,138 L2784,133 L2808,129 L2832,129 L2856,133 L2880,138 L2880,260 L0,260 Z";
const DEEP =
  "M0,171 L24,166 L48,165 L72,168 L96,173 L120,175 L144,172 L168,167 L192,165 L216,167 L240,172 L264,175 L288,173 L312,169 L336,165 L360,166 L384,171 L408,175 L432,174 L456,170 L480,166 L504,166 L528,170 L552,174 L576,175 L600,171 L624,166 L648,165 L672,168 L696,173 L720,175 L744,172 L768,167 L792,165 L816,167 L840,172 L864,175 L888,173 L912,169 L936,165 L960,166 L984,171 L1008,175 L1032,174 L1056,170 L1080,166 L1104,166 L1128,170 L1152,174 L1176,175 L1200,171 L1224,166 L1248,165 L1272,168 L1296,173 L1320,175 L1344,172 L1368,167 L1392,165 L1416,167 L1440,172 L1464,175 L1488,173 L1512,169 L1536,165 L1560,166 L1584,171 L1608,175 L1632,174 L1656,170 L1680,166 L1704,166 L1728,170 L1752,174 L1776,175 L1800,171 L1824,166 L1848,165 L1872,168 L1896,173 L1920,175 L1944,172 L1968,167 L1992,165 L2016,167 L2040,172 L2064,175 L2088,173 L2112,169 L2136,165 L2160,166 L2184,171 L2208,175 L2232,174 L2256,170 L2280,166 L2304,166 L2328,170 L2352,174 L2376,175 L2400,171 L2424,166 L2448,165 L2472,168 L2496,173 L2520,175 L2544,172 L2568,167 L2592,165 L2616,167 L2640,172 L2664,175 L2688,173 L2712,169 L2736,165 L2760,166 L2784,171 L2808,175 L2832,174 L2856,170 L2880,166 L2880,260 L0,260 Z";

function BoatShape() {
  return (
    <g className="hw-bob">
      <line x1="48" y1="0" x2="48" y2="62" stroke="#3b2f25" strokeWidth="3" />
      <path d="M52 4 L92 56 L52 56 Z" fill="#fbfaf7" stroke="#c9c2b4" />
      <path d="M44 12 L16 56 L44 56 Z" fill="var(--color-accent)" />
      <path d="M0 62 L100 62 L84 86 L16 86 Z" fill="#6b3f22" stroke="#3b2f25" strokeWidth="2" />
    </g>
  );
}

export function HeroWaves({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${className}`}>
      <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <g className="hw-drift-slow">
          <path d={BACK} fill="var(--color-water-light)" opacity=".55" />
        </g>
        {/* The boat sits right of centre on wide screens and moves in on phones, where the sides are cropped. */}
        <g transform="translate(905 64)" className="hw-boat-wide">
          <BoatShape />
        </g>
        <g transform="translate(790 64)" className="hw-boat-narrow">
          <BoatShape />
        </g>
        <g className="hw-drift">
          <path d={FRONT} fill="var(--color-water)" />
        </g>
        <g className="hw-drift-slow">
          <path d={DEEP} fill="var(--color-water-deep)" />
        </g>
      </svg>
      <style>{`
        .hw-drift { animation: hw-drift 14s linear infinite; }
        .hw-drift-slow { animation: hw-drift 22s linear infinite reverse; }
        .hw-bob { animation: hw-bob 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100%; }
        .hw-boat-narrow { display: none; }
        @media (max-width: 639px) { .hw-boat-wide { display: none; } .hw-boat-narrow { display: inline; } }
        @keyframes hw-drift { from { transform: translateX(0); } to { transform: translateX(-720px); } }
        @keyframes hw-bob { 0%, 100% { transform: translateY(0) rotate(-1.5deg); } 50% { transform: translateY(4px) rotate(1.5deg); } }
        @media (prefers-reduced-motion: reduce) { .hw-drift, .hw-drift-slow, .hw-bob { animation: none !important; } }
      `}</style>
    </div>
  );
}
