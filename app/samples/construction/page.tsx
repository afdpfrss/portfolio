import s from "./c.module.css";
import { cases } from "./co";
import { HeroTown, Icon, CaseArt } from "./Art";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const c = `${base}/samples/construction`;

export default function ConstructionTop() {
  return (
    <>
      <section className={s.hero}>
        <div className={`${s.wrap} ${s.heroIn}`}>
          <div>
            <h1><span>地域の暮らしを、</span><span>確かな施工で支える。</span></h1>
            <p>〇〇市を中心に、住宅の新築・リフォームから外構、道路や橋の公共工事まで。現場の近くにいる会社だから、工事のあとも気軽にご相談いただけます。</p>
            <ul className={s.figures}>
              <li><b>〇〇市とその周辺</b>対応エリア</li>
              <li><b>見積り無料</b>現地調査から</li>
              <li><b>工事後の点検</b>1年・5年・10年</li>
            </ul>
            <div className={s.cta}>
              <a className={s.btn} href={`${c}/contact/`}>無料で相談・見積り</a>
              <a className={`${s.btn} ${s.btnLine}`} href={`${c}/works/`}>施工事例を見る</a>
            </div>
          </div>
          <HeroTown className={s.heroArt} />
        </div>
      </section>

      <section className={s.sec} aria-labelledby="svc-h">
        <div className={s.wrap}>
          <span className={s.eyebrow}>事業内容</span>
          <h2 id="svc-h">私たちのしごと</h2>
          <ul className={s.cards}>
            <li className={s.card}><Icon name="home" /><h3>住宅の新築</h3><p>木造の注文住宅を、設計から引き渡しまで一貫して担当します。</p><a className={s.cardLink} href={`${c}/services/#new`}>くわしく →</a></li>
            <li className={s.card}><Icon name="tool" /><h3>リフォーム・修繕</h3><p>水まわり、外壁・屋根、間取りの変更まで。小さな修理もお受けします。</p><a className={s.cardLink} href={`${c}/services/#reform`}>くわしく →</a></li>
            <li className={s.card}><Icon name="road" /><h3>外構・公共工事</h3><p>駐車場やフェンスの工事、道路・橋の補修など、まちの工事も行います。</p><a className={s.cardLink} href={`${c}/services/#public`}>くわしく →</a></li>
          </ul>
        </div>
      </section>

      <section className={`${s.sec} ${s.secWhite}`} aria-labelledby="why-h">
        <div className={s.wrap}>
          <span className={s.eyebrow}>選ばれる理由</span>
          <h2 id="why-h">3つのお約束</h2>
          <ul className={s.cards}>
            <li className={s.card}><span className={s.num}>01</span><h3>見積りの内訳をすべて見せます</h3><p>「一式」でまとめず、材料と手間を分けてご説明します。</p></li>
            <li className={s.card}><span className={s.num}>02</span><h3>担当者が最後まで同じ</h3><p>最初のご相談から引き渡し、点検まで、同じ担当者が伺います。</p></li>
            <li className={s.card}><span className={s.num}>03</span><h3>工事のあとも点検します</h3><p>引き渡しから1年・5年・10年に、無料で点検に伺います。</p></li>
          </ul>
        </div>
      </section>

      <section className={s.sec} aria-labelledby="works-h">
        <div className={s.wrap}>
          <span className={s.eyebrow}>施工事例</span>
          <h2 id="works-h">最近の施工事例</h2>
          <p className={s.small}>見本のための架空の事例です。</p>
          <div className={s.works}>
            {cases.slice(0, 3).map((w) => (
              <article className={s.work} key={w.title}>
                <CaseArt shape={w.shape} label={`${w.title}のイラスト`} />
                <div className={s.workBody}>
                  <p><span className={s.chip}>{w.kind}</span><span className={s.chip}>{w.area}</span></p>
                  <h3>{w.title}</h3>
                  <p className={s.meta}>{w.period}</p>
                </div>
              </article>
            ))}
          </div>
          <div className={s.cta}><a className={`${s.btn} ${s.btnNavy}`} href={`${c}/works/`}>施工事例をすべて見る</a></div>
        </div>
      </section>

      <section className={s.band} aria-labelledby="rec-h">
        <div className={`${s.wrap} ${s.bandIn}`}>
          <div>
            <h2 id="rec-h"><span className={s.nobr}>一緒に働く仲間を</span><span className={s.nobr}>募集しています</span></h2>
            <p>施工管理・大工・現場スタッフ。未経験の方も、資格の取得を会社が支えます。</p>
          </div>
          <a className={s.btn} href={`${c}/recruit/`}>採用情報を見る</a>
        </div>
      </section>
    </>
  );
}
