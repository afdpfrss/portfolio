// 図形で描いたイラスト(人物・写真・外部の素材は使っていない)

export function HeroShapes({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 360" role="img" aria-label="やわらかい曲線と葉の模様のイラスト">
      <circle cx="210" cy="180" r="150" fill="#f3dfe3" />
      <circle cx="290" cy="110" r="60" fill="#dfe7dc" />
      <path d="M60 250 C120 170 220 300 340 210" fill="none" stroke="#b5677d" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 280 C150 210 230 320 350 250" fill="none" stroke="#c9a3ad" strokeWidth="2" strokeLinecap="round" />
      {/* ヨガマット */}
      <rect x="110" y="200" width="200" height="22" rx="11" fill="#efe6dc" stroke="#d9c7b5" />
      <circle cx="310" cy="211" r="14" fill="#e7d8c6" stroke="#d9c7b5" />
      {/* 葉 */}
      <g fill="#a9bba2">
        <path d="M120 150 C110 110 140 80 170 70 C170 110 150 140 120 150z" />
        <path d="M120 150 C90 140 70 110 72 84 C102 92 118 120 120 150z" opacity=".8" />
      </g>
      <line x1="120" y1="150" x2="122" y2="196" stroke="#a9bba2" strokeWidth="3" />
      <circle cx="250" cy="150" r="10" fill="#fff" opacity=".8" />
      <circle cx="275" cy="168" r="5" fill="#fff" opacity=".8" />
    </svg>
  );
}

export function Motif({ kind }: { kind: "wave" | "leaf" | "moon" }) {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden>
      <circle cx="36" cy="36" r="34" fill={kind === "leaf" ? "#dfe7dc" : kind === "moon" ? "#efe6dc" : "#f3dfe3"} />
      {kind === "wave" && <path d="M14 40 q11 -12 22 0 t22 0" fill="none" stroke="#8f4a5e" strokeWidth="3" strokeLinecap="round" />}
      {kind === "leaf" && <path d="M22 50 C22 30 34 20 52 20 C52 38 40 50 22 50z M24 48 L44 28" fill="none" stroke="#5d7356" strokeWidth="3" strokeLinecap="round" />}
      {kind === "moon" && <path d="M44 22 a16 16 0 1 0 6 24 a13 13 0 1 1 -6 -24z" fill="#c9a37e" />}
    </svg>
  );
}

// スタッフの写真の代わり(顔は描かない。形と色だけ)
export function StaffShape({ n }: { n: 0 | 1 | 2 }) {
  const fills = ["#f3dfe3", "#dfe7dc", "#efe6dc"];
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="スタッフの写真を置く場所(見本のため図形にしています)">
      <circle cx="60" cy="60" r="58" fill={fills[n]} />
      {n === 0 && <path d="M30 70 q15 -20 30 0 t30 0" fill="none" stroke="#8f4a5e" strokeWidth="3" strokeLinecap="round" />}
      {n === 1 && <path d="M38 80 C38 52 54 38 82 38 C82 64 66 80 38 80z" fill="#a9bba2" />}
      {n === 2 && <circle cx="60" cy="60" r="22" fill="none" stroke="#c9a37e" strokeWidth="3" />}
    </svg>
  );
}

export function MapSoft() {
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label="スタジオの周りの略図: △△駅の南口を出て、並木道をまっすぐ進んだ左手にスタジオがあります(架空の地図)">
      <rect width="480" height="320" fill="#f6efea" />
      <rect x="0" y="80" width="480" height="34" fill="#fff" />
      <rect x="210" y="80" width="40" height="240" fill="#fff" />
      <g fill="#cfdccb">{[130, 180, 230, 280].map((y) => <circle key={y} cx="196" cy={y} r="9" />)}{[130, 180, 230, 280].map((y) => <circle key={y + 1} cx="264" cy={y} r="9" />)}</g>
      <rect x="170" y="16" width="120" height="54" rx="27" fill="#a9bba2" />
      <text x="230" y="49" textAnchor="middle" fill="#2f3a2d" fontSize="17">△△駅</text>
      <text x="300" y="104" fill="#4a3f45" fontSize="12">南口</text>
      <path d="M230 98 V250 H182" fill="none" stroke="#8f4a5e" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" />
      <circle cx="160" cy="250" r="20" fill="#8f4a5e" />
      <text x="160" y="256" textAnchor="middle" fill="#fff" fontSize="14">ここ</text>
      <text x="60" y="292" fill="#4a3f45" fontSize="13">みほんテラス 2階</text>
      <text x="400" y="306" textAnchor="middle" fill="#6f6268" fontSize="12">架空の地図です</text>
    </svg>
  );
}
