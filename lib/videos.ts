import raw from "@/data/videos.json";

// 作品紹介動画(data/videos.json。scripts/sync-videos.mjs が ../videos/ から作る)。
export type Video = { title: string; webm: string; mp4: string; poster: string; w: number; h: number; duration: number; audio: boolean };
type Manifest = { bgm: { title: string; artist: string; source: string; license: string; license_url: string; credit: string }; showreel: Video | null; loop: Video | null; works: Record<string, Video> };

const m = raw as unknown as Manifest;

export const bgm = m.bgm;
export const showreel = m.showreel;
export const loopReel = m.loop;
export function getVideo(repo: string): Video | null {
  return m.works[repo] ?? null;
}
