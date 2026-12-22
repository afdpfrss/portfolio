import type { Shot } from "@/lib/details";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// スクリーンショット(すべて 16:10)を、ブラウザ枠に入れて見せる。
export function ShotImg({ shot, sizes, priority = false }: { shot: Shot; sizes: string; priority?: boolean }) {
  const srcSet = shot.small ? `${base}/${shot.small.src} ${shot.small.w}w, ${base}/${shot.src} ${shot.w}w` : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}/${shot.src}`}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={shot.w}
      height={shot.h}
      alt={shot.alt}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export default function Frame({ shot, label, sizes, priority = false, className = "" }: { shot: Shot; label?: string; sizes: string; priority?: boolean; className?: string }) {
  // スマホの画面は、書き出し時に PC 画面と並べた 16:10 の構図にしてあるので、ブラウザ枠には入れない
  if (shot.phone) {
    return (
      <div className={`bf plain ${className}`}>
        <div className="bf-body"><ShotImg shot={shot} sizes={sizes} priority={priority} /></div>
      </div>
    );
  }
  return (
    <div className={`bf ${className}`}>
      <div className="bf-bar" aria-hidden>
        <i /><i /><i />
        {label && <span>{label}</span>}
      </div>
      <div className="bf-body">
        <ShotImg shot={shot} sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}
