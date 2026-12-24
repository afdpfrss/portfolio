import type { Measure } from "@/lib/details";

// Before / After と、架空データで実際に動かして測った値。
// compact はトップの「最初に見てほしい3件」用(手順の数と数字だけ)。測り方は紹介ページに全文を載せる。
export default function BeforeAfter({ m, compact = false }: { m: Measure; compact?: boolean }) {
  if (compact) {
    return (
      <div className="ba compact">
        <p className="ba-line">
          <span className="ba-tag b">Before</span>{m.beforeShort ?? `手作業で ${m.before.length} 工程`}
          <span className="ba-arrow" aria-hidden>→</span>
          <span className="ba-tag a">After</span>{m.after}
        </p>
        <ul className="ba-figs">
          {m.figures.map((f) => (
            <li key={f.l}><b>{f.v}</b><span>{f.l}</span></li>
          ))}
        </ul>
        <p className="ba-src">架空のデータで実際に動かして測った値(測り方は紹介ページ)</p>
      </div>
    );
  }
  return (
    <div className="ba">
      <div className="ba-cols">
        <div className="ba-col" data-reveal>
          <p className="ba-tag b">Before</p>
          <h3>手作業で行う {m.before.length} つの工程</h3>
          <p className="ba-count">この作品が代わりに行う作業を、手で行う場合の手順に置き換えて1つずつ数えています。</p>
          <ol>{m.before.map((x) => <li key={x}>{x}</li>)}</ol>
        </div>
        <div className="ba-col after" data-reveal>
          <p className="ba-tag a">After</p>
          <h3>{m.after}</h3>
          <ul className="ba-figs">
            {m.figures.map((f) => (
              <li key={f.l}><b>{f.v}</b><span>{f.l}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="ba-method"><b>測り方</b>{m.method}</p>
    </div>
  );
}
