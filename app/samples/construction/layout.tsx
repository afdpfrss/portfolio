import type { Metadata } from "next";
import s from "./c.module.css";
import SampleNotice, { NOTICE } from "@/components/samples/SampleNotice";
import SampleNav from "@/components/samples/SampleNav";
import { co } from "./co";

export const metadata: Metadata = {
  title: { default: `${co.name}(制作の見本)`, template: `%s | ${co.name}(制作の見本)` },
  description: `地域の建設会社・工務店のコーポレートサイトの制作見本です。${NOTICE}`,
  robots: { index: false, follow: true },
};

const items = [
  { href: "/samples/construction/", label: "トップ" },
  { href: "/samples/construction/company/", label: "会社概要" },
  { href: "/samples/construction/services/", label: "事業内容" },
  { href: "/samples/construction/works/", label: "施工事例" },
  { href: "/samples/construction/recruit/", label: "採用情報" },
  { href: "/samples/construction/contact/", label: "お問い合わせ" },
];

export default function ConstructionLayout({ children }: { children: React.ReactNode }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <div className={s.root}>
      <SampleNotice className={s.notice} linkClassName={s.noticeLink} />
      <header className={s.head}>
        <div className={s.headIn}>
          <a className={s.brand} href={`${base}/samples/construction/`}>
            <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden><rect width="36" height="36" rx="6" fill="#13315c" /><path d="M7 26 L18 9 L29 26z" fill="#e5731b" /></svg>
            <span><b>{co.name}</b><small>〇〇市の建設会社(架空の会社)</small></span>
          </a>
          <SampleNav items={items} className={s.nav} label="会社のページ" />
          <p className={s.headTel}>お電話でのご相談<b>{co.tel}</b><span>架空の番号です</span></p>
        </div>
      </header>
      <main>{children}</main>
      <footer className={s.foot}>
        <div className={s.wrap}>
          <div className={s.footGrid}>
            <div>
              <p><b>{co.name}</b>(架空の会社)</p>
              <p>{co.address}<br />TEL {co.tel} / FAX {co.fax}(どちらも架空の番号です)</p>
            </div>
            <div><p>受付時間 {co.hours}</p></div>
          </div>
          <p className={s.footNotice}>{NOTICE} 制作: Suno12(イラストは制作者が図形で描いたもので、写真は使っていません)</p>
        </div>
      </footer>
    </div>
  );
}
