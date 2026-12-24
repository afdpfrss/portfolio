const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const items = [
  ["works", "作品"],
  ["price", "料金"],
  ["faq", "よくある質問"],
  ["services", "できること"],
  ["career", "経歴"],
  ["stack", "技術・資格"],
] as const;

// トップでは同じページ内のリンク、紹介ページではトップの各見出しへのリンクにする。
// 右上の「相談する」は、スマホでもメニューの外に常に出しておく。
export default function SiteNav({ home = false }: { home?: boolean }) {
  const to = (id: string) => (home ? `#${id}` : `${base}/#${id}`);
  return (
    <header className="nav">
      <div className="nav-in">
        <a href={home ? "#top" : `${base}/`} className="brand">Suno12</a>
        <nav aria-label="メイン">
          {items.map(([id, label]) => <a key={id} href={to(id)}>{label}</a>)}
        </nav>
        <a className="btn nav-cta" href={to("contact")}>無料で相談する</a>
      </div>
    </header>
  );
}
