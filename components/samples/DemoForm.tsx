"use client";

import { useState } from "react";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  autoComplete?: string;
};

// 見た目だけのお問い合わせフォーム。送信しても、どこにもデータを送らない。
export default function DemoForm({ fields, s, submitLabel = "送信する(見本)" }: { fields: Field[]; s: Record<string, string>; submitLabel?: string }) {
  const [tried, setTried] = useState(false);
  return (
    <form
      className={s.form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
      }}
    >
      <p className={s.formNote}>このフォームは見た目だけの見本です。入力しても送信されず、内容はどこにも保存されません。</p>
      {fields.map((f) => {
        const id = `f-${f.name}`;
        return (
          <div className={s.field} key={f.name}>
            <label htmlFor={id}>
              {f.label}
              {f.required && <span className={s.req}>必須</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} rows={5} placeholder={f.placeholder} />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} defaultValue="">
                <option value="" disabled>選んでください</option>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input id={id} name={f.name} type={f.type ?? "text"} placeholder={f.placeholder} autoComplete={f.autoComplete ?? "off"} />
            )}
          </div>
        );
      })}
      <button type="submit" className={s.submit}>{submitLabel}</button>
      <p className={s.formResult} aria-live="polite">
        {tried ? "見本のため、送信はされませんでした。実際の制作では、送信の確認画面と、お店・会社へのメール通知を付けます。" : ""}
      </p>
    </form>
  );
}
