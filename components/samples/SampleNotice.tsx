const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// どのページにも目立つ場所に出す注意書き(架空の店舗・会社であることを明示する)
export const NOTICE = "これは制作の見本です。架空の店舗・会社で、実在の依頼者の実績ではありません。";

export default function SampleNotice({ className, linkClassName }: { className?: string; linkClassName?: string }) {
  return (
    <div className={className} role="note" aria-label="制作の見本についての注意">
      <p>
        <strong>{NOTICE}</strong>
        <span> 店名・会社名・住所・電話番号・人物・数値はすべて架空です。</span>
        <a className={linkClassName} href={`${base}/samples/`}>見本の一覧</a>
        <a className={linkClassName} href={`${base}/`}>制作者(Suno12)のポートフォリオ</a>
      </p>
    </div>
  );
}
