const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const items = [
  ["works", "作品"],
  ["services", "できること"],
  ["stack", "技術・資格"],
  ["career", "経歴"],
  ["contact", "ご依頼"],
] as const;

// トップでは同じページ内のリンク、紹介ページではトップの各見出しへのリンクにする。
export default function SiteNav({ home = false }: { home?: boolean }) {
  const to = (id: string) => (home ? `#${id}` : `${base}/#${id}`);
  return (
    <header className="nav">
      <div className="nav-in">
        <a href={home ? "#top" : `${base}/`} className="brand">Suno12</a>
        <nav aria-label="メイン">
          {items.map(([id, label]) => <a key={id} href={to(id)}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}
