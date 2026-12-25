import type { Metadata } from "next";
import s from "../c.module.css";
import { Icon } from "../Art";

export const metadata: Metadata = { title: "採用情報" };

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const jobs: { t: string; rows: [string, string][] }[] = [
  { t: "施工管理(住宅・リフォーム)", rows: [["仕事の内容", "現場の工程・品質・安全の管理、お客さまとの打ち合わせ"], ["応募の条件", "普通自動車免許。経験者歓迎、未経験も可"], ["給与", "月給 〇〇万円〜(見本のための表記)"], ["勤務時間", "8:00〜17:00(休憩90分)"], ["休日", "日曜・祝日、隔週土曜、夏季・年末年始"]] },
  { t: "大工・現場スタッフ", rows: [["仕事の内容", "木造住宅の建て方・内装、リフォームの施工"], ["応募の条件", "経験・資格は問いません"], ["給与", "日給 〇〇,〇〇〇円〜(見本のための表記)"], ["勤務時間", "8:00〜17:00(休憩90分)"], ["休日", "日曜・祝日、隔週土曜、夏季・年末年始"]] },
];

export default function RecruitPage() {
  return (
    <>
      <div className={s.pageHead}><div className={s.wrap}><span className={s.eyebrow}>はたらく</span><h1>採用情報</h1></div></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <h2>はたらく環境</h2>
          <ul className={s.cards}>
            <li className={s.card}><Icon name="shield" /><h3>資格の取得を支えます</h3><p>施工管理技士などの受験の費用を会社が出します。</p></li>
            <li className={s.card}><Icon name="people" /><h3>先輩と2人で現場へ</h3><p>入社してしばらくは、先輩と一緒に現場を回ります。</p></li>
            <li className={s.card}><Icon name="clock" /><h3>現場は近くが中心</h3><p>〇〇市とその周辺の現場が中心で、直行・直帰もできます。</p></li>
          </ul>
        </div>
      </section>
      <section className={`${s.sec} ${s.secWhite}`}>
        <div className={s.wrap}>
          <h2>募集の職種</h2>
          <p className={s.small}>条件はすべて見本のための架空の表記です。</p>
          {jobs.map((j) => (
            <div key={j.t} style={{ marginBottom: 32 }}>
              <h3>{j.t}</h3>
              <table className={s.table}><tbody>{j.rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
            </div>
          ))}
          <h2>応募の流れ</h2>
          <ol className={s.steps}>
            <li><h3>応募</h3><p>お問い合わせのフォームで「採用について」を選んでください。</p></li>
            <li><h3>会社の見学</h3><p>ご希望の方は、現場と事務所をご案内します。</p></li>
            <li><h3>面接</h3><p>1回です。履歴書をお持ちください。</p></li>
            <li><h3>内定</h3><p>面接から1週間ほどでご連絡します。</p></li>
          </ol>
          <div className={s.cta}><a className={s.btn} href={`${base}/samples/construction/contact/`}>応募・問い合わせ</a></div>
        </div>
      </section>
    </>
  );
}
