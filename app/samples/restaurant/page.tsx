import s from "./r.module.css";
import { shop, menu, yen } from "./shop";
import DemoCall from "@/components/samples/DemoCall";
import { HeroBowl, IconRice, IconLeaf, IconClock, Dish } from "./Art";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const r = `${base}/samples/restaurant`;

const picks = [
  { kind: "fish" as const, name: "焼き魚定食" },
  { kind: "karaage" as const, name: "鶏の唐揚げ定食" },
  { kind: "nimono" as const, name: "季節の野菜の煮物定食" },
];
const all = menu.flatMap((c) => c.items);

export default function RestaurantTop() {
  return (
    <>
      <section className={s.hero}>
        <div className={`${s.wrap} ${s.heroIn}`}>
          <div>
            <span className={s.eyebrow}>〇〇市 △△駅から徒歩5分</span>
            <h1><span>毎日食べても、</span><span>ほっとする定食を。</span></h1>
            <p className={s.lead}>炊きたてのごはんと、だしから取るみそ汁。昼は定食、夜は一品料理とお酒もどうぞ。お一人さまも、ご家族でも気軽に入れるお店です。</p>
            <div className={s.cta}>
              <a className={s.btn} href={`${r}/menu/`}>メニューを見る</a>
              <a className={`${s.btn} ${s.btnLine}`} href={`${r}/contact/`}>ご予約・お問い合わせ</a>
            </div>
            <p className={s.callRow}><DemoCall tel={shop.tel} className={s.call} noteClassName={s.callNote} /></p>
          </div>
          <HeroBowl className={s.heroArt} />
        </div>
      </section>

      <section className={s.sec} aria-labelledby="points-h">
        <div className={s.wrap}>
          <span className={s.eyebrow}>お店のこだわり</span>
          <h2 id="points-h">3つの約束</h2>
          <ul className={s.points}>
            <li><IconRice /><h3>ごはんは土鍋で炊きます</h3><p>お昼と夜の営業の前に、その日の分を炊いています。</p></li>
            <li><IconLeaf /><h3>野菜は近くの畑から</h3><p>季節の野菜を、煮物や小鉢でたっぷり使います。</p></li>
            <li><IconClock /><h3>お昼は10分でお出しします</h3><p>お昼休みの方も、安心してお越しください。</p></li>
          </ul>
        </div>
      </section>

      <section className={`${s.sec} ${s.secAlt}`} aria-labelledby="picks-h">
        <div className={s.wrap}>
          <span className={s.eyebrow}>おすすめ</span>
          <h2 id="picks-h">よく選ばれている定食</h2>
          <div className={s.picks}>
            {picks.map((p) => {
              const m = all.find((x) => x.name === p.name)!;
              return (
                <article className={s.pick} key={p.name}>
                  <Dish kind={p.kind} label={`${p.name}のイラスト`} />
                  <div className={s.pickBody}>
                    <h3>{m.name}</h3>
                    <p>{m.desc}</p>
                    <p className={s.price}>{yen(m.price)}(税込)</p>
                  </div>
                </article>
              );
            })}
          </div>
          <p style={{ marginTop: 24 }}><a href={`${r}/menu/`}>メニューをすべて見る →</a></p>
        </div>
      </section>

      <section className={s.sec} aria-labelledby="hours-h">
        <div className={s.wrap}>
          <span className={s.eyebrow}>営業のご案内</span>
          <h2 id="hours-h">営業時間・定休日</h2>
          <table className={s.hours}>
            <tbody>
              <tr><th scope="row">お昼</th><td>11:00〜14:30(ラストオーダー 14:00)</td></tr>
              <tr><th scope="row">夜</th><td>17:30〜21:00(ラストオーダー 20:30)</td></tr>
              <tr><th scope="row">定休日</th><td>{shop.closed}(祝日の場合は営業)</td></tr>
              <tr><th scope="row">席</th><td>カウンター6席・テーブル16席(お子さま用のいすあり)</td></tr>
            </tbody>
          </table>
          <div className={s.cta}>
            <a className={s.btn} href={`${r}/access/`}>アクセスを見る</a>
          </div>
        </div>
      </section>
    </>
  );
}
