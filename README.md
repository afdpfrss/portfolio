# portfolio

Suno12 のポートフォリオサイト(Next.js App Router + TypeScript、静的書き出し)。
公開先: https://afdpfrss.github.io/portfolio/

![PC 表示](docs/images/pc-top.png)

## 構成
- `app/` ページ・レイアウト・CSS / `components/` サムネイル(SVG) / `lib/config.ts` 設定 / `lib/works.ts` 作品データ読み込み
- `data/works.json` 作品一覧(ビルドに使うデータ)
- `scripts/sync-works.mjs` 親フォルダの `../works.json` と `../<repo>/docs/images/` の画像を取り込む
- `.github/workflows/deploy.yml` GitHub Pages へのデプロイ(`actions/deploy-pages`)

## 作品の増やし方・更新方法
1. `works.json`(または `data/works.json`)に `{"repo","title","summary","tech":[],"demo":null}` を追加。GitHub リンクは `https://github.com/afdpfrss/<repo>` を自動生成します。
2. `npm run build`(先頭で `sync` が走り、`../works.json` を `data/works.json` にコピー。`../<repo>/docs/images/` に画像があれば `public/works/<repo>.png` にコピーして、無ければ技術に合わせた SVG サムネイルを表示)。
3. GitHub Actions 上では `data/works.json` と `public/works/` をコミットしておく必要があります。更新後はそれらもコミットして main に push してください。

## 社長が入れる値
`lib/config.ts` の `contacts` の `url`(クラウドワークス・ランサーズ・ココナラ)。空欄の間は名前だけ表示されます。

## 開発
```
npm ci
npm run build   # out/ に静的書き出し
npm run dev
```
basePath は `/portfolio`(`NEXT_PUBLIC_BASE_PATH` で変更可)。

## 制作について
個人制作。設計・実装に Claude Code(AI)を活用。ライセンス: MIT(Suno12)。
