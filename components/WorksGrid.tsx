"use client";
import { useState } from "react";
import { categories, type Category } from "@/lib/categories";
import type { Work } from "@/lib/works";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// 作品カードの一覧と絞り込み。
// 表示は React の状態(cat)だけで決める。カードには data-reveal(Motion.tsx が classList を直接書き換える仕組み)を使わない。
// 絞り込みのたびに key を変えてカードを作り直し、CSS の @keyframes(.work の card-in)でフェードインさせる。
// アニメーションが終われば(または動かなければ)、元の不透明な状態に必ず戻る。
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
        {shown.map((w, i) => {
          const href = `${base}/works/${w.repo}/`;
          return (
            <article className="work" key={`${cat}:${w.repo}`} id={w.repo} style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}>
              <div className="work-media">
                {w.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`${base}/${w.image}`} width={1000} height={625} alt="" loading="lazy" decoding="async" />
                )}
                <div className="badges">
                  {w.cats.map((c) => <span className="badge" key={c}>{c}</span>)}
                </div>
              </div>
              <div className="work-body">
                <h3><a className="work-link" href={href}>{w.title}</a></h3>
                <p>{w.summary}</p>
                <ul className="tags dark">{w.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                {w.build?.tests != null && (
                  <p className="rec"><b>制作の記録</b><span>自動テスト {w.build.tests} 件</span></p>
                )}
                <div className="links">
                  <a className="btn more" href={href} aria-label={`詳しく見る(${w.title})`}>詳しく見る <span aria-hidden>→</span></a>
                  {w.demo && <a className="btn demo" href={w.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>↗</span></a>}
                  <a className="btn ghost" href={w.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="note small">テスト件数は各作品の README の記載です。カードを押すと、作品ごとの紹介ページを開きます。</p>
    </>
  );
}
