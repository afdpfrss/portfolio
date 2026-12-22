import fs from "node:fs";
import path from "node:path";
import raw from "@/data/works.json";

import type { Category } from "@/lib/categories";

export type Work = {
  repo: string;
  title: string;
  summary: string;
  tech: string[];
  demo: string | null;
  github: string;
  image: string | null;
  personal: boolean; // 「既存の個人開発」
  cats: Category[];
  build: { tests?: number; agentMinutes?: number } | null;
  hue: number; // 画像が無い作品のサムネイル色
};

const catMap: Record<string, Category[]> = {
  "python-office-automation": ["自動化"],
  "claude-code-starter": ["AI"],
  "price-simulator": ["Web"],
  "corporate-site-template": ["Web"],
  "idea-mcp": ["AI", "クラウド"],
  "file-agent-mcp": ["AI"],
  "document-agent-mcp": ["AI"],
  "document-agent": ["AI"],
  "NAS-Video-Management": ["Web"],
  "flutter-weather-app": ["Web"],
  "sample-todo-webapp": ["Web"],
  "remote-mcp-server": ["AI", "クラウド"],
  "ai-short-video": ["AI", "自動化"],
  "rag-chatbot": ["AI", "Web"],
  "ai-minutes": ["AI", "自動化"],
  "ai-inquiry-agent": ["AI", "自動化"],
  "obsidian-ai-assistant": ["AI"],
  "ai-image-studio": ["AI", "クラウド"],
  "booking-saas": ["Web", "クラウド"],
  "scraping-dashboard": ["自動化", "Web"],
  "ai-chrome-extension": ["AI", "自動化"],
};
const hues: Record<Category, number> = { AI: 262, Web: 212, 自動化: 160, クラウド: 28 };

type Raw = { repo: string; title: string; summary: string; tech: string[]; demo: string | null; kind?: string; build?: { tests?: number; agentMinutes?: number } };

export function getWorks(): Work[] {
  return (raw as Raw[]).map((w) => {
    const hasImage = fs.existsSync(path.join(process.cwd(), "public", "works", `${w.repo}.webp`));
    const cats = catMap[w.repo] ?? ["Web"];
    return {
      repo: w.repo,
      title: w.title,
      summary: w.summary,
      tech: w.tech,
      demo: w.demo,
      github: `https://github.com/afdpfrss/${w.repo}`,
      image: hasImage ? `works/${w.repo}.webp` : null,
      personal: w.kind === "既存の個人開発",
      cats,
      build: w.build ?? null,
      hue: hues[cats[0]],
    };
  });
}
