import type { ReactNode } from "react";

// One drawn picture per kind of dish. The menu shows the owner's photo when a dish
// has one (see DishPicture) and falls back to one of these drawings.
export type ArtKind =
  | "soup"
  | "eggplant"
  | "hummus"
  | "borek"
  | "meatballs"
  | "manti"
  | "pasta"
  | "fish"
  | "lamb"
  | "pudding"
  | "kunefe"
  | "cake"
  | "ayran"
  | "lemonade"
  | "coffee"
  | "tea";

const INK = "#2b1a12";
const CREAM = "#f6ecd9";

function Plate({ r = 41, fill = CREAM, rim = true }: { r?: number; fill?: string; rim?: boolean }) {
  return (
    <>
      <ellipse cx="60" cy="66" rx={r + 3} ry={r + 1} fill="#000" opacity="0.22" />
      <circle cx="60" cy="60" r={r} fill={fill} />
      {rim && <circle cx="60" cy="60" r={r - 6} fill="none" stroke={INK} strokeOpacity="0.1" strokeWidth="1.6" />}
      <path d={`M${60 - r + 7} 46a${r - 6} ${r - 6} 0 0 1 22-18`} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

function Herb({ x, y, rot = 0, s = 1 }: { x: number; y: number; rot?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="-4" rx="2.6" ry="5" fill="#5f8a3a" />
      <ellipse cx="-4" cy="2" rx="2.4" ry="4.6" fill="#7aa34a" transform="rotate(-40 -4 2)" />
      <ellipse cx="4" cy="2" rx="2.4" ry="4.6" fill="#4f7a30" transform="rotate(40 4 2)" />
    </g>
  );
}

const art: Record<ArtKind, { bg: string; draw: () => ReactNode }> = {
  soup: {
    bg: "#c8502d",
    draw: () => (
      <>
        <Plate fill="#fbf4e6" />
        <circle cx="60" cy="60" r="29" fill="#e08a2c" />
        <circle cx="60" cy="60" r="29" fill="none" stroke="#b9661a" strokeWidth="2" />
        <path d="M38 56c8-6 14 6 22 0s14 6 22 0" fill="none" stroke="#f7d9a0" strokeWidth="3" strokeLinecap="round" />
        <path d="M42 68c8-5 12 5 19 0s11 4 17-1" fill="none" stroke="#f7d9a0" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        <circle cx="52" cy="50" r="2" fill="#b9661a" />
        <circle cx="70" cy="72" r="2" fill="#b9661a" />
        <circle cx="74" cy="52" r="1.6" fill="#8f4a12" />
        <Herb x={60} y={58} rot={20} s={0.9} />
        <g transform="translate(88 86) rotate(-30)">
          <path d="M0-10a10 10 0 0 1 0 20z" fill="#f3d048" />
          <path d="M0-7a7 7 0 0 1 0 14z" fill="#f8e58a" />
        </g>
      </>
    ),
  },
  eggplant: {
    bg: "#6b4a3a",
    draw: () => (
      <>
        <Plate fill="#efe3cb" />
        <path d="M30 62c0-16 14-24 30-24s30 8 30 24-14 20-30 20-30-4-30-20z" fill="#9a6b4a" />
        <path d="M34 60c10-8 18 4 26-2s16 6 24 0" fill="none" stroke="#c99a6b" strokeWidth="3" strokeLinecap="round" />
        <path d="M38 70c8-4 14 4 22 0s12 2 20-2" fill="none" stroke="#7a5238" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="60" cy="58" r="6" fill="#e9b84a" opacity="0.8" />
        <circle cx="52" cy="52" r="1.5" fill="#c8502d" />
        <circle cx="72" cy="66" r="1.5" fill="#c8502d" />
        <circle cx="66" cy="50" r="1.2" fill="#c8502d" />
        <Herb x={44} y={68} rot={-30} s={0.8} />
        <Herb x={78} y={54} rot={40} s={0.8} />
      </>
    ),
  },
  hummus: {
    bg: "#b8863f",
    draw: () => (
      <>
        <Plate fill="#2e5a5e" rim={false} />
        <circle cx="60" cy="60" r="30" fill="#e7cf9e" />
        <circle cx="60" cy="60" r="12" fill="#d9b25c" opacity="0.9" />
        <path d="M34 60a26 26 0 0 1 52 0" fill="none" stroke="#f7ebcc" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 76c8 5 32 5 40 0" fill="none" stroke="#c8502d" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        {[[46, 48], [72, 46], [76, 70], [48, 72], [60, 40]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="4" fill="#d8a85a" />
            <circle cx={x - 1} cy={y - 1} r="1.4" fill="#f1d495" />
          </g>
        ))}
        <Herb x={60} y={62} rot={0} s={0.9} />
      </>
    ),
  },
  borek: {
    bg: "#d9a441",
    draw: () => (
      <>
        <Plate fill="#fbf4e6" />
        {[-14, 0, 14].map((o, i) => (
          <g key={o} transform={`translate(60 ${60 + o}) rotate(${-14 + i * 4})`}>
            <rect x="-26" y="-6" width="52" height="12" rx="6" fill="#d28a2c" />
            <rect x="-26" y="-6" width="52" height="5" rx="2.5" fill="#f0b552" />
            <path d="M-20-1h38" stroke="#a8601a" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
            <ellipse cx="26" cy="0" rx="2.4" ry="5.6" fill="#a8601a" opacity="0.6" />
          </g>
        ))}
        <Herb x={88} y={84} rot={30} s={0.8} />
        <circle cx="34" cy="82" r="2" fill="#5f8a3a" />
      </>
    ),
  },
  meatballs: {
    bg: "#8a3b22",
    draw: () => (
      <>
        <Plate fill="#f2e6cd" />
        <circle cx="60" cy="62" r="27" fill="#c8502d" opacity="0.9" />
        {[[48, 52], [70, 50], [58, 66], [76, 68], [42, 70]].map(([x, y], i) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="10" fill={i % 2 ? "#7d4423" : "#6b3a1e"} />
            <circle cx={x - 3} cy={y - 3.5} r="3.4" fill="#b87a49" opacity="0.8" />
          </g>
        ))}
        <Herb x={62} y={44} rot={10} s={0.8} />
        <Herb x={84} y={78} rot={50} s={0.7} />
      </>
    ),
  },
  manti: {
    bg: "#a8401f",
    draw: () => (
      <>
        <Plate fill="#f6ecd9" />
        <circle cx="60" cy="60" r="29" fill="#fbf7ec" />
        {[[48, 50], [66, 48], [74, 62], [58, 66], [44, 68], [64, 78]].map(([x, y], i) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${i * 50})`}>
            <path d="M-6 3q0-9 6-9t6 9z" fill="#e9c78a" />
            <path d="M-6 3h12" stroke="#c99a50" strokeWidth="1.2" />
          </g>
        ))}
        <path d="M40 58c10 8 22-6 38 4M46 76c8-4 16 2 26-6" fill="none" stroke="#c8352a" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
        <circle cx="52" cy="60" r="1.4" fill="#8a2a14" />
        <circle cx="70" cy="56" r="1.4" fill="#8a2a14" />
        <Herb x={60} y={58} rot={0} s={0.6} />
      </>
    ),
  },
  pasta: {
    bg: "#b5532a",
    draw: () => (
      <>
        <Plate fill="#fbf4e6" />
        <circle cx="60" cy="60" r="27" fill="#d9322a" opacity="0.85" />
        {[22, 17, 12, 7].map((r, i) => (
          <circle key={r} cx="60" cy="60" r={r} fill="none" stroke={i % 2 ? "#f2cf7a" : "#e9b955"} strokeWidth="4.4" strokeLinecap="round" strokeDasharray={`${40 + i * 8} ${6 + i}`} transform={`rotate(${i * 70} 60 60)`} />
        ))}
        <circle cx="60" cy="60" r="3" fill="#c8502d" />
        <Herb x={56} y={54} rot={-20} s={0.9} />
        <Herb x={66} y={64} rot={60} s={0.8} />
        <circle cx="80" cy="46" r="2" fill="#a8301f" />
        <circle cx="42" cy="74" r="2" fill="#a8301f" />
      </>
    ),
  },
  fish: {
    bg: "#2e5a5e",
    draw: () => (
      <>
        <ellipse cx="60" cy="68" rx="52" ry="30" fill="#000" opacity="0.22" />
        <ellipse cx="60" cy="62" rx="50" ry="29" fill="#f6ecd9" />
        <ellipse cx="60" cy="62" rx="42" ry="22" fill="none" stroke={INK} strokeOpacity="0.1" strokeWidth="1.6" />
        <path d="M24 62c14-18 38-20 56-6l14-10v32L80 68c-18 14-42 12-56-6z" fill="#b5b8b0" />
        <path d="M30 62c14-14 34-16 50-4" fill="none" stroke="#e7e3d6" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        {[40, 50, 60, 70].map((x) => (
          <path key={x} d={`M${x} 52l5 20`} stroke="#4b4640" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
        ))}
        <circle cx="34" cy="58" r="2.4" fill={INK} />
        <g transform="translate(86 78)">
          <circle r="10" fill="#f3d048" />
          <circle r="7" fill="#f8e58a" />
          <path d="M0 0l0-7M0 0l6 3M0 0l-6 3" stroke="#f3d048" strokeWidth="1" />
        </g>
        <Herb x={48} y={78} rot={80} s={0.8} />
        <Herb x={70} y={46} rot={-60} s={0.7} />
      </>
    ),
  },
  lamb: {
    bg: "#5c3a24",
    draw: () => (
      <>
        <Plate fill="#efe3cb" />
        <ellipse cx="50" cy="58" rx="22" ry="16" fill="#7a3f1f" />
        <ellipse cx="46" cy="52" rx="14" ry="8" fill="#a8602f" opacity="0.9" />
        <path d="M34 60c6-4 10 2 16-2s10 2 16-2" fill="none" stroke="#4e2610" strokeWidth="2" strokeLinecap="round" />
        <rect x="68" y="56" width="20" height="5" rx="2.5" fill="#efe3cb" stroke="#c9b68e" strokeWidth="1" transform="rotate(-20 78 58)" />
        <circle cx="78" cy="74" r="12" fill="#f8f1de" />
        {[[74, 70], [80, 72], [76, 78], [82, 78], [71, 75]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.6" ry="1.2" fill="#e5d6b0" />
        ))}
        <circle cx="46" cy="82" r="4.6" fill="#e07b2a" />
        <circle cx="56" cy="84" r="4.6" fill="#e9923a" />
        <Herb x={58} y={50} rot={20} s={0.8} />
      </>
    ),
  },
  pudding: {
    bg: "#c9894a",
    draw: () => (
      <>
        <ellipse cx="60" cy="68" rx="40" ry="35" fill="#000" opacity="0.22" />
        <circle cx="60" cy="60" r="38" fill="#e8d4b0" />
        <circle cx="60" cy="60" r="32" fill="#f7efe0" />
        <circle cx="60" cy="60" r="26" fill="#f2e2c0" />
        <path d="M44 48c6-6 16-8 24-4 6 4 12 4 14 14-8 4-12 12-22 14-10 0-18-6-20-16 0-4 2-6 4-8z" fill="#9a5a24" opacity="0.88" />
        <circle cx="52" cy="58" r="3" fill="#6b3a14" />
        <circle cx="68" cy="52" r="2.4" fill="#6b3a14" />
        <circle cx="70" cy="68" r="3.2" fill="#6b3a14" />
        <circle cx="58" cy="70" r="2" fill="#6b3a14" />
        <path d="M42 50a22 22 0 0 1 14-10" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
  },
  kunefe: {
    bg: "#7f9a3a",
    draw: () => (
      <>
        <Plate fill="#f1e4c8" />
        <circle cx="60" cy="60" r="30" fill="#d89a2c" />
        <circle cx="60" cy="60" r="30" fill="none" stroke="#a8641a" strokeWidth="2" />
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M60 60L${60 + 30 * Math.cos((i * Math.PI) / 7)} ${60 + 30 * Math.sin((i * Math.PI) / 7)}`} stroke="#f0bb55" strokeWidth="2.2" opacity="0.7" />
        ))}
        <circle cx="60" cy="60" r="16" fill="#e9b04a" />
        {[[52, 52], [66, 50], [70, 64], [54, 68], [60, 60], [48, 62]].map(([x, y], i) => (
          <rect key={`${x}-${y}`} x={x - 2} y={y - 1.5} width="5" height="3" rx="1.4" fill={i % 2 ? "#7f9a3a" : "#a6c050"} transform={`rotate(${i * 40} ${x} ${y})`} />
        ))}
      </>
    ),
  },
  cake: {
    bg: "#b86a2a",
    draw: () => (
      <>
        <Plate fill="#fbf4e6" />
        <path d="M34 78l26-40 26 40z" fill="#e0a13a" />
        <path d="M34 78l26-40 26 40z" fill="none" stroke="#a8641a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M44 62h32M39 70h42" stroke="#c07a22" strokeWidth="2" opacity="0.7" />
        <path d="M60 38l26 40h-8L60 48z" fill="#f4c46a" opacity="0.6" />
        <circle cx="60" cy="50" r="3.4" fill="#d9a74a" />
        <path d="M52 56c0 8-4 10-4 14M62 56c0 7 3 9 3 15M70 62c0 6-2 8-2 12" stroke="#f7e1a0" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
        <rect x="56" y="68" width="8" height="4" rx="2" fill="#7f9a3a" transform="rotate(-20 60 70)" />
      </>
    ),
  },
  ayran: {
    bg: "#4a6e86",
    draw: () => (
      <>
        <ellipse cx="60" cy="100" rx="26" ry="6" fill="#000" opacity="0.25" />
        <path d="M38 28h44l-4 68q0 6-6 6H48q-6 0-6-6z" fill="#e9f0f2" opacity="0.5" />
        <path d="M40 40h40l-3 54q0 6-6 6H49q-6 0-6-6z" fill="#fbf7ec" />
        <path d="M40 40h40l-.6 8c-8 4-12-3-19.4 2s-12-4-20 0z" fill="#fff" />
        <path d="M46 52l2 40" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="60" cy="28" rx="22" ry="4" fill="#e9f0f2" opacity="0.6" />
        <path d="M54 94q6 4 12 0" stroke="#c9d6da" strokeWidth="2" fill="none" />
        <Herb x={80} y={36} rot={30} s={0.7} />
      </>
    ),
  },
  lemonade: {
    bg: "#d6b53a",
    draw: () => (
      <>
        <ellipse cx="60" cy="100" rx="26" ry="6" fill="#000" opacity="0.25" />
        <path d="M38 22h44l-4 74q0 6-6 6H48q-6 0-6-6z" fill="#f9f3d6" opacity="0.55" />
        <path d="M41 36h38l-3 58q0 6-6 6H50q-6 0-6-6z" fill="#f4dc55" />
        <path d="M41 36h38l-.4 8H41.4z" fill="#f9ec9a" />
        {[[52, 56], [66, 66], [56, 80], [68, 50]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#fff" opacity="0.7" />
        ))}
        <path d="M47 46l2 44" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <g transform="translate(78 30)">
          <circle r="13" fill="#f3d048" stroke="#b79a1f" strokeWidth="1.6" />
          <circle r="10" fill="#f9e98a" />
          <path d="M0 0v-10M0 0l9-4M0 0l9 5M0 0l-9-4M0 0l-9 5M0 0v10" stroke="#f3d048" strokeWidth="1.2" />
        </g>
        <Herb x={54} y={30} rot={-30} s={1} />
        <Herb x={64} y={28} rot={25} s={0.9} />
      </>
    ),
  },
  coffee: {
    bg: "#4b2e1e",
    draw: () => (
      <>
        <ellipse cx="60" cy="70" rx="42" ry="34" fill="#000" opacity="0.3" />
        <circle cx="60" cy="62" r="38" fill="#efe3cb" />
        <circle cx="60" cy="62" r="32" fill="none" stroke={INK} strokeOpacity="0.1" strokeWidth="1.6" />
        <rect x="84" y="56" width="18" height="10" rx="5" fill="#f6ecd9" stroke="#c9b68e" strokeWidth="1.4" />
        <circle cx="60" cy="62" r="22" fill="#fbf7ec" />
        <circle cx="60" cy="62" r="17" fill="#3a2012" />
        <path d="M48 58c6-6 18-6 24 0" fill="none" stroke="#a8743a" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
        <ellipse cx="60" cy="66" rx="9" ry="5" fill="#c99a62" opacity="0.7" />
        <path d="M46 52a18 18 0 0 1 10-7" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M54 30c-3-4 3-6 0-10M64 28c-3-4 3-6 0-10" fill="none" stroke="#f6ecd9" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      </>
    ),
  },
  tea: {
    bg: "#8a2f24",
    draw: () => (
      <>
        <ellipse cx="60" cy="96" rx="40" ry="10" fill="#000" opacity="0.25" />
        <ellipse cx="60" cy="92" rx="38" ry="9" fill="#efe3cb" stroke="#c9b68e" strokeWidth="1.4" />
        <ellipse cx="60" cy="90" rx="26" ry="5" fill="#f9f2e0" />
        <path d="M38 36c0 20 6 32 10 42q2 8 12 8t12-8c4-10 10-22 10-42z" fill="#f6efe0" opacity="0.45" />
        <path d="M40 46c1 18 6 28 10 36q2 6 10 6t10-6c4-8 9-18 10-36z" fill="#b3321e" />
        <path d="M40 46c1 18 6 28 10 36q2 6 10 6t10-6c4-8 9-18 10-36z" fill="#e4672a" opacity="0.35" />
        <path d="M38 36q22 6 44 0l-.4 6q-21.6 5-43.2 0z" fill="#f6efe0" opacity="0.6" />
        <path d="M46 52l3 24" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        <path d="M56 28c-3-4 3-6 0-10M66 26c-3-4 3-6 0-10" fill="none" stroke="#f6ecd9" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
        <rect x="88" y="84" width="14" height="3" rx="1.5" fill="#c9b68e" transform="rotate(-18 95 86)" />
      </>
    ),
  },
};

export function DishArt({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  const a = art[kind];
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="120" height="120" fill={a.bg} />
      <g opacity="0.16" fill="#000">
        <rect y="22" width="120" height="2" />
        <rect y="58" width="120" height="2" />
        <rect y="94" width="120" height="2" />
      </g>
      <circle cx="104" cy="14" r="26" fill="#fff" opacity="0.07" />
      {a.draw()}
    </svg>
  );
}

// The single place a dish picture is drawn: the owner's photo when there is one,
// otherwise the drawing for its kind.
export function DishPicture({
  name,
  kind,
  photo,
  className = "",
}: {
  name: string;
  kind: ArtKind;
  photo?: string;
  className?: string;
}) {
  if (photo) {
    return <img src={photo} alt={name} loading="lazy" className={`${className} object-cover`} />;
  }
  return <DishArt kind={kind} className={className} />;
}
