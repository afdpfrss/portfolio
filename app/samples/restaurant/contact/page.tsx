import type { Metadata } from "next";
import s from "../r.module.css";
import { shop } from "../shop";
import DemoCall from "@/components/samples/DemoCall";
import DemoForm from "@/components/samples/DemoForm";

export const metadata: Metadata = { title: "ご予約・お問い合わせ" };

export default function ContactPage() {
  return (
    <>
      <div className={s.pageHead}><div className={s.wrap}><span className={s.eyebrow}>ご予約</span><h1>ご予約・お問い合わせ</h1></div></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <p className={s.lead}>ご予約は、お電話({shop.tel}・架空の番号)か、下のフォームで承ります。当日のご予約はお電話でお願いします。</p>
          <p className={s.callRow}><DemoCall tel={shop.tel} className={s.call} noteClassName={s.callNote} /></p>
          <DemoForm
            s={s}
            submitLabel="予約を申し込む(見本)"
            fields={[
              { name: "name", label: "お名前", required: true, placeholder: "例: 見本 花子" },
              { name: "tel", label: "電話番号", type: "tel", required: true, placeholder: "例: 000-0000-0000" },
              { name: "email", label: "メールアドレス", type: "email", placeholder: "例: sample@example.com" },
              { name: "date", label: "ご希望の日", type: "date", required: true },
              { name: "time", label: "ご希望の時間", type: "select", required: true, options: ["11:00", "12:00", "13:00", "17:30", "18:30", "19:30"] },
              { name: "people", label: "人数", type: "select", required: true, options: ["1名", "2名", "3名", "4名", "5〜8名", "9名以上(貸し切りのご相談)"] },
              { name: "message", label: "ご要望(アレルギーなど)", type: "textarea" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
