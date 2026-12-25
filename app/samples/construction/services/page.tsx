import type { Metadata } from "next";
import s from "../c.module.css";
import { CaseArt } from "../Art";

export const metadata: Metadata = { title: "事業内容" };

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const svcs = [
  { id: "new", t: "住宅の新築", shape: "house" as const, d: "木造の注文住宅を、ご要望の聞き取り・設計・施工・引き渡しまで一貫して担当します。", list: ["土地の状態の調査とご提案", "間取り・仕様の打ち合わせ(模型・図面でご説明)", "工事中の写真での報告", "引き渡し後の定期点検(1年・5年・10年)"] },
  { id: "reform", t: "リフォーム・修繕", shape: "kitchen" as const, d: "キッチン・浴室などの水まわりから、外壁・屋根の塗り替え、間取りの変更まで。網戸1枚の修理からお受けします。", list: ["水まわりの交換", "外壁・屋根の補修と塗装", "手すりの取り付け・段差の解消", "雨もり・建具の修理"] },
  { id: "public", t: "外構・公共工事", shape: "bridge" as const, d: "駐車場・フェンス・塀などの外構工事と、道路・橋・水路の補修などの公共工事を行います。", list: ["駐車場の舗装・カーポート", "フェンス・ブロック塀の工事", "道路・橋・水路の補修", "災害時の応急の工事"] },
];

const flow = [
  { t: "ご相談", d: "お電話かフォームで、ご希望をお聞かせください。" },
  { t: "現地調査", d: "担当者が伺い、寸法と状態を確かめます(無料)。" },
  { t: "お見積り", d: "内訳つきの見積書と、工事の流れをご説明します。" },
  { t: "工事・引き渡し", d: "工事中も写真でご報告し、完成後に点検します。" },
];

export default function ServicesPage() {
  return (
    <>
      <div className={s.pageHead}><div className={s.wrap}><span className={s.eyebrow}>しごと</span><h1>事業内容</h1></div></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          {svcs.map((v) => (
            <div className={s.svcBlock} id={v.id} key={v.id}>
              <CaseArt shape={v.shape} label={`${v.t}のイラスト`} />
              <div>
                <h2>{v.t}</h2>
                <p>{v.d}</p>
                <ul className={s.svcList}>{v.list.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className={`${s.sec} ${s.secWhite}`}>
        <div className={s.wrap}>
          <h2>ご依頼の流れ</h2>
          <ol className={s.steps}>{flow.map((f) => <li key={f.t}><h3>{f.t}</h3><p>{f.d}</p></li>)}</ol>
          <div className={s.cta}><a className={s.btn} href={`${base}/samples/construction/contact/`}>無料で相談・見積り</a></div>
        </div>
      </section>
    </>
  );
}
