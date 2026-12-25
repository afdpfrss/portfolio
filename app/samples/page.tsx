import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { NOTICE } from "@/components/samples/SampleNotice";
import { samples } from "./list";
import s from "./samples.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "ホームページ制作の見本(架空の店舗・会社) | Suno12",
  description: `業種別のホームページの制作見本3件(飲食店・建設会社・ピラティススタジオ)。${NOTICE}`,
  robots: { index: false, follow: true },
};

export default function SamplesIndex() {
  return (
    <>
      <SiteNav />
      <main className={s.root}>
        <div className={s.wrap}>
          <h1>ホームページ制作の見本</h1>
          <p className={s.lead}>業種ごとに雰囲気を変えて作った、ホームページの見本です。どれもスマホに対応し、写真の代わりに図形のイラストを使って軽く作っています。</p>
          <p className={s.notice}>{NOTICE} 店名・会社名・住所・電話番号・価格などはすべて架空です。</p>
          <ul className={s.grid}>
            {samples.map((x, i) => (
              <li className={s.card} key={x.slug}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={s.thumb} src={`${base}/samples/${x.slug}.webp`} width={1000} height={625} alt="" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" />
                <div className={s.body}>
                  <h2><a className={s.link} href={`${base}/samples/${x.slug}/`}>{x.title}</a></h2>
                  <p>{x.name}(架空)</p>
                  <p>雰囲気: {x.mood}</p>
                  <p>ページ: {x.pages.join("・")}</p>
                  <p className={s.more}>見本を開く →</p>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.small}>ご依頼では、お店・会社の写真や文章をいただいて、同じように作ります。ご相談は <a href={`${base}/#contact`}>ご依頼の窓口</a> から。</p>
        </div>
      </main>
    </>
  );
}
