import type { Metadata } from "next";
import s from "../s.module.css";
import { StaffShape } from "../Art";

export const metadata: Metadata = { title: "スタッフ" };

const roles = [
  { role: "インストラクター", n: 0 as const },
  { role: "インストラクター", n: 1 as const },
  { role: "受付・ボディケア", n: 2 as const },
];

export default function StaffPage() {
  return (
    <>
      <div className={s.pageHead}><span className={s.eyebrow}>スタッフ</span><h1>スタッフ紹介</h1></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <p className={s.lead} style={{ marginBottom: 40 }}>見本のため、実在・架空のどちらの人物も載せず、写真の場所を図形にしています。実際の制作では、スタッフの写真・お名前・資格・ひとことを入れます。</p>
          <h2>スタッフの紹介</h2>
          <div className={s.staff}>
            {roles.map((x, i) => (
              <div className={s.staffCard} key={i}>
                <StaffShape n={x.n} />
                <h3>{x.role}</h3>
                <p className={s.small}>(お名前を入れる場所)</p>
                <dl>
                  <dt>資格</dt><dd>〇〇〇〇(資格名を入れる場所)</dd>
                  <dt>担当のレッスン</dt><dd>〇〇〇〇</dd>
                  <dt>ひとこと</dt><dd>スタッフのひとことを入れる場所です。</dd>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
