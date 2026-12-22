# portfolio

Suno12 のポートフォリオサイト(Next.js App Router + TypeScript、静的書き出し)。
公開先: https://afdpfrss.github.io/portfolio/

![PC 表示](docs/images/pc-top.png)
![スマホ表示](docs/images/mobile-top.png)
![紹介ページ(PC)](docs/images/pc-work-detail.jpg)

## 見せ方
- 黒を基調にした大きな見出し・背景写真・スクロールに合わせたフェードイン(写真は Unsplash の無料素材。`CREDITS.md` に記録)
- 説明は事実だけ。売り込みのコピーや飾りの英字は使わない
- 作品一覧は AI / Web / 自動化 / クラウド / モバイルで絞り込み。絞り込みは React の状態だけで表示を決める(該当する作品だけを描画。カードには `data-reveal` を付けず、DOM を外から書き換えない)。カードの出現は CSS の `@keyframes` だけ
- カード全体が作品ごとの紹介ページ `/works/<repo>/` へのリンク。「デモを見る」「GitHub」は外部リンク
- 紹介ページ: 解決する困りごと・実際の画面(ギャラリー)・主な機能・技術とその理由・品質と制作の記録・相談の窓口・前後の作品。内容は各作品の README の記載だけから書く
- 画像はどこに出るものも 16:10 の横長。スマホの縦長の画面は、PC の画面と並べた横長の構図に合成する(`scripts/sync-works.mjs`)
- 紹介動画(声なし・字幕・BGM): トップに全作品をまとめた動画、動画のある作品は紹介ページのギャラリーの上に置く。自動再生しない(`preload="none"`、WebM → MP4 の順)。音ありの動画の近くとフッター・`CREDITS.md` に BGM のクレジット
- トップの背景には音声なしのループ動画を薄く重ねる。表示の速さを落とさないよう、読み込みが終わってから、幅 900px 以上・動きを減らす設定なし・データ節約なしのときだけ読み込む
- `prefers-reduced-motion` では動きを止める
- SEO: ページごとの title / description / canonical / OGP(作品のスクリーンショット)、構造化データ(CreativeWork・BreadcrumbList)、`sitemap.xml`

## 構成
- `app/page.tsx` トップ / `app/works/[repo]/page.tsx` 紹介ページ / `app/sitemap.ts` / `components/WorksGrid.tsx` 作品一覧と絞り込み / `components/Frame.tsx` 画面の枠
- `data/works.json` 作品一覧、`data/details.json` 紹介ページの文章、`data/shots.json` 紹介ページの画像(自動生成)
- `scripts/sync-videos.mjs` `../videos/` から 720p の MP4 / WebM とポスターを `public/videos/` にコピーし、`data/videos.json` を作る(1080p は載せない)
- `scripts/sync-works.mjs` `../works.json` と `../<repo>/docs/images/` の画像を取り込み、16:10 の WebP に変換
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
個人制作。設計・実装に Claude Code(AI)を使っています。写真のクレジットは `CREDITS.md`。

ライセンス: 閲覧のみ・無断利用禁止(`LICENSE` を参照)
