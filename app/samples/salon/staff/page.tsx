import type { Metadata } from "next";
import s from "../s.module.css";
import { StaffShape } from "../Art";

export const metadata: Metadata = { title: "スタッフ" };

// 見本の名前と例文(架空の人物。写真の場所は図形)
const roles = [
  { role: "インストラクター", name: "見本 花子", lesson: "グループ・パーソナル", word: "肩こりや姿勢のお悩みを、一緒に少しずつほどいていきましょう。", n: 0 as const },
  { role: "インストラクター", name: "見本 若葉", lesson: "グループ(はじめての方のクラス)", word: "運動が久しぶりの方も大丈夫です。呼吸から、ゆっくり始めます。", n: 1 as const },
  { role: "受付・ボディケア", name: "見本 桃子", lesson: "ストレッチとボディケア", word: "レッスンのあとの、からだのケアもお任せください。", n: 2 as const },
];

export default function StaffPage() {
  return (
    <>
      <div className={s.pageHead}><span className={s.eyebrow}>スタッフ</span><h1>スタッフ紹介</h1></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <p className={s.lead} style={{ marginBottom: 40 }}>人物は架空で、写真の場所は図形にしています。</p>
          <div className={s.staff}>
            {roles.map((x) => (
              <div className={s.staffCard} key={x.name}>
                <StaffShape n={x.n} />
                <h2 style={{ fontSize: "1.15rem", margin: "0 0 2px" }}>{x.name}</h2>
                <p className={s.small}>{x.role}(架空の人物)</p>
                <dl>
                  <dt>資格</dt><dd>〇〇〇〇(見本の表記)</dd>
                  <dt>担当のレッスン</dt><dd>{x.lesson}</dd>
                  <dt>ひとこと</dt><dd>{x.word}</dd>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
