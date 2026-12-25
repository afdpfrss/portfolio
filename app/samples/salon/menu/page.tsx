import type { Metadata } from "next";
import s from "../s.module.css";
import { yen } from "../studio";

export const metadata: Metadata = { title: "メニュー・料金" };

const plans = [
  { t: "月4回コース", p: 12000, note: "月に4回まで(グループ)", list: ["1回あたり 3,000円", "翌月への繰り越し 1回まで"] },
  { t: "通い放題コース", p: 18000, note: "グループレッスン受け放題", list: ["1日1回まで", "マットの貸し出しつき"], tint: true },
  { t: "パーソナル", p: 7000, note: "マンツーマン 50分・1回", list: ["回数券(5回)もあります", "姿勢の記録をお渡しします"] },
];

const singles: { name: string; sub: string; price: number }[] = [
  { name: "グループレッスン(1回)", sub: "60分・最大4名", price: 3500 },
  { name: "ストレッチとボディケア", sub: "40分・マンツーマン", price: 4500 },
  { name: "入会金", sub: "体験レッスンの当日にご入会の方は無料", price: 5000 },
  { name: "ウェア・タオルの貸し出し", sub: "1回", price: 300 },
];

export default function MenuPage() {
  return (
    <>
      <div className={s.pageHead}><span className={s.eyebrow}>メニュー</span><h1>メニュー・料金</h1></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <h2>月額のコース</h2>
          <p className={s.lead}>価格はすべて税込・見本のための架空の価格です。</p>
          <div className={s.plans}>
            {plans.map((p) => (
              <div key={p.t} className={`${s.plan} ${p.tint ? s.planTint : ""}`}>
                <h3>{p.t}</h3>
                <p className={s.small}>{p.note}</p>
                <p className={s.planPrice}>{yen(p.p)}<small>{p.t === "パーソナル" ? "/回" : "/月"}</small></p>
                <ul className={s.planList}>{p.list.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={`${s.sec} ${s.secTint}`}>
        <div className={s.narrow}>
          <h2>そのほかのメニュー</h2>
          <table className={s.priceTable}>
            <tbody>{singles.map((x) => <tr key={x.name}><th scope="row">{x.name}<small>{x.sub}</small></th><td>{yen(x.price)}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}
