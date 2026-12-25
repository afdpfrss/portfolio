import type { Metadata } from "next";
import s from "./s.module.css";
import SampleNotice, { NOTICE } from "@/components/samples/SampleNotice";
import SampleNav from "@/components/samples/SampleNav";
import { studio } from "./studio";

export const metadata: Metadata = {
  title: { default: `${studio.full}(制作の見本)`, template: `%s | ${studio.full}(制作の見本)` },
  description: `サロン・ピラティススタジオのホームページの制作見本です。${NOTICE}`,
  robots: { index: false, follow: true },
};

const items = [
  { href: "/samples/salon/", label: "トップ" },
  { href: "/samples/salon/menu/", label: "メニュー・料金" },
  { href: "/samples/salon/staff/", label: "スタッフ" },
  { href: "/samples/salon/access/", label: "アクセス" },
  { href: "/samples/salon/reserve/", label: "ご予約" },
];

export default function SalonLayout({ children }: { children: React.ReactNode }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <div className={s.root}>
      <SampleNotice className={s.notice} linkClassName={s.noticeLink} />
      <header className={s.head}>
        <div className={s.headIn}>
          <a className={s.brand} href={`${base}/samples/salon/`}>
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden><circle cx="17" cy="17" r="16" fill="#f3dfe3" /><path d="M8 19 q4.5 -6 9 0 t9 0" fill="none" stroke="#8f4a5e" strokeWidth="2" strokeLinecap="round" /></svg>
            <span><b>{studio.name}</b><small>ピラティススタジオ(架空の店舗)</small></span>
          </a>
          <SampleNav items={items} className={s.nav} label="スタジオのページ" />
        </div>
      </header>
      <main>{children}</main>
      <footer className={s.foot}>
        <div className={s.wrap}>
          <p>{studio.full}(架空の店舗)</p>
          <p>{studio.address}<br />TEL {studio.tel}(架空の番号です) / {studio.hours} / 定休日 {studio.closed}</p>
          <p className={s.footNotice}>{NOTICE} 制作: Suno12(イラストは制作者が図形で描いたもので、写真・人物の画像は使っていません)</p>
        </div>
      </footer>
    </div>
  );
}
