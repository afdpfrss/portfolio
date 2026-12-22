// 作品データと画像の同期。
// 1. ../works.json(あれば)を data/works.json にコピーする。紹介ページの文章(data/details.json)が無い作品は載せない。
// 2. data/details.json の shots を ../<repo>/docs/images/ から読み、どの画像も 16:10 の横長にそろえて書き出す。
//    - PC の画面: 上を基準に 16:10 に切り出す
//    - スマホ・縦長の画面: 背景の上に、その作品の PC 画面と並べた横長の構図にする(PC 画面が無ければスマホだけを中央に)
//    出力: public/works/<repo>/<n>.webp(1400x875)と <n>-700.webp、OGP 用の og.jpg(1200x630)、
//          一覧カード用の public/works/<repo>.webp(1000x625。1枚目と同じ構図)。記録は data/shots.json。
// 元の画像が無い環境(GitHub Actions)では、コミット済みの data/ と public/works/ をそのまま使う。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const parent = path.resolve(root, "..");
const src = path.join(parent, "works.json");
const dst = path.join(root, "data", "works.json");
const details = JSON.parse(fs.readFileSync(path.join(root, "data", "details.json"), "utf8"));

if (fs.existsSync(src)) {
  const all = JSON.parse(fs.readFileSync(src, "utf8"));
  const pending = all.filter((w) => !details[w.repo]).map((w) => w.repo);
  fs.writeFileSync(dst, JSON.stringify(all.filter((w) => details[w.repo]), null, 2) + "\n");
  console.log("works.json を同期しました" + (pending.length ? `(紹介ページの文章が無いため載せない: ${pending.join(", ")})` : ""));
}
const works = JSON.parse(fs.readFileSync(dst, "utf8"));
const out = path.join(root, "public", "works");
fs.mkdirSync(out, { recursive: true });

const W = 1400, H = 875; // 16:10
const isPhone = (file, meta) => /(mobile|[-_]sp\.|frame-)/i.test(file) || meta.width <= 500;

let sharp = null;
const rounded = (w, h, r) => Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" ry="${r}"/></svg>`);
const bg = () => Buffer.from(`<svg width="${W}" height="${H}"><defs>
  <radialGradient id="a" cx="20%" cy="0%" r="90%"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#0a0f1e" stop-opacity="0"/></radialGradient>
  <radialGradient id="b" cx="100%" cy="100%" r="80%"><stop offset="0" stop-color="#0e7490" stop-opacity=".55"/><stop offset="1" stop-color="#0a0f1e" stop-opacity="0"/></radialGradient>
  </defs><rect width="100%" height="100%" fill="#0a0f1e"/><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#b)"/></svg>`);

// 角を丸めた PNG を作る
async function roundImg(buf, w, h, r) {
  return sharp(buf).resize(w, h, { fit: "cover", position: "top" }).composite([{ input: rounded(w, h, r), blend: "dest-in" }]).png().toBuffer();
}
// PC 画面: 上を基準に 16:10
async function pcFrame(file) {
  return sharp(file).resize(W, H, { fit: "cover", position: "top" }).png().toBuffer();
}
// スマホ画面: 背景 + (あれば PC 画面) + スマホ枠
async function phoneFrame(file, pcFile) {
  const layers = [];
  const ph = 760, pw = Math.round(ph * 0.47);
  const screen = await roundImg(fs.readFileSync(file), pw, ph, 34);
  const bezel = await sharp({ create: { width: pw + 16, height: ph + 16, channels: 4, background: "#111827" } })
    .composite([{ input: rounded(pw + 16, ph + 16, 42), blend: "dest-in" }]).png().toBuffer();
  let px = Math.round((W - pw) / 2);
  if (pcFile) {
    const cw = 960, ch = 600;
    layers.push({ input: await roundImg(fs.readFileSync(pcFile), cw, ch, 18), left: 70, top: Math.round((H - ch) / 2) });
    px = W - pw - 110;
  }
  const py = Math.round((H - ph) / 2);
  layers.push({ input: bezel, left: px - 8, top: py - 8 }, { input: screen, left: px, top: py });
  return sharp(bg()).composite(layers).png().toBuffer();
}

const manifestPath = path.join(root, "data", "shots.json");
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
let changed = false;
for (const w of works) {
  const shots = details[w.repo]?.shots ?? [];
  const dir = path.join(parent, w.repo, "docs", "images");
  const found = shots.map((s) => ({ ...s, src: path.join(dir, s.file) })).filter((s) => fs.existsSync(s.src));
  if (!shots.length || !found.length) continue; // 元の画像が無い環境
  if (found.length !== shots.length) throw new Error(`${w.repo}: 画像が見つかりません: ${shots.filter((s) => !fs.existsSync(path.join(dir, s.file))).map((s) => s.file).join(", ")}`);
  sharp ??= (await import("sharp")).default;
  const metas = await Promise.all(found.map((s) => sharp(s.src).metadata()));
  const pcFile = found.find((s, i) => !isPhone(s.file, metas[i]))?.src ?? null;
  const wdir = path.join(out, w.repo);
  fs.rmSync(wdir, { recursive: true, force: true });
  fs.mkdirSync(wdir, { recursive: true });
  const list = [];
  for (const [i, s] of found.entries()) {
    const n = i + 1;
    const phone = isPhone(s.file, metas[i]);
    const buf = phone ? await phoneFrame(s.src, pcFile) : await pcFrame(s.src);
    await sharp(buf).webp({ quality: 78 }).toFile(path.join(wdir, `${n}.webp`));
    await sharp(buf).resize(700, 438).webp({ quality: 76 }).toFile(path.join(wdir, `${n}-700.webp`));
    list.push({ src: `works/${w.repo}/${n}.webp`, w: W, h: H, small: { src: `works/${w.repo}/${n}-700.webp`, w: 700, h: 438 }, alt: s.alt, phone });
    if (i === 0) {
      await sharp(buf).resize(1200, 630, { fit: "cover", position: "top" }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(wdir, "og.jpg"));
      await sharp(buf).resize(1000, 625).webp({ quality: 78 }).toFile(path.join(out, `${w.repo}.webp`));
    }
  }
  manifest[w.repo] = { og: `works/${w.repo}/og.jpg`, shots: list };
  changed = true;
  console.log(`画像: ${w.repo} ${list.length} 枚(先頭: ${found[0].file})`);
}
for (const repo of Object.keys(manifest)) if (!works.some((w) => w.repo === repo)) { delete manifest[repo]; changed = true; }
if (changed) fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
