"use client";
import { useEffect } from "react";

// スクロールに合わせたフェードイン・視差(軽量)。prefers-reduced-motion のときは何もしない。
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reduce) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((e) => io.observe(e));

    const par = document.querySelectorAll<HTMLElement>("[data-parallax]");
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      par.forEach((p) => {
        const r = p.parentElement!.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const k = Number(p.dataset.parallax) || 0.2;
        p.style.transform = `translate3d(0,${(y * k).toFixed(1)}px,0)`;
      });
      const hero = document.querySelector<HTMLElement>(".hero-in");
      if (hero) {
        const t = Math.min(1, y / (window.innerHeight * 0.8));
        hero.style.opacity = String(1 - t);
        hero.style.transform = `translate3d(0,${(y * 0.25).toFixed(1)}px,0) scale(${(1 - t * 0.06).toFixed(3)})`;
      }
      document.querySelector(".nav")?.classList.toggle("solid", y > 40);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  return null;
}
