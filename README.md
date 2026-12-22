# portfolio

Suno12 のポートフォリオサイト(Next.js App Router + TypeScript、静的書き出し)。
公開先: https://afdpfrss.github.io/portfolio/

![PC 表示](docs/images/pc-top.png)
![スマホ表示](docs/images/mobile-top.png)

## 見せ方(v2)
- 夜景の写真を背景にした大きな見出しのヒーロー(ゆっくり動く背景・スクロール連動の視差)
- 「ご依頼いただける内容」はスクロールに合わせて右の写真が切り替わる固定表示(sticky。スマホは縦に並べる)
- 作品は大きな画像のカード(各作品のスクリーンショット)。ホバーで拡大、AI / Web / 自動化 / クラウドで絞り込み。デモのある作品は「デモを見る」を強調、既存の個人開発には「個人開発」の印
- 軸は「AI を使って、速く・手頃に・品質を落とさず作る」。「頼めること」は依頼者のお困りごとから入り、関連作品へリンク。「AI 駆動開発の進め方」を図で説明
- 作品カードに「制作の記録」(自動テスト件数・初版の AI 作業時間。作業時間は初版を作った AI エージェントの実行時間で、バージョンアップや人の確認の時間は含まない)。`works.json` の `build` で指定
- `prefers-reduced-motion` のときは動きを止める
- 写真は Unsplash(`CREDITS.md`)。WebP 変換・リサイズ済み

## Lighthouse(ローカル配信、2026-12-22)
| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| モバイル | 100 | 100 | 100 | 100 |
| デスクトップ | 100 | 100 | 100 | 100 |

![PC 全体](docs/images/pc-full.jpg)

## 構成
- `app/` ページ・レイアウト・CSS / `components/` 動き・sticky・作品一覧(絞り込み) / `lib/config.ts` 設定 / `lib/works.ts` 作品データ読み込み
- `data/works.json` 作品一覧(ビルドに使うデータ)
- `scripts/sync-works.mjs` 親フォルダの `../works.json` と `../<repo>/docs/images/` の画像を取り込む
- `.github/workflows/deploy.yml` GitHub Pages へのデプロイ(`actions/deploy-pages`)

## 作品の増やし方・更新方法
1. `works.json`(または `data/works.json`)に `{"repo","title","summary","tech":[],"demo":null}` を追加。GitHub リンクは `https://github.com/afdpfrss/<repo>` を自動生成します。
2. `npm run build`(先頭で `sync` が走り、`../works.json` を `data/works.json` にコピー。`../<repo>/docs/images/` に画像があれば `public/works/<repo>.webp`(16:10)に変換、無ければ色付きのグラデーションのサムネイルを表示。変換に sharp を使用)。
3. GitHub Actions 上では `data/works.json` と `public/works/` をコミットしておく必要があります。更新後はそれらもコミットして main に push してください。

## 社長が入れる値
`lib/config.ts` の `contacts` の `url`(クラウドワークス・ランサーズ・ココナラ。空欄にすると名前だけ表示)。`assets/works/<repo>.png` は、ローカルに作品フォルダが無い作品(GitHub の README の画像)のサムネイル元です。

## 開発
```
npm ci
npm run build   # out/ に静的書き出し
npm run dev
```
basePath は `/portfolio`(`NEXT_PUBLIC_BASE_PATH` で変更可)。

## 制作について
個人制作。設計・実装に Claude Code(AI)を活用。ライセンス: MIT(Suno12)。
