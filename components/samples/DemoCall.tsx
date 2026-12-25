"use client";

import { useState } from "react";

// 「電話する」の形のボタン。見本のため、押しても電話はかけない(tel: のリンクにしない)。
export default function DemoCall({ tel, className, noteClassName, label = "電話する" }: { tel: string; className?: string; noteClassName?: string; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-describedby="democall-note">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
        {label} {tel}
      </button>
      <span id="democall-note" className={noteClassName} aria-live="polite">
        {open ? "見本のため、電話はかかりません(架空の番号です)。実際の制作では、押すとお店に電話がかかります。" : ""}
      </span>
    </>
  );
}
