import type { Metadata } from "next";
import s from "../c.module.css";
import { co } from "../co";
import { Placeholder } from "../Art";

export const metadata: Metadata = { title: "会社概要" };

const rows: [string, string][] = [
  ["会社名", `${co.name}(架空の会社)`],
  ["所在地", co.address],
  ["電話・FAX", `TEL ${co.tel} / FAX ${co.fax}(架空の番号)`],
  ["代表者", "代表取締役 見本 太郎(架空の人物)"],
  ["設立", "〇〇年〇月"],
  ["資本金", "〇,〇〇〇万円"],
  ["従業員数", "〇〇名"],
  ["建設業許可", "〇〇県知事許可(般-00)第000000号(見本のための架空の表記)"],
  ["事業内容", "住宅の新築・リフォーム、外構工事、土木・公共工事"],
  ["対応エリア", "〇〇市・△△町・□□市とその周辺"],
];

export default function CompanyPage() {
  return (
    <>
      <div className={s.pageHead}><div className={s.wrap}><span className={s.eyebrow}>会社を知る</span><h1>会社概要</h1></div></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <h2>代表あいさつ</h2>
          <div className={s.greet}>
            <Placeholder label="代表の写真を置く場所(見本のため図形にしています)" />
            <div>
              <p>私たちは〇〇市で、住まいとまちの工事を続けてきました。家を建てることも、道路を直すことも、そこで暮らす方の毎日を支える仕事だと考えています。</p>
              <p>ご相談には、できること・できないこと、費用の内訳をはっきりお伝えします。工事が終わったあとも、困ったときに最初に思い出していただける会社でありたいと思います。</p>
              <p className={s.sign}>代表取締役 見本 太郎(架空の人物)</p>
            </div>
          </div>
        </div>
      </section>
      <section className={`${s.sec} ${s.secWhite}`}>
        <div className={s.wrap}>
          <h2>会社概要</h2>
          <table className={s.table}>
            <tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
          </table>
          <p className={s.small} style={{ marginTop: 12 }}>「〇」の部分は、実際の制作ではお客さまの会社の情報を入れます。</p>
        </div>
      </section>
      <section className={s.sec}>
        <div className={s.wrap}>
          <h2>沿革</h2>
          <ol className={s.timeline}>
            <li><b>〇〇年</b>〇〇市で大工の工務店として創業</li>
            <li><b>〇〇年</b>株式会社に改組し、みほん建設株式会社に</li>
            <li><b>〇〇年</b>土木・公共工事を始める</li>
            <li><b>〇〇年</b>リフォームの相談窓口を開設</li>
          </ol>
        </div>
      </section>
    </>
  );
}
