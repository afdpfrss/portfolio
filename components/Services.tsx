"use client";
import { useEffect, useRef, useState } from "react";

export type Service = { pain: string; title: string; text: string; tags: string[]; img: string; w: number; h: number; alt: string; links: { repo: string; label: string }[] };

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// スクロールに合わせて右の写真が切り替わる(デスクトップ)。スマホでは写真つきのカードを縦に並べる。
export default function Services({ items }: { items: Service[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <div className="svc">
      <div className="svc-steps">
        {items.map((s, i) => (
          <article key={s.title} data-i={i} ref={(el) => { refs.current[i] = el; }} className={`svc-step${active === i ? " on" : ""}`}>
            <p className="svc-no">0{i + 1}</p>
            <h3>{s.pain}</h3>
            <p className="svc-sol">→ {s.title}</p>
            <p className="svc-text">{s.text}</p>
            <ul className="tags dark">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="svc-links"><span>関連する作品</span>{s.links.map((l) => <a key={l.repo} href={`${base}/works/${l.repo}/`}>{l.label}</a>)}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="svc-inline" src={`${base}/photos/${s.img}.webp`} width={s.w} height={s.h} alt={s.alt} loading="lazy" decoding="async" />
          </article>
        ))}
      </div>
      <div className="svc-stage" aria-hidden>
        <div className="svc-frame">
          {items.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.img} className={active === i ? "on" : ""} src={`${base}/photos/${s.img}.webp`} width={s.w} height={s.h} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
      </div>
    </div>
  );
}
