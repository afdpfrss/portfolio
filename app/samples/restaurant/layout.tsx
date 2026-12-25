import type { Metadata } from "next";
import s from "./r.module.css";
import SampleNotice, { NOTICE } from "@/components/samples/SampleNotice";
import SampleNav from "@/components/samples/SampleNav";
import { shop } from "./shop";

export const metadata: Metadata = {
  title: { default: `${shop.name}(制作の見本)`, template: `%s | ${shop.name}(制作の見本)` },
  description: `飲食店のホームページの制作見本です。${NOTICE}`,
  robots: { index: false, follow: true },
};

const items = [
  { href: "/samples/restaurant/", label: "トップ" },
  { href: "/samples/restaurant/menu/", label: "メニュー" },
  { href: "/samples/restaurant/access/", label: "アクセス" },
  { href: "/samples/restaurant/contact/", label: "ご予約・お問い合わせ" },
];

export default function RestaurantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.root}>
      <SampleNotice className={s.notice} linkClassName={s.noticeLink} />
      <header className={s.head}>
        <div className={s.headIn}>
          <a className={s.brand} href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/samples/restaurant/`}>
            <b>{shop.name}</b>
            <small>{shop.kind}(架空の店舗)</small>
          </a>
          <SampleNav items={items} className={s.nav} label="お店のページ" />
        </div>
      </header>
      <main>{children}</main>
      <footer className={s.foot}>
        <div className={s.wrap}>
          <div className={s.footGrid}>
            <div>
              <p><b>{shop.name}</b>(架空の店舗)</p>
              <p>{shop.address}<br />TEL {shop.tel}(架空の番号です)</p>
            </div>
            <div>
              <p>営業時間 {shop.hoursShort}<br />定休日 {shop.closed}</p>
            </div>
          </div>
          <p className={s.footNotice}>{NOTICE} 制作: Suno12(イラストは制作者が図形で描いたもので、写真は使っていません)</p>
        </div>
      </footer>
    </div>
  );
}
