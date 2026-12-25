// 図形で描いたイラスト(写真・外部の素材は使っていない)

export function HeroBowl({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 320" role="img" aria-label="湯気の立つ定食のイラスト">
      <ellipse cx="200" cy="270" rx="180" ry="34" fill="#e8d6bd" />
      <rect x="40" y="190" width="320" height="80" rx="18" fill="#7a5233" />
      <rect x="40" y="190" width="320" height="16" rx="8" fill="#8f6440" />
      {/* 茶わん */}
      <path d="M90 170 h110 a55 55 0 0 1 -110 0z" fill="#f4efe6" stroke="#2b211b" strokeWidth="3" />
      <ellipse cx="145" cy="170" rx="55" ry="10" fill="#fffdf8" stroke="#2b211b" strokeWidth="3" />
      {/* 汁わん */}
      <path d="M215 175 h100 a50 50 0 0 1 -100 0z" fill="#a4441f" stroke="#2b211b" strokeWidth="3" />
      <ellipse cx="265" cy="175" rx="50" ry="9" fill="#c98a4f" stroke="#2b211b" strokeWidth="3" />
      <circle cx="252" cy="174" r="4" fill="#4d6b3c" /><circle cx="272" cy="176" r="3" fill="#4d6b3c" />
      {/* はし */}
      <rect x="70" y="236" width="270" height="6" rx="3" fill="#2b211b" transform="rotate(-4 200 240)" />
      <rect x="70" y="248" width="270" height="6" rx="3" fill="#2b211b" transform="rotate(-2 200 250)" />
      {/* 湯気 */}
      <g fill="none" stroke="#c9a98a" strokeWidth="5" strokeLinecap="round">
        <path d="M125 140 q-14 -20 0 -40 q14 -20 0 -40" />
        <path d="M160 135 q-14 -20 0 -40 q14 -20 0 -40" />
        <path d="M255 140 q-14 -20 0 -40 q14 -20 0 -40" />
      </g>
    </svg>
  );
}

export function IconRice() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden>
      <path d="M6 22 h36 a18 18 0 0 1 -36 0z" fill="#f4efe6" stroke="#2b211b" strokeWidth="2.5" />
      <path d="M12 22 q12 -14 24 0z" fill="#fff" stroke="#2b211b" strokeWidth="2" />
    </svg>
  );
}
export function IconLeaf() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden>
      <path d="M8 40 C8 18 22 8 42 8 C42 28 30 40 8 40z" fill="#4d6b3c" />
      <path d="M10 38 L34 14" stroke="#fbf6ee" strokeWidth="2.5" />
    </svg>
  );
}
export function IconClock() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden>
      <circle cx="24" cy="24" r="18" fill="#fff" stroke="#a4441f" strokeWidth="3" />
      <path d="M24 13 V24 L32 29" stroke="#2b211b" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// おすすめの料理(焼き魚・唐揚げ・煮物)
export function Dish({ kind, label }: { kind: "fish" | "karaage" | "nimono"; label: string }) {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label}>
      <ellipse cx="160" cy="100" rx="120" ry="58" fill="#fffdf8" stroke="#2b211b" strokeWidth="3" />
      {kind === "fish" && (
        <g>
          <path d="M80 100 q60 -40 130 0 q-70 40 -130 0z" fill="#b98a5a" stroke="#2b211b" strokeWidth="3" />
          <path d="M210 100 l30 -22 v44z" fill="#b98a5a" stroke="#2b211b" strokeWidth="3" />
          <circle cx="100" cy="96" r="4" fill="#2b211b" />
          <path d="M130 88 l10 24 M155 86 l10 28 M180 88 l10 24" stroke="#7a5233" strokeWidth="3" />
          <path d="M235 128 q15 -6 25 4 q-12 8 -25 -4z" fill="#4d6b3c" />
        </g>
      )}
      {kind === "karaage" && (
        <g fill="#c07a2f" stroke="#2b211b" strokeWidth="3">
          <ellipse cx="125" cy="92" rx="26" ry="20" />
          <ellipse cx="170" cy="84" rx="26" ry="20" />
          <ellipse cx="148" cy="116" rx="26" ry="20" />
          <ellipse cx="195" cy="112" rx="24" ry="19" />
          <path d="M222 80 l18 -6 l-4 18z" fill="#f1d34d" />
          <path d="M90 118 q-8 -18 10 -24 q8 16 -10 24z" fill="#5f8a45" />
        </g>
      )}
      {kind === "nimono" && (
        <g stroke="#2b211b" strokeWidth="3">
          <circle cx="125" cy="98" r="22" fill="#e8a33d" />
          <rect x="150" y="76" width="40" height="34" rx="8" fill="#d9c79b" />
          <path d="M195 112 l26 -30 l14 12 l-26 30z" fill="#e07a3a" />
          <circle cx="165" cy="124" r="12" fill="#5f8a45" />
          <path d="M108 120 q30 10 100 0" fill="none" stroke="#b07a3e" />
        </g>
      )}
    </svg>
  );
}

// 店の周りの略図(地図の代わり)
export function MapSketch() {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label="店の周りの略図: △△駅の東口を出て大通りを東へ進み、2つ目の角を左に曲がった右手に店があります(架空の地図)">
      <rect width="480" height="320" fill="#efe7da" />
      <rect x="0" y="140" width="480" height="40" fill="#fff" />
      <rect x="300" y="0" width="36" height="320" fill="#fff" />
      <rect x="150" y="0" width="30" height="140" fill="#fff" />
      <rect x="20" y="60" width="110" height="60" rx="6" fill="#4d6b3c" />
      <text x="75" y="96" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700">△△駅</text>
      <text x="96" y="132" fill="#2b211b" fontSize="13">東口</text>
      <path d="M130 160 H318 V70" fill="none" stroke="#a4441f" strokeWidth="5" strokeDasharray="10 8" strokeLinecap="round" />
      <circle cx="360" cy="70" r="20" fill="#a4441f" />
      <text x="360" y="76" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700">店</text>
      <text x="390" y="76" fill="#2b211b" fontSize="14" fontWeight="700">みほん食堂</text>
      <rect x="200" y="200" width="80" height="50" rx="6" fill="#d9c9b0" />
      <text x="240" y="230" textAnchor="middle" fill="#2b211b" fontSize="13">〇〇公園</text>
      <text x="360" y="300" textAnchor="middle" fill="#5e5047" fontSize="12">架空の地図です</text>
    </svg>
  );
}
