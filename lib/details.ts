import rawDetails from "@/data/details.json";
import rawShots from "@/data/shots.json";

// 作品の紹介ページの文章(data/details.json。各作品の README から取った内容だけを書く)と、
// スクリーンショット(data/shots.json。scripts/sync-works.mjs が書き出す)。
export type Shot = { src: string; w: number; h: number; small: { src: string; w: number; h: number } | null; alt: string; phone?: boolean };
// 架空データで実際に動かして測った値(手作業の時間の推定は書かない)。
// beforeShort はトップのカード用の短い説明(工程の数ではなく中身を書く)。
export type Measure = { before: string[]; beforeShort?: string; after: string; figures: { v: string; l: string }[]; method: string };
export type Detail = {
  lead: string;
  problems: string[];
  features: string[];
  tech: { name: string; why: string }[];
  quality: string[];
  notes: string[];
  measure?: Measure;
  og: string | null;
  shots: Shot[];
};

type RawDetail = Omit<Detail, "og" | "shots">;
const details = rawDetails as unknown as Record<string, RawDetail>;
const shots = rawShots as unknown as Record<string, { og: string | null; shots: Shot[] }>;

export function getDetail(repo: string): Detail {
  const d = details[repo];
  if (!d) throw new Error(`data/details.json に ${repo} がありません`);
  const s = shots[repo] ?? { og: null, shots: [] };
  return { ...d, og: s.og, shots: s.shots };
}

// デモの無い作品から、近い内容の動くデモへつなぐ(作品 → デモのある作品)。デモの URL は data/works.json のものを使う。
export const relatedDemo: Record<string, string> = { "ai-inquiry-agent": "rag-chatbot" };
