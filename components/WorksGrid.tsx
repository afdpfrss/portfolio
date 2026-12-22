"use client";
import { useState } from "react";
import { categories, type Category } from "@/lib/categories";
import type { Work } from "@/lib/works";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// 作品カードの一覧と絞り込み。
// 表示は React の状態(cat)だけで決める。カードには data-reveal(Motion.tsx が classList を直接書き換える仕組み)を使わない。
// 絞り込みでは、該当する作品だけを描画する(隠す・透明にする処理はしない)。key に絞り込みの値を含め、切り替えのたびに作り直す。
export default function WorksGrid({ works }: { works: Work[] }) {
  const [cat, setCat] = useState<Category | "all">("all");
  const shown = cat === "all" ? works : works.filter((w) => w.cats.includes(cat));
  const count = (c: Category | "all") => (c === "all" ? works.length : works.filter((w) => w.cats.includes(c)).length);
  return (
    <>
      <div className="filters" role="group" aria-label="作品の絞り込み">
        {(["all", ...categories] as const).map((c) => (
          <button key={c} type="button" className={`chipbtn${cat === c ? " on" : ""}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c === "all" ? "すべて" : c}<span>{count(c)}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} 件の作品を表示しています</p>
      <div className="works">
        {shown.map((w) => {
          const href = `${base}/works/${w.repo}/`;
          return (
            <article className="work" key={`${cat}:${w.repo}`} id={w.repo}>
              <div className="work-media">
                {w.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`${base}/${w.image}`} width={1000} height={625} alt="" loading="lazy" decoding="async" />
                )}
              </div>
              <div className="work-body">
                <p className="cats">{w.cats.join(" / ")}</p>
                <h3><a className="work-link" href={href}>{w.title}</a></h3>
                <p>{w.summary}</p>
                <ul className="tags">{w.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                {w.build?.tests != null && <p className="meta">自動テスト {w.build.tests} 件</p>}
                <div className="links">
                  <a className="btn primary" href={href} aria-label={`詳しく見る(${w.title})`}>詳しく見る <span aria-hidden>→</span></a>
                  {w.demo && <a className="btn" href={w.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>↗</span></a>}
                  <a className="btn" href={w.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="small muted" style={{ marginTop: 16 }}>テスト件数は各作品の README の記載です。</p>
    </>
  );
}
