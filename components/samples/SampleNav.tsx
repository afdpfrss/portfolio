"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// 見本サイトのページ切り替え。今いるページに aria-current を付ける。
export default function SampleNav({ items, className, label }: { items: { href: string; label: string }[]; className?: string; label: string }) {
  const path = (usePathname() ?? "").replace(/\/$/, "");
  return (
    <nav className={className} aria-label={label}>
      <ul>
        {items.map((i) => {
          const current = path === i.href.replace(/\/$/, "");
          return (
            <li key={i.href}>
              <Link href={i.href} aria-current={current ? "page" : undefined} prefetch={false}>{i.label}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
