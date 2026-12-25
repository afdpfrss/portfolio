import type { Case } from "./co";

// 図形で描いたイラスト(写真・外部の素材は使っていない)

export function HeroTown({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 440 320" role="img" aria-label="クレーンと建物のイラスト">
      <rect x="0" y="280" width="440" height="40" fill="#0b2140" opacity=".5" />
      {/* クレーン */}
      <rect x="300" y="40" width="14" height="240" fill="#e5731b" />
      <path d="M300 40 h14 M300 80 l14 20 M314 80 l-14 20 M300 120 l14 20 M314 120 l-14 20 M300 160 l14 20 M314 160 l-14 20 M300 200 l14 20 M314 200 l-14 20" stroke="#0b2140" strokeWidth="2" />
      <rect x="160" y="36" width="230" height="12" fill="#e5731b" />
      <rect x="380" y="48" width="24" height="22" fill="#cfd8e6" />
      <line x1="200" y1="48" x2="200" y2="120" stroke="#e3eaf5" strokeWidth="2" />
      <rect x="186" y="120" width="28" height="18" fill="#ffd166" />
      {/* 建物 */}
      <rect x="30" y="150" width="120" height="130" fill="#e3eaf5" />
      <g fill="#13315c">{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={44 + c * 36} y={166 + r * 36} width="24" height="22" />))}</g>
      <path d="M170 200 l50 -40 l50 40 v80 h-100z" fill="#fff" />
      <rect x="208" y="232" width="24" height="48" fill="#b3530a" />
      <rect x="182" y="212" width="20" height="18" fill="#9cc0f0" /><rect x="240" y="212" width="20" height="18" fill="#9cc0f0" />
      <path d="M160 202 l60 -50 l60 50" fill="none" stroke="#e5731b" strokeWidth="8" strokeLinejoin="round" />
    </svg>
  );
}

export function Icon({ name }: { name: "home" | "tool" | "road" | "shield" | "people" | "clock" }) {
  const p: Record<string, React.ReactNode> = {
    home: <path d="M8 26 L28 9 L48 26 V48 H8z M22 48 V34 H34 V48" />,
    tool: <path d="M12 44 L34 22 M30 10 a10 10 0 1 0 16 16 l-6 -6 l-4 4 l-6 -6 l4 -4z" />,
    road: <path d="M18 48 L24 8 M38 48 L32 8 M28 14 V20 M28 28 V34 M28 42 V46" />,
    shield: <path d="M28 6 L46 13 V27 C46 39 38 46 28 50 C18 46 10 39 10 27 V13z M20 28 l6 6 l11 -12" />,
    people: <path d="M20 22 a7 7 0 1 0 0.1 0 M36 22 a7 7 0 1 0 0.1 0 M8 46 c2 -10 22 -10 24 0 M26 46 c2 -10 22 -10 24 0" />,
    clock: <path d="M28 8 a20 20 0 1 0 0.1 0 M28 16 V28 L36 33" />,
  };
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden fill="none" stroke="#13315c" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}

// 施工事例のイラスト(種類ごとに形を変える)
export function CaseArt({ shape, label }: { shape: Case["shape"]; label: string }) {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label}>
      <rect width="320" height="180" fill="#dfe8f4" />
      <rect y="150" width="320" height="30" fill="#b9c6da" />
      {shape === "house" && (<g><rect x="100" y="70" width="120" height="80" fill="#fff" /><path d="M88 74 L160 26 L232 74z" fill="#13315c" /><rect x="114" y="88" width="34" height="26" fill="#9cc0f0" /><rect x="172" y="88" width="34" height="26" fill="#9cc0f0" /><rect x="148" y="120" width="24" height="30" fill="#b3530a" /></g>)}
      {shape === "flat" && (<g><rect x="60" y="92" width="200" height="58" fill="#fff" /><path d="M50 96 L160 64 L270 96z" fill="#4a5566" /><rect x="80" y="106" width="60" height="26" fill="#9cc0f0" /><rect x="200" y="112" width="26" height="38" fill="#b3530a" /></g>)}
      {shape === "kitchen" && (<g>
        <rect width="320" height="150" fill="#f3efe8" />
        {/* 窓 */}
        <rect x="128" y="22" width="64" height="44" fill="#cfe3f7" stroke="#8d99ab" strokeWidth="3" /><line x1="160" y1="22" x2="160" y2="66" stroke="#8d99ab" strokeWidth="3" />
        {/* 吊り戸棚 */}
        <rect x="30" y="20" width="88" height="40" fill="#c9a77c" stroke="#7a5a3a" strokeWidth="2" /><line x1="74" y1="20" x2="74" y2="60" stroke="#7a5a3a" strokeWidth="2" />
        {/* レンジフード */}
        <path d="M212 20 h70 v18 l14 22 h-98 l14 -22z" fill="#d6dbe2" stroke="#8d99ab" strokeWidth="2" />
        {/* 調理台と下の戸棚 */}
        <rect x="22" y="92" width="276" height="10" fill="#4a5566" />
        <rect x="26" y="102" width="268" height="48" fill="#c9a77c" stroke="#7a5a3a" strokeWidth="2" />
        {[26, 93, 160, 227].map((x) => <g key={x}><line x1={x + 67} y1="102" x2={x + 67} y2="150" stroke="#7a5a3a" strokeWidth="2" /><rect x={x + 28} y="112" width="12" height="4" rx="2" fill="#7a5a3a" /></g>)}
        {/* シンクと水栓 */}
        <rect x="132" y="90" width="56" height="6" rx="2" fill="#aab3bf" /><path d="M160 90 v-16 h12 v6" fill="none" stroke="#4a5566" strokeWidth="4" strokeLinecap="round" />
        {/* コンロと鍋 */}
        <rect x="222" y="88" width="64" height="5" fill="#16202e" /><rect x="236" y="72" width="30" height="16" rx="3" fill="#e5731b" /><rect x="230" y="74" width="6" height="3" fill="#e5731b" />
        {/* まな板 */}
        <rect x="52" y="86" width="40" height="6" rx="2" fill="#e8d3b0" />
      </g>)}
      {shape === "shop" && (<g><rect x="70" y="60" width="180" height="90" fill="#fff" /><path d="M64 60 h192 v22 h-192z" fill="#e5731b" /><path d="M64 82 q12 12 24 0 q12 12 24 0 q12 12 24 0 q12 12 24 0 q12 12 24 0 q12 12 24 0 q12 12 24 0 q12 12 24 0" fill="#fff" stroke="#e5731b" strokeWidth="3" /><rect x="90" y="100" width="80" height="50" fill="#9cc0f0" /><rect x="190" y="100" width="40" height="50" fill="#13315c" /></g>)}
      {shape === "fence" && (<g><rect x="20" y="132" width="280" height="18" fill="#8d99ab" /><g fill="#4a5566">{Array.from({ length: 12 }, (_, i) => <rect key={i} x={30 + i * 23} y="70" width="14" height="80" />)}</g><rect x="20" y="84" width="280" height="8" fill="#13315c" /><path d="M60 150 h80 M180 150 h80" stroke="#fff" strokeWidth="4" strokeDasharray="12 10" /></g>)}
      {shape === "bridge" && (<g><rect y="120" width="320" height="60" fill="#7fb0e0" /><path d="M20 100 h280 v12 h-280z" fill="#4a5566" /><path d="M60 112 q100 70 200 0" fill="none" stroke="#4a5566" strokeWidth="10" /><g stroke="#e5731b" strokeWidth="4">{Array.from({ length: 13 }, (_, i) => <line key={i} x1={26 + i * 22} y1="100" x2={26 + i * 22} y2="80" />)}</g><line x1="20" y1="80" x2="300" y2="80" stroke="#e5731b" strokeWidth="5" /></g>)}
    </svg>
  );
}

// 代表の写真の代わり(人物の顔は描かない)
export function Placeholder({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 200 240" role="img" aria-label={label}>
      <rect width="200" height="240" fill="#dfe8f4" />
      <path d="M40 110 L100 60 L160 110 V190 H40z" fill="#fff" stroke="#13315c" strokeWidth="4" />
      <text x="100" y="222" textAnchor="middle" fontSize="13" fill="#4a5566">写真の代わりの図</text>
    </svg>
  );
}
