import type { Shot } from "@/lib/details";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// スクリーンショットを、ブラウザ枠(PC の画面)またはスマホ枠に入れて見せる。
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
  if (shot.phone) {
    return (
      <div className={`phone ${className}`}>
        <ShotImg shot={shot} sizes={sizes} priority={priority} />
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
