import type { Metadata } from "next";
import s from "../c.module.css";
import { cases } from "../co";
import { CaseArt } from "../Art";

export const metadata: Metadata = { title: "施工事例" };

export default function WorksPage() {
  return (
    <>
      <div className={s.pageHead}><div className={s.wrap}><span className={s.eyebrow}>これまでの工事</span><h1>施工事例</h1></div></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <p className={s.lead}>ここに載せている事例は、すべて見本のための架空のものです。実際の制作では、お客さまの工事の写真と説明を載せ、種類ごとに絞り込めるようにします。</p>
          <h2>事例の一覧</h2>
          <div className={s.works}>
            {cases.map((w) => (
              <article className={s.work} key={w.title}>
                <CaseArt shape={w.shape} label={`${w.title}のイラスト`} />
                <div className={s.workBody}>
                  <p><span className={s.chip}>{w.kind}</span><span className={s.chip}>{w.area}</span></p>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                  <p className={s.meta}>{w.period}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
