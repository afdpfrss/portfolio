import type { Metadata } from "next";
import s from "../s.module.css";
import { studio } from "../studio";
import DemoForm from "@/components/samples/DemoForm";

export const metadata: Metadata = { title: "ご予約" };

export default function ReservePage() {
  return (
    <>
      <div className={s.pageHead}><span className={s.eyebrow}>ご予約</span><h1>ご予約の案内</h1></div>
      <section className={s.sec}>
        <div className={s.wrap}>
          <h2>ご予約から当日まで</h2>
          <ol className={s.steps}>
            <li><h3>フォームで申し込み</h3><p>ご希望の日時を第2希望まで入れてください。</p></li>
            <li><h3>確認のご連絡</h3><p>1日以内に、ご予約の確定をお知らせします。</p></li>
            <li><h3>当日</h3><p>レッスンの10分前にお越しください。</p></li>
          </ol>
          <p className={s.lead}>お電話({studio.tel}・架空の番号)でも承ります。キャンセルは前日までにご連絡ください。</p>
        </div>
        <div className={s.narrow}>
          <DemoForm
            s={s}
            submitLabel="予約を申し込む(見本)"
            fields={[
              { name: "menu", label: "メニュー", type: "select", required: true, options: ["体験レッスン", "グループレッスン", "パーソナル", "ストレッチとボディケア"] },
              { name: "date1", label: "第1希望の日", type: "date", required: true },
              { name: "time1", label: "第1希望の時間", type: "select", required: true, options: ["10:00", "12:00", "15:00", "18:00", "19:30"] },
              { name: "date2", label: "第2希望の日", type: "date" },
              { name: "name", label: "お名前", required: true, placeholder: "例: 見本 花子" },
              { name: "email", label: "メールアドレス", type: "email", required: true, placeholder: "例: sample@example.com" },
              { name: "message", label: "気になること(からだの状態など)", type: "textarea" },
            ]}
          />
        </div>
      </section>
    </>
  );
}
