// 作品データの同期。../works.json(あれば)を data/works.json にコピーし、
// 各作品フォルダ ../<repo>/docs/images/ の最初の画像を public/works/<repo>.png にコピーする。
// ../works.json が無い環境(GitHub Actions)では data/works.json をそのまま使う。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const parent = path.resolve(root, "..");
const src = path.join(parent, "works.json");
const dst = path.join(root, "data", "works.json");

if (fs.existsSync(src)) {
  fs.copyFileSync(src, dst);
  console.log("works.json を同期しました");
}
const works = JSON.parse(fs.readFileSync(dst, "utf8"));
fs.mkdirSync(path.join(root, "public", "works"), { recursive: true });
for (const w of works) {
  const dir = path.join(parent, w.repo, "docs", "images");
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
  const pick = files.find((f) => /^(hero|main|cover)/i.test(f)) ?? files[0];
  if (!pick) continue;
  fs.copyFileSync(path.join(dir, pick), path.join(root, "public", "works", `${w.repo}.png`));
  console.log(`画像を同期: ${w.repo}/${pick}`);
}
