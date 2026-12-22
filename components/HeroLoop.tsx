"use client";
import { useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/videos";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// ヒーローの背景に、作品を動かした画面のループ動画(音声なし)を重ねる。
// 表示の速さを落とさないよう、ページの読み込みが終わってから、画面の広い端末で、
// 動きを減らす設定・データ節約の設定がないときだけ読み込む。それ以外は写真のまま。
export default function HeroLoop({ video }: { video: Video }) {
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 900px)").matches) return;
    if (nav.connection?.saveData) return;
    const start = () => setTimeout(() => setOn(true), 1500);
    if (document.readyState === "complete") {
      const t = start();
      return () => clearTimeout(t);
    }
    let t: ReturnType<typeof setTimeout> | undefined;
    const onLoad = () => { t = start(); };
    window.addEventListener("load", onLoad, { once: true });
    return () => { window.removeEventListener("load", onLoad); if (t) clearTimeout(t); };
  }, []);

  if (!on) return null;
  return (
    <video
      ref={ref}
      className={ready ? "hero-loop on" : "hero-loop"}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setReady(true)}
    >
      <source src={`${base}${video.webm}`} type="video/webm" />
      <source src={`${base}${video.mp4}`} type="video/mp4" />
    </video>
  );
}
