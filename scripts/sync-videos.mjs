// ../videos/(作品紹介動画の素材)から、サイト用の 720p の動画とポスターを public/videos/ にコピーし、
// data/videos.json(サイトで使う一覧)を作る。素材ファイルは書き換えない。1080p はコピーしない。
// GitHub Actions には ../videos が無いので、そのときは何もしない(生成物はコミット済みのものを使う)。
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const src = path.resolve(root, "../videos");
const listFile = path.join(src, "videos.json");
const outDir = path.join(root, "public/videos");
const manifest = path.join(root, "data/videos.json");

if (!fs.existsSync(listFile)) {
  console.log("sync-videos: ../videos が無いのでスキップ(コミット済みの data/videos.json を使います)");
  process.exit(0);
}

const list = JSON.parse(fs.readFileSync(listFile, "utf8"));
const details = JSON.parse(fs.readFileSync(path.join(root, "data/details.json"), "utf8"));

function copy(dir, file, key) {
  const from = path.join(src, dir, file);
  if (!fs.existsSync(from)) throw new Error(`sync-videos: ${dir}/${file} がありません`);
  const toDir = path.join(outDir, key);
  fs.mkdirSync(toDir, { recursive: true });
  const to = path.join(toDir, file);
  const a = fs.statSync(from);
  if (!fs.existsSync(to) || fs.statSync(to).size !== a.size || fs.statSync(to).mtimeMs < a.mtimeMs) fs.copyFileSync(from, to);
  return `/videos/${key}/${file}`;
}

const out = { bgm: list.bgm, showreel: null, loop: null, works: {} };
const keep = new Set();
for (const v of list.videos) {
  const dir = v.kind === "work" ? v.repo : "showreel";
  if (v.kind === "work" && !details[v.repo]) {
    console.log(`sync-videos: ${v.repo} は紹介ページが無いので載せません`);
    continue;
  }
  const key = v.key;
  keep.add(key);
  const entry = {
    title: v.title,
    webm: copy(dir, v.files.webm_720, key),
    mp4: copy(dir, v.files.mp4_720, key),
    poster: copy(dir, v.files.poster, key),
    w: 1280,
    h: 720,
    duration: v.duration,
    audio: !!v.audio,
  };
  if (v.kind === "showreel") out.showreel = entry;
  else if (v.kind === "showreel-loop") out.loop = entry;
  else out.works[v.repo] = entry;
}

// 一覧から消えた動画のフォルダを消す
if (fs.existsSync(outDir)) {
  for (const d of fs.readdirSync(outDir)) if (!keep.has(d)) fs.rmSync(path.join(outDir, d), { recursive: true });
}

fs.writeFileSync(manifest, JSON.stringify(out, null, 1) + "\n");
console.log(`sync-videos: 作品 ${Object.keys(out.works).length} 本、ショーリール ${out.showreel ? "あり" : "なし"}、ループ版 ${out.loop ? "あり" : "なし"}`);
