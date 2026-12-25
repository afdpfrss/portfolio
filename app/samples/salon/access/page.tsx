import type { Metadata } from "next";
import s from "../s.module.css";
import { studio } from "../studio";
import { MapSoft } from "../Art";

export const metadata: Metadata = { title: "アクセス" };

export default function AccessPage() {
  return (
    <>
      <div className={s.pageHead}><span className={s.eyebrow}>アクセス</span><h1>アクセス</h1></div>
      <section className={s.sec}>
        <div className={`${s.wrap} ${s.accessGrid}`}>
          <div>
            <div className={s.map}><MapSoft /></div>
            <p className={s.small} style={{ marginTop: 8 }}>見本のため略図にしています。実際の制作では、Google マップの地図を埋め込みます。</p>
          </div>
          <table className={s.info}>
            <tbody>
              <tr><th scope="row">スタジオ</th><td>{studio.full}(架空の店舗)</td></tr>
              <tr><th scope="row">住所</th><td>{studio.address}</td></tr>
              <tr><th scope="row">電話</th><td>{studio.tel}(架空の番号です)</td></tr>
              <tr><th scope="row">電車</th><td>{studio.station}</td></tr>
              <tr><th scope="row">営業時間</th><td>{studio.hours}</td></tr>
              <tr><th scope="row">定休日</th><td>{studio.closed}</td></tr>
              <tr><th scope="row">持ち物</th><td>動きやすい服装・飲み物(ウェア・タオルの貸し出しもあります)</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
