import fs from "node:fs";
import path from "node:path";
import raw from "@/data/works.json";

export type Work = {
  repo: string;
  title: string;
  summary: string;
  tech: string[];
  demo: string | null;
  github: string;
  image: string | null;
  kind: "vba" | "python" | "web" | "ai";
};

function kindOf(tech: string[]): Work["kind"] {
  const t = tech.join(" ").toLowerCase();
  if (t.includes("vba") || t.includes("マクロ")) return "vba";
  if (t.includes("python")) return "python";
  if (t.includes("claude") || t.includes("ai")) return "ai";
  return "web";
}

export function getWorks(): Work[] {
  return (raw as { repo: string; title: string; summary: string; tech: string[]; demo: string | null }[]).map((w) => {
    const hasImage = fs.existsSync(path.join(process.cwd(), "public", "works", `${w.repo}.png`));
    return {
      ...w,
      github: `https://github.com/afdpfrss/${w.repo}`,
      image: hasImage ? `works/${w.repo}.png` : null,
      kind: kindOf(w.tech),
    };
  });
}
