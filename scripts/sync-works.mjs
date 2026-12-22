// 作品データの同期。../works.json(あれば)を data/works.json にコピーし、
// 各作品フォルダ ../<repo>/docs/images/ のスクリーンショットを 1 枚選び、
// public/works/<repo>.webp(16:10・幅 1000px)に変換する。
// ../works.json が無い環境(GitHub Actions)では data/works.json と public/works/ をそのまま使う。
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
const out = path.join(root, "public", "works");
fs.mkdirSync(out, { recursive: true });

let sharp = null;
const W = 1000, H = 625;
const prefer = { "booking-saas": "customer-home-pc.png", "python-office-automation": "terminal.png" };
const score = (f, repo) => {
  if (prefer[repo] === f) return -1;
  if (/^(hero|main|cover)/i.test(f)) return 0;
  if (/(pc|desktop|dashboard|live)/i.test(f) && !/(mobile|sp)/i.test(f)) return 1;
  if (/(mobile|sp\b|sp\.)/i.test(f)) return 9;
  return 5;
};
for (const w of works) {
  // 作品フォルダの docs/images/ を優先。無ければ assets/works/<repo>.png(各 GitHub リポジトリの README 画像)
  let dir = path.join(parent, w.repo, "docs", "images");
  let pick = null;
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
    pick = [...files].sort((a, b) => score(a, w.repo) - score(b, w.repo))[0] ?? null;
  }
  if (!pick) {
    dir = path.join(root, "assets", "works");
    if (fs.existsSync(path.join(dir, `${w.repo}.png`))) pick = `${w.repo}.png`;
  }
  if (!pick) continue;
  sharp ??= (await import("sharp")).default;
  const img = sharp(path.join(dir, pick));
  const meta = await img.metadata();
  const dest = path.join(out, `${w.repo}.webp`);
  if (meta.width / meta.height >= 1.35) {
    await img.resize(W, H, { fit: "cover", position: "top" }).webp({ quality: 78 }).toFile(dest);
  } else {
    // 縦長の画像は、暗い背景の中央に収める
    const inner = await img.resize({ height: H - 40, fit: "inside" }).png().toBuffer();
    await sharp({ create: { width: W, height: H, channels: 3, background: "#0d1526" } })
      .composite([{ input: inner, gravity: "centre" }]).webp({ quality: 78 }).toFile(dest);
  }
  console.log(`画像を同期: ${w.repo}/${pick}`);
}
