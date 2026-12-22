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
  // 紹介ページの文章(data/details.json)がまだ無い作品は、準備中として載せない
  const ready = JSON.parse(fs.readFileSync(path.join(root, "data", "details.json"), "utf8"));
  const all = JSON.parse(fs.readFileSync(src, "utf8"));
  const pending = all.filter((w) => !ready[w.repo]).map((w) => w.repo);
  fs.writeFileSync(dst, JSON.stringify(all.filter((w) => ready[w.repo]), null, 2) + "\n");
  console.log("works.json を同期しました" + (pending.length ? `(紹介ページの文章が無いため載せない: ${pending.join(", ")})` : ""));
}
const works = JSON.parse(fs.readFileSync(dst, "utf8"));
const out = path.join(root, "public", "works");
fs.mkdirSync(out, { recursive: true });

let sharp = null;
const W = 1000, H = 625;
const prefer = { "booking-saas": "customer-home-pc.png", "python-office-automation": "terminal.png", "document-agent": "search.png", "file-agent-mcp": "search.png", "NAS-Video-Management": "library.png", "flutter-weather-app": "desktop.png" };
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

// 紹介ページ(app/works/[repo])用のスクリーンショット。
// data/details.json の shots を、../<repo>/docs/images/ か assets/works/<repo>/ から探し、
// public/works/<repo>/<n>.webp(長辺 1400px)と <n>-700.webp、OGP 用の og.jpg(1200x630)に書き出す。
// 書き出した結果は data/shots.json に記録する。元の画像が無い環境(GitHub Actions)では、前回の記録をそのまま使う。
const details = JSON.parse(fs.readFileSync(path.join(root, "data", "details.json"), "utf8"));
const manifestPath = path.join(root, "data", "shots.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
let changed = false;
for (const [repo, d] of Object.entries(details)) {
  const shots = d.shots ?? [];
  const dirs = [path.join(parent, repo, "docs", "images"), path.join(root, "assets", "works", repo)];
  const found = shots.map((s) => ({ ...s, src: dirs.map((x) => path.join(x, s.file)).find((f) => fs.existsSync(f)) }));
  const missing = found.filter((f) => !f.src);
  if (shots.length && missing.length === shots.length) continue; // 元の画像が無い環境
  if (missing.length) throw new Error(`${repo}: 画像が見つかりません: ${missing.map((m) => m.file).join(", ")}`);
  const dir = path.join(out, repo);
  fs.rmSync(dir, { recursive: true, force: true });
  const list = [];
  let og = null;
  if (found.length) {
    fs.mkdirSync(dir, { recursive: true });
    sharp ??= (await import("sharp")).default;
  }
  for (const [i, s] of found.entries()) {
    const n = i + 1;
    // 縦に長い全画面のスクリーンショットは、上の部分だけを使う(ブラウザ枠・スマホ枠に入れて見せるため)。
    const meta = await sharp(s.src).metadata();
    const phone = /(mobile|[-_]sp\.|frame-)/i.test(s.file) || meta.width <= 500; // スマホ・縦型・細いパネル
    const maxH = Math.round(meta.width * (phone ? 2.1 : 0.8));
    const crop = () => {
      const img = sharp(s.src);
      return meta.height > maxH ? img.extract({ left: 0, top: 0, width: meta.width, height: maxH }) : img;
    };
    const box = phone ? [520, 1100] : [1400, 1120];
    const big = await crop().resize(box[0], box[1], { fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(dir, `${n}.webp`));
    let small = null;
    if (!phone && big.width > 700) {
      const r = await crop().resize(700, 700, { fit: "inside" }).webp({ quality: 76 }).toFile(path.join(dir, `${n}-700.webp`));
      small = { src: `works/${repo}/${n}-700.webp`, w: r.width, h: r.height };
    }
    list.push({ src: `works/${repo}/${n}.webp`, w: big.width, h: big.height, small, alt: s.alt, phone });
    if (i === 0) {
      await crop().resize(1200, 630, { fit: "cover", position: "top" }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(dir, "og.jpg"));
      og = `works/${repo}/og.jpg`;
    }
  }
  manifest[repo] = { og, shots: list };
  changed = true;
  console.log(`紹介ページの画像: ${repo} ${list.length} 枚`);
}
if (changed) fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
