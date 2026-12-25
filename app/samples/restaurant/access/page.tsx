import type { Metadata } from "next";
import s from "../r.module.css";
import { shop } from "../shop";
import { MapSketch } from "../Art";

export const metadata: Metadata = { title: "アクセス" };

export default function AccessPage() {
  return (
    <>
      <div className={s.pageHead}><div className={s.wrap}><span className={s.eyebrow}>お店の場所</span><h1>アクセス</h1></div></div>
      <section className={s.sec}>
        <div className={`${s.wrap} ${s.accessGrid}`}>
          <div>
            <MapSketch />
            <p className={s.small} style={{ marginTop: 8 }}>見本のため略図にしています。実際の制作では、Google マップの地図を埋め込みます。</p>
          </div>
          <div>
            <table className={s.hours}>
              <tbody>
                <tr><th scope="row">店名</th><td>{shop.name}(架空の店舗)</td></tr>
                <tr><th scope="row">住所</th><td>{shop.address}</td></tr>
                <tr><th scope="row">電話</th><td>{shop.tel}(架空の番号です)</td></tr>
                <tr><th scope="row">電車</th><td>{shop.station}</td></tr>
                <tr><th scope="row">お車</th><td>専用の駐車場はありません。近くのコインパーキングをご利用ください。</td></tr>
                <tr><th scope="row">営業時間</th><td>{shop.hoursShort}</td></tr>
                <tr><th scope="row">定休日</th><td>{shop.closed}</td></tr>
              </tbody>
            </table>
            <h2 style={{ marginTop: 32 }}>駅からの道順</h2>
            <ol>
              <li>△△駅の東口を出て、大通りを右(東)へ進みます。</li>
              <li>2つ目の角(〇〇公園の手前)を左に曲がります。</li>
              <li>50mほど進んだ右手、みほんビルの1階です。</li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
