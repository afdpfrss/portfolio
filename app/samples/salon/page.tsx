import s from "./s.module.css";
import { yen } from "./studio";
import { HeroShapes, Motif } from "./Art";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const r = `${base}/samples/salon`;

export default function SalonTop() {
  return (
    <>
      <section className={s.hero}>
        <div className={`${s.wrap} ${s.heroIn}`}>
          <div>
            <h1><span>からだの声に、</span><span>ゆっくり耳をすます</span><span>時間を。</span></h1>
            <p>女性のための少人数のピラティススタジオです。運動がはじめての方も、肩こりや姿勢が気になる方も、ご自分のペースで続けられます。</p>
            <div className={s.cta}>
              <a className={s.btn} href={`${r}/reserve/`}>体験レッスンを予約</a>
              <a className={`${s.btn} ${s.btnLine}`} href={`${r}/menu/`}>メニュー・料金</a>
            </div>
          </div>
          <HeroShapes className={s.heroArt} />
        </div>
      </section>

      <section className={s.sec} aria-labelledby="concept-h">
        <div className={s.wrap}>
          <span className={s.eyebrow}>コンセプト</span>
          <h2 id="concept-h">みほんが大切にしていること</h2>
          <ul className={s.concept}>
            <li><Motif kind="wave" /><h3>1クラス 最大4名</h3><p>一人ひとりの姿勢を見ながら、無理のない動きをお伝えします。</p></li>
            <li><Motif kind="leaf" /><h3>はじめてでも安心</h3><p>運動の経験は問いません。体験レッスンで、からだの状態を一緒に確かめます。</p></li>
            <li><Motif kind="moon" /><h3>仕事帰りにも</h3><p>平日は21時まで。お着替えのスペースとロッカーがあります。</p></li>
          </ul>
        </div>
      </section>

      <section className={`${s.sec} ${s.secTint}`} aria-labelledby="trial-h">
        <div className={s.narrow}>
          <span className={s.eyebrow}>はじめての方へ</span>
          <h2 id="trial-h">体験レッスン</h2>
          <p className={s.lead}>60分のレッスンと、カウンセリング・姿勢のチェックがセットです。</p>
          <p className={`${s.center} ${s.planPrice}`}>{yen(2000)}<small>税込・お一人さま1回(見本の価格)</small></p>
          <div className={`${s.cta} ${s.ctaCenter}`}><a className={s.btn} href={`${r}/reserve/`}>予約の方法を見る</a></div>
        </div>
      </section>
    </>
  );
}
