import type { Metadata } from "next";
import s from "../r.module.css";
import { menu, yen } from "../shop";

export const metadata: Metadata = { title: "メニュー" };

export default function MenuPage() {
  return (
    <>
      <div className={s.pageHead}><div className={s.wrap}><span className={s.eyebrow}>お品書き</span><h1>メニュー</h1></div></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <p className={s.lead}>価格はすべて税込です(見本のための架空の価格です)。食材によって内容が変わる日があります。アレルギーのある方は、ご注文の前にお知らせください。</p>
          {menu.map((c) => (
            <div className={s.menuCat} key={c.cat}>
              <h2>{c.cat}</h2>
              {c.note && <p className={s.small}>{c.note}</p>}
              <ul className={s.menuList}>
                {c.items.map((m) => (
                  <li key={m.name}>
                    <span className={s.mName}>
                      {m.name}
                      {m.tag && <span className={s.tag}>{m.tag}</span>}
                      {m.desc && <span className={s.mDesc}>{m.desc}</span>}
                    </span>
                    <span className={s.mPrice}>{yen(m.price)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
