import { bgm, type Video } from "@/lib/videos";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// クリックで再生する動画(自動再生しない)。枠は 16:9 で固定し、読み込みでレイアウトがずれないようにする。
export default function VideoPlayer({ video, label }: { video: Video; label: string }) {
  return (
    <figure className="vp">
      <div className="vp-box" style={{ aspectRatio: `${video.w} / ${video.h}` }}>
        <video controls preload="none" playsInline poster={`${base}${video.poster}`} width={video.w} height={video.h} aria-label={label}>
          <source src={`${base}${video.webm}`} type="video/webm" />
          <source src={`${base}${video.mp4}`} type="video/mp4" />
        </video>
      </div>
      {video.audio && <BgmCredit />}
    </figure>
  );
}

// BGM のクレジット(CREDITS.md の書式どおり)。
export function BgmCredit() {
  return (
    <figcaption className="vp-credit">
      <span>BGM: &quot;{bgm.title}&quot; {bgm.artist} (<a href={bgm.source} target="_blank" rel="noopener noreferrer">incompetech.com</a>)</span>
      <span>Licensed under Creative Commons: By Attribution 4.0</span>
      <span><a href={bgm.license_url} target="_blank" rel="noopener noreferrer">{bgm.license_url}</a></span>
    </figcaption>
  );
}
