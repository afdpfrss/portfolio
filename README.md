# portfolio

Suno12 のポートフォリオサイト(Next.js App Router + TypeScript、静的書き出し)。
公開先: https://afdpfrss.github.io/portfolio/

![PC 表示](docs/images/pc-top.png)
![スマホ表示](docs/images/mobile-top.png)
![紹介ページ(PC)](docs/images/pc-work-detail.jpg)
![紹介ページの動画(PC)](docs/images/pc-work-video.jpg)

## 見せ方
- 最初の画面は白地に濃い文字(本文のコントラスト比 4.5:1 以上)。背景写真・光・拡大や視差の動きは使わない。下の各見出しはスクロールに合わせたフェードイン(写真は Unsplash の無料素材。`CREDITS.md` に記録)
- 最初の画面: 誰向けかの帯(中小企業・個人事業の事務・経理ご担当の方)→ 依頼者の得を言う見出し「毎月の Excel・CSV 集計を、ボタン1つに。」→ 主のボタン「無料で相談・お見積り」(ページ内のご依頼の欄へ)と従のボタン「作品を見る」→ 料金の1行(自動化・マクロのエラー修正)と窓口の1行。右の見本の画像の下に、測った数字の1行。AI・Web は下の段に回す。ヘッダーの右上の「無料で相談する」はスマホでも常に表示
- そのすぐ下に信頼の帯(資格・参加中の開発・業務での VBA ツールの納品・納品後の無償修正。作品数は「AI・Web の作品」の説明に)、「こんなお困りごと」(悩み → まず取りかかること → 見本の数字)、「最初に見てほしい3件」(`app/page.tsx` の `featured`。Before/After つき)、料金の目安(「作る」と「直すだけ」。各サイトの出品価格と同じ金額だけ)、よくある質問と「ご相談の前にあると早いもの」(profile と運用の決まりにある事実だけ)、残りの作品は「AI・Web の作品」
- Before/After(`data/details.json` の `measure`): 架空のデータで実際に動かして測った値(処理件数・実行時間)と手順の数だけ。測り方を紹介ページに全文で書く。手作業でかかる時間の推定は書かない
- 構造化データ: トップに Person・Service(料金の目安)・FAQPage、紹介ページに CreativeWork・BreadcrumbList
- 説明は事実だけ。お客さんの事例や声は載せない(作品はすべて個人制作)。飾りの英字は使わない
- 作品一覧は AI / Web / 自動化 / クラウド / モバイルで絞り込み。絞り込みは React の状態だけで表示を決める(該当する作品だけを描画。カードには `data-reveal` を付けず、DOM を外から書き換えない)。カードの出現は CSS の `@keyframes` だけ
- カード全体が作品ごとの紹介ページ `/works/<repo>/` へのリンク。「デモを見る」「GitHub」は外部リンク
- 紹介ページ: 解決する困りごと・実際の画面(ギャラリー)・主な機能・技術とその理由・品質と制作の記録・相談の窓口・前後の作品。内容は各作品の README の記載だけから書く
- 画像はどこに出るものも 16:10 の横長。スマホの縦長の画面は、PC の画面と並べた横長の構図に合成する(`scripts/sync-works.mjs`)
- 紹介動画(声なし・字幕・BGM): トップに全作品をまとめた動画、各作品の紹介ページのギャラリーの上に置く。自動再生しない(`preload="none"`、WebM → MP4 の順)。音ありの動画の近くとフッター・`CREDITS.md` に BGM のクレジット
- `prefers-reduced-motion` では動きを止める
- SEO: ページごとの title / description / canonical / OGP(作品のスクリーンショット)、構造化データ、`sitemap.xml`

## 構成
- `app/page.tsx` トップ / `app/works/[repo]/page.tsx` 紹介ページ / `app/sitemap.ts` / `components/WorksGrid.tsx` 作品一覧と絞り込み / `components/Frame.tsx` 画面の枠
- `data/works.json` 作品一覧、`data/details.json` 紹介ページの文章、`data/shots.json` 紹介ページの画像(自動生成)
- `scripts/sync-videos.mjs` `../videos/` から 720p の MP4 / WebM とポスターを `public/videos/` にコピーし、`data/videos.json` を作る(1080p は載せない)
- `scripts/sync-works.mjs` `../works.json` と `../<repo>/docs/images/` の画像を取り込み、16:10 の WebP に変換
- `.github/workflows/deploy.yml` GitHub Pages へのデプロイ
- `app/samples/` ホームページ制作の見本3件(飲食店 `restaurant`・建設会社 `construction`・ピラティススタジオ `salon`)と一覧。すべて架空の店舗・会社で、どのページにも上部の黄色い帯で「制作の見本・架空・実在の依頼者の実績ではない」と出す(`components/samples/SampleNotice.tsx`)。写真・人物は使わず図形のイラストだけ。フォームは送信しない見た目だけのもの。検索エンジンには載せない(noindex)。一覧とトップのカードの画像は `public/samples/<slug>.webp`(画面の撮影から作る)

## 作品の増やし方
1. `works.json`(または `data/works.json`)に `{"repo","title","summary","tech":[],"demo":null,"cats":["AI"],"build":{"tests":10}}` を追加(`cats` は AI / Web / 自動化 / クラウド / モバイル)。
2. `data/details.json` に同じ `repo` で `lead / problems / features / tech[{name,why}] / quality / notes / shots[{file,alt}]`(任意で `measure{before[],after,figures[{v,l}],method}`)を追加。内容はその作品の README に書いてあることだけにする。`shots` の `file` は `../<repo>/docs/images/` のファイル名。
3. `npm run build`。カードの画像(`public/works/<repo>.webp`)と紹介ページの画像(`public/works/<repo>/`)、`data/shots.json` が作られ、紹介ページが1枚増えます。`details.json` に文章が無い作品は、準備中として一覧に載せません(`sync` が知らせます)。
4. GitHub Actions には作品フォルダが無いので、`data/` と `public/works/` の生成物もコミットして push します。

## 設定する値
`lib/config.ts` の `contacts` の `url`(クラウドワークス・ランサーズ・ココナラ。空欄にすると名前だけ表示)。料金の目安は `app/page.tsx` の `prices`(各サイトの出品価格を変えたら合わせる)。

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
