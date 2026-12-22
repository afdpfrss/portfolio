"use client";
import { useEffect, useRef, useState } from "react";
import { categories, type Category } from "@/lib/categories";
import type { Work } from "@/lib/works";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function WorksGrid({ works }: { works: Work[] }) {
  const [cat, setCat] = useState<Category | "all">("all");
  const grid = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  // 絞り込みで className が描き直されると、スクロール表示の印(in)が消えて透明のままになる。
  // 切り替えのたびに、見えている作品へ印を付け直す(初回はスクロール表示に任せる)。
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    grid.current?.querySelectorAll<HTMLElement>(".work").forEach((e) => e.classList.add("in"));
  }, [cat]);
  useEffect(() => {
    const open = () => { if (window.location.hash.length > 1) setCat("all"); };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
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
      <div className="works" ref={grid}>
        {works.map((w) => {
          const show = cat === "all" || w.cats.includes(cat);
          return (
            <article className={`work${show ? "" : " off"}`} key={w.repo} id={w.repo} hidden={!show} data-reveal>
              <div className="work-media">
                {w.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`${base}/${w.image}`} width={1000} height={625} alt={`${w.title} のスクリーンショット`} loading="lazy" decoding="async" />
                ) : (
                  <div className="ph" style={{ ["--h" as string]: w.hue }} role="img" aria-label={`${w.title} のイメージ`}>
                    <span>{w.tech[0]}</span>
                  </div>
                )}
                <div className="badges">
                  {w.personal && <span className="badge solo">個人開発</span>}
                  {w.cats.map((c) => <span className="badge" key={c}>{c}</span>)}
                </div>
              </div>
              <div className="work-body">
                <h3>{w.title}</h3>
                <p>{w.summary}</p>
                <ul className="tags dark">{w.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                {w.build && (
                  <p className="rec">
                    <b>制作の記録</b>
                    {w.build.tests != null && <span>自動テスト {w.build.tests} 件</span>}
                    {w.build.agentMinutes != null && <span>初版の AI 作業時間 約{w.build.agentMinutes}分<sup>※</sup></span>}
                  </p>
                )}
                <div className="links">
                  {w.demo && <a className="btn demo" href={w.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>→</span></a>}
                  <a className={`btn ghost${w.demo ? "" : " lone"}`} href={w.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="note small">※ 作業時間は、初版を作った AI エージェントの実行時間です。その後のバージョンアップや、人による確認・修正の時間は含みません。テスト件数は各作品の README の記載です。</p>
    </>
  );
}
