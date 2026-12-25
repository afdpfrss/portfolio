import type { Metadata } from "next";
import s from "../c.module.css";
import { co } from "../co";
import DemoForm from "@/components/samples/DemoForm";

export const metadata: Metadata = { title: "お問い合わせ" };

export default function ContactPage() {
  return (
    <>
      <div className={s.pageHead}><div className={s.wrap}><span className={s.eyebrow}>ご相談</span><h1>お問い合わせ</h1></div></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <p className={s.lead}>お見積り・現地調査は無料です。お電話({co.tel}・架空の番号、{co.hours})か、下のフォームでご連絡ください。</p>
          <DemoForm
            s={s}
            fields={[
              { name: "kind", label: "お問い合わせの種類", type: "select", required: true, options: ["新築のご相談", "リフォーム・修繕のご相談", "外構工事のご相談", "採用について", "その他"] },
              { name: "name", label: "お名前", required: true, placeholder: "例: 見本 一郎" },
              { name: "tel", label: "電話番号", type: "tel", required: true, placeholder: "例: 000-0000-0000" },
              { name: "email", label: "メールアドレス", type: "email", placeholder: "例: sample@example.com" },
              { name: "addr", label: "工事の場所(市町村まで)", placeholder: "例: 〇〇市" },
              { name: "message", label: "ご相談の内容", type: "textarea", required: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
