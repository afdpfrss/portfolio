# portfolio

Suno12 のポートフォリオサイト(Next.js App Router + TypeScript、静的書き出し)。
公開先: https://afdpfrss.github.io/portfolio/

![PC 表示](docs/images/pc-top.png)
![スマホ表示](docs/images/mobile-top.png)
![紹介ページ(PC)](docs/images/pc-work-detail.jpg)

## 見せ方(v4: 作品の画面が主役)
- 最初の画面に、代表的な作品の実際の画面をブラウザ枠・スマホ枠に入れて重ねて表示。各枠は紹介ページへのリンク
- 作品一覧は暗い背景のセクションに、画面を大きく見せるカード(角丸・柔らかい影・ホバーで少し浮く)。AI / Web / 自動化 / クラウド / モバイルで絞り込み
- 作品と関係ないイメージ写真・売り込みのコピー・飾りの英字は使わない。説明は事実だけ
- 動きは CSS だけ(読み込み時の軽いフェード、ホバー)。`prefers-reduced-motion` では止める
- 絞り込みは React の状態だけで表示を決める(該当する作品だけを描画。DOM を外から書き換えない)
- 作品ごとの紹介ページ `/works/<repo>/`: 解決する困りごと・実際の画面(ギャラリー)・主な機能・技術とその理由・品質と制作の記録・相談の窓口・前後の作品。内容は各作品の README の記載だけから書く
- SEO: ページごとの title / description / canonical / OGP(作品のスクリーンショット)、構造化データ(CreativeWork・BreadcrumbList)、`sitemap.xml`

## 構成
- `app/page.tsx` トップ / `app/works/[repo]/page.tsx` 紹介ページ / `app/sitemap.ts` / `components/WorksGrid.tsx` 作品一覧と絞り込み / `components/Frame.tsx` ブラウザ枠・スマホ枠
- `data/works.json` 作品一覧、`data/details.json` 紹介ページの文章、`data/shots.json` 紹介ページの画像(自動生成)
- `scripts/sync-works.mjs` `../works.json` と `../<repo>/docs/images/` の画像を取り込み、WebP に変換
- `.github/workflows/deploy.yml` GitHub Pages へのデプロイ

## 作品の増やし方
1. `works.json`(または `data/works.json`)に `{"repo","title","summary","tech":[],"demo":null,"cats":["AI"],"build":{"tests":10}}` を追加(`cats` は AI / Web / 自動化 / クラウド / モバイル)。
2. `data/details.json` に同じ `repo` で `lead / problems / features / tech[{name,why}] / quality / notes / shots[{file,alt}]` を追加。内容はその作品の README に書いてあることだけにする。`shots` の `file` は `../<repo>/docs/images/` のファイル名。
3. `npm run build`。カードの画像(`public/works/<repo>.webp`)と紹介ページの画像(`public/works/<repo>/`)、`data/shots.json` が作られ、紹介ページが1枚増えます。`details.json` に文章が無い作品は、準備中として一覧に載せません(`sync` が知らせます)。
4. GitHub Actions には作品フォルダが無いので、`data/` と `public/works/` の生成物もコミットして push します。

## 設定する値
`lib/config.ts` の `contacts` の `url`(クラウドワークス・ランサーズ・ココナラ。空欄にすると名前だけ表示)。

## 開発
```
npm ci
npm run build   # out/ に静的書き出し
npm run dev
```
basePath は `/portfolio`(`NEXT_PUBLIC_BASE_PATH` で変更可)。

## 制作について
個人制作。設計・実装に Claude Code(AI)を使っています。ライセンス: MIT(Suno12)。
