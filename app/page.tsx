import type { Metadata } from "next";
import { contacts, site } from "@/lib/config";
import { getWorks } from "@/lib/works";
import Motion from "@/components/Motion";
import WorksGrid from "@/components/WorksGrid";
import VideoPlayer from "@/components/VideoPlayer";
import { showreel } from "@/lib/videos";
import SiteNav from "@/components/SiteNav";
import BeforeAfter from "@/components/BeforeAfter";
import { getDetail, relatedDemo } from "@/lib/details";
import { samples } from "@/app/samples/list";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = { alternates: { canonical: site.url } };

const stack: { group: string; work: string[]; personal: string[] }[] = [
  { group: "言語", work: ["C#", "Java", "TypeScript", "JavaScript", "VB.NET / VBA", "SQL", "HTML / CSS", "PHP(一部)"], personal: ["Python", "C++"] },
  { group: "フレームワーク", work: ["React", "ASP.NET MVC / Razor Pages"], personal: ["Next.js", "Spring Boot", "Flask"] },
  { group: "データベース", work: ["SQL Server", "Access"], personal: ["PostgreSQL", "Oracle"] },
  { group: "インフラ・ツール", work: ["Git / GitHub / GitLab"], personal: ["AWS", "Azure", "Docker"] },
  { group: "AI 開発", work: ["Claude Code", "GitHub Copilot"], personal: ["ChatGPT", "RAG", "Claude Agent SDK"] },
];

const career = [
  { period: "2026/11 〜 現在", role: "大手家電量販店 基幹システムのリプレース", tech: "TypeScript / Java", note: "設計・実装・テスト。Claude Code を使った開発(60名)" },
  { period: "2026/01 〜 10", role: "大手家電量販店 基幹システムの連携システム改修", tech: "React / Java / PHP", note: "AI を使ったテスト・改修。一部は設計〜テストまで担当(6名)" },
  { period: "2025/08 〜 12", role: "基幹システム刷新に伴う周辺システムの画面開発", tech: "C# / ASP.NET MVC / SQL Server", note: "内部設計〜単体テスト(3名)" },
  { period: "2025/01 〜 06", role: "木材オークションシステムの Web アプリ開発", tech: "C# / Razor Pages / SQL Server", note: "12画面と PDF 帳票6種を設計〜テスト、SQL チューニング(4名)" },
  { period: "2024/06 〜 12", role: "鉄鋼メーカー基幹システムのリプレイス", tech: "RPG(読解) / Java", note: "現行システム解析、要件整理、設計書作成(6名)" },
  { period: "2024/05", role: "CSV を Access に取り込む VBA ツール開発", tech: "VBA / Access", note: "詳細設計〜テスト・納品・マニュアルまで1人で担当" },
  { period: "2021/04 〜 2023/10", role: "テスター(ネットワーク機器・半導体工場システムなど)", tech: "テスト自動化補助 / VB.NET", note: "回帰テスト、負荷試験、手順書作成。2024年3月から開発職" },
];

const steps = [
  { n: "1", t: "ご相談", d: "やりたいことと現状(使っているファイルや環境)を伺います。" },
  { n: "2", t: "お見積もり", d: "成果物と金額・納期を明確にしてご提案します(固定報酬)。" },
  { n: "3", t: "開発", d: "AI を使って設計・実装し、途中経過を共有しながら進めます。" },
  { n: "4", t: "納品", d: "動作確認と使い方の説明つきで納品。修正にも対応します。" },
];

// 「悩み → まず取りかかること」を1行で。関連する作品へのリンクつき。
const needs: { id?: string; pain: string; head?: string; first: string; proof?: string; work?: string; talk?: string; offer?: { text: string; links: { name: string; url: string }[] }; links: { repo: string; label: string }[] }[] = [
  { pain: "Excel・CSV の転記や集計に毎日時間がかかる", first: "今の手順とファイルを伺い、Excel ならボタン1つ、Google スプレッドシートならメニュー1回の操作にします", proof: "見本: 架空の売上ファイル3つ・766行の集計から Excel と PDF 帳票まで、1回の操作で約0.4秒(測定値。見本は Python 版です)", work: "業務でも、CSV を Access に取り込む VBA ツールを1人で作り、マニュアルつきで納品しました(社名は守秘義務のため伏せます)。", links: [{ repo: "python-office-automation", label: "Python 事務自動化" }, { repo: "gas-sheet-automation", label: "スプレッドシートの売上集計" }, { repo: "scraping-dashboard", label: "データ収集ダッシュボード" }] },
  { id: "macro", pain: "前任者が作ったマクロが、急に動かなくなった(中身が分からない)", first: "エラーの出る操作と画面の写真を送ってください。直せそうか・金額の見込みを、1日以内のお返事でお伝えします。直した所と理由の説明つきです", proof: "料金: 直すだけなら 5,000円〜(お届け 5日)", links: [] },
  { pain: "見積もりや予約を Web で受けたい・小さな業務アプリがほしい", first: "必要な画面と項目を一緒に決め、小さな Web ツールから作ります", links: [{ repo: "price-simulator", label: "料金シミュレーター" }, { repo: "booking-saas", label: "予約管理" }, { repo: "corporate-site-template", label: "会社サイト" }] },
  { pain: "AI(Claude Code)を業務や開発に取り入れたい", first: "使い方を伺い、CLAUDE.md と設定ファイルを用意して導入します", links: [{ repo: "claude-code-starter", label: "Claude Code 導入" }, { repo: "remote-mcp-server", label: "MCP サーバー" }, { repo: "file-agent-mcp", label: "フォルダ検索 MCP" }] },
  { id: "ai", pain: "問い合わせ・社内の質問が多くて手が回らない", head: "何から始めればよいか決まっていなくても大丈夫です。初回のご相談は無料です。", first: "まずは問い合わせの1種類だけで、社内文書をもとに返信の下書きを作る AI を試作します。送る前に必ず人が確認する形です", proof: "見本: 架空の問い合わせ20件の返信の下書きを、ローカルの AI で約2分34秒(測定値)", talk: "ご相談は各サイトのメッセージで伺います。ランサーズではサイトのビデオ通話で、クラウドワークスでは事務局の承認を受けたうえで、オンラインで30分ほどのお打ち合わせ(1回・無料)もできます。", offer: { text: "料金: 問い合わせ返信の下書き AI の試作 30,000円〜(お届け 7日)。送る前に人が確認する形です。お客様のパソコンで動き、API キーはお預かりしません。", links: [{ name: "ランサーズの出品", url: "https://www.lancers.jp/menu/detail/1365328" }, { name: "ココナラの出品", url: "https://coconala.com/services/4614521" }] }, links: [{ repo: "rag-chatbot", label: "社内文書チャットボット" }, { repo: "ai-inquiry-agent", label: "問い合わせ対応 AI" }, { repo: "ai-minutes", label: "AI 議事録" }] },
];

// 料金の目安(各サイトの出品価格と同じ。これ以外の金額は書かない)
const prices: { group: string; items: { name: string; price: string; days?: string; sub?: string }[] }[] = [
  {
    group: "作る",
    items: [
      { name: "Excel・CSV の自動化(VBA・Python)", price: "5,000円〜" },
      { name: "Claude Code の導入・設定", price: "10,000円〜", sub: "エンジニアの方が使う AI の開発ツールの設定です" },
      { name: "問い合わせ返信の下書き AI(試作・まず1種類から)", price: "30,000円〜", days: "お届け 7日" },
      { name: "Google スプレッドシートの自動化(GAS)", price: "お見積り(作業量に応じて)" },
      { name: "小さな Web ツール・業務アプリ", price: "お見積り(作業量に応じて)" },
    ],
  },
  {
    group: "直すだけ",
    items: [
      { name: "Excel・Access の VBA マクロのエラー修正(1か所・原因の説明つき)", price: "5,000円〜", days: "お届け 5日" },
      { name: "CLAUDE.md の見直し・書き直し(理由つき)", price: "5,000円〜", days: "お届け 3日" },
      { name: "C#・ASP.NET の業務画面の修正・項目の追加(画面1つ)", price: "10,000円〜", days: "お届け 7日" },
    ],
  },
];

// 最初に見てほしい3件(Excel・自動化のご依頼向け)。架空データで動かして測った値つき。
const featured = ["python-office-automation", "gas-sheet-automation", "ai-inquiry-agent"];

// よくある質問(profile と運用の決まりにある事実だけ)
const faqs: { q: string; a: string }[] = [
  { q: "AI を使って作りますか?", a: "はい。設計・実装に Claude Code などの AI を使い、自動テストと人の確認を通してから納品します。AI を使ってよいかはご契約の前に確認します。AI の利用が認められないご依頼は、お受けできないことがあります。" },
  { q: "納品後に不具合が見つかったら?", a: "納品後2週間は、ご依頼の範囲で見つかった不具合を無償で直します。範囲の外の追加・変更は、内容を伺ってお見積りします。" },
  { q: "支払いはどうなりますか?", a: "クラウドワークス・ランサーズ・ココナラの決済(仮払い)を通します。各サイトの外での直接の取引やお支払いはお受けしていません。" },
  { q: "社内のデータを渡すのが心配です", a: "本番のデータは不要です。項目の並びが同じダミーのデータで作れます。お預かりした内容は、そのご依頼の作業にだけ使い、公開したり、ほかのご依頼に使ったりはしません。秘密保持契約(NDA)のご希望はご相談ください。" },
  { q: "連絡や打ち合わせの時間は?", a: "メッセージは1日以内を目安に返信します。ランサーズではサイトのビデオ通話で、クラウドワークスでは事務局の承認を受けたうえで、初回にオンラインで30分ほどのお打ち合わせ(1回・無料)もできます。ココナラでは、メッセージで伺います。お打ち合わせで文字起こしを使ってよいかは、事前に伺います。その後のやり取りは各サイトのメッセージで進めます。" },
  { q: "納品物は何ですか?", a: "動くファイル(マクロ入りの Excel・プログラムなど)と、使い方の説明です。修正のご依頼では、直した所と理由もお伝えします。" },
  { q: "お受けしていない仕事はありますか?", a: "常駐・出社、定例の会議がある・ビデオ会議が2回以上必須のもの、決まった時間帯の稼働が必要なもの、長期の保守契約、デザインだけ・データ入力だけの作業、規約に触れるおそれのあるデータ収集、成人向け・ギャンブル・情報商材は、お受けしていません。" },
];

// ご相談の前にあると早いもの(各サイトの出品の「お願い」と同じ内容)
const prep = [
  "困っている作業を2〜3行で(まとまっていなくても大丈夫です)",
  "使っているファイルの例(ダミーで構いません。本番のデータは不要です)",
  "Excel・Access のバージョンと、Windows か Mac か(分からなければ「不明」で大丈夫です)",
  "マクロのエラーなら、どの操作で、どんなメッセージが出るか(画面の写真があれば)",
  "希望の納期",
];

const contactNote = "お見積りまで無料・固定報酬です。ご依頼はクラウドワークス/ランサーズ/ココナラのメッセージから受け付け、1日以内を目安に返信します。";

const flow = [
  { t: "AI が設計・実装", d: "要件をもとに、AI が設計案とコードを書く" },
  { t: "自動テスト", d: "テストを書いて自動で実行し、動作を確かめる" },
  { t: "人が確認・承認", d: "出来上がりを人が見て、直す点を判断する" },
  { t: "公開前の自動検査", d: "秘密情報・個人情報が混ざっていないかを機械で検査" },
  { t: "納品", d: "動作確認と使い方の説明つきで納品" },
];

export default function Home() {
  const works = getWorks();
  const demos = works.filter((w) => w.demo).length;
  const tests = works.reduce((a, w) => a + (w.build?.tests ?? 0), 0);
  const top = featured.map((r) => works.find((w) => w.repo === r)).filter((w) => w !== undefined);
  const others = works.filter((w) => !featured.includes(w.repo));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}#person`,
        name: site.name,
        url: site.url,
        jobTitle: "ソフトウェア開発(業務システム・業務の自動化・AI)",
        knowsAbout: ["Excel VBA", "Python", "業務の自動化", "C#", "ASP.NET", "Java", "TypeScript", "React", "Next.js", "Claude Code"],
        hasCredential: [
          "Excel 表計算処理技能認定試験 1級",
          "AWS Certified Cloud Practitioner",
          "Java プログラミング能力認定試験 2級",
          "C 言語プログラミング能力認定試験 2級",
          "IT パスポート",
        ].map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
        sameAs: [site.github, ...contacts.map((c) => c.url).filter(Boolean)],
      },
      {
        "@type": "Service",
        "@id": `${site.url}#service`,
        name: "Excel・CSV の自動化、マクロの修正、AI・Web ツールの開発",
        serviceType: "業務の自動化・ソフトウェア開発",
        provider: { "@id": `${site.url}#person` },
        areaServed: "JP",
        availableChannel: contacts.filter((c) => c.url).map((c) => ({ "@type": "ServiceChannel", name: c.name, serviceUrl: c.url })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "料金の目安",
          itemListElement: prices.flatMap((g) => g.items).filter((i) => /^[\d,]+円/.test(i.price)).map((i) => ({
            "@type": "Offer",
            name: i.name,
            priceSpecification: { "@type": "PriceSpecification", minPrice: Number(i.price.replace(/[^\d]/g, "")), priceCurrency: "JPY" },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return (
    <>
      <Motion />
      <SiteNav home />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <main id="top">
        <section className="hero">
          <div className="hero-in">
            <div className="hero-text">
              <p className="hero-band">中小企業・個人事業の、事務・経理ご担当の方へ</p>
              <h1><span>毎月の</span>{" "}<span>Excel・CSV 集計を、</span><br /><span>ボタン1つに。</span></h1>
              <p className="lead">
                店舗ごとのファイルをまとめる、同じ表を毎月作る、PDF に直す。そんな繰り返しの作業を、Excel(VBA)・Google スプレッドシート・Python で自動にします。動かなくなったマクロの修正だけでもお受けします。
              </p>
              <div className="cta">
                <a className="btn big primary" href="#contact">無料で相談・お見積り</a>
                <a className="btn big outline" href="#works">作品を見る</a>
              </div>
              <p className="cta-macro"><a href="#macro">マクロが動かない方はこちら <span aria-hidden>→</span></a><a href="#ai">AI を業務に入れたい社長さまはこちら <span aria-hidden>→</span></a></p>
              <p className="cta-price"><span>Excel・CSV の自動化 <b>5,000円〜</b></span><span>マクロのエラー修正 <b>5,000円〜</b><small>(直せるかどうかの見込みは無料・1日以内にお返事)</small></span></p>
              <p className="cta-note">{contactNote}</p>
              <p className="cta-sub"><b>AI を業務に入れたい社長さまへ:</b> 問い合わせの返信の下書きを作る AI を、まず1種類の作業から 30,000円〜・7日で試作します。送る前に人が確認する形で、納品後2週間は無償で直します。初回のご相談は無料です。問い合わせ以外の作業でも、何から試すかをご相談で一緒に決めます(金額はお見積り)。</p>
            </div>
            <figure className="hero-shot">
              <figcaption className="shot-tag">実際の出力(自作の見本・データは架空)</figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/hero/excel-summary.webp`} width={849} height={355} alt="Excel の集計の見本: 店舗別の月別売上の表と、積み上げ棒グラフ・合計の推移の折れ線グラフ" fetchPriority="high" decoding="async" />
              <p className="shot-ba"><b>架空の売上ファイル3つ・766行</b> → 集計 Excel とグラフ・PDF 帳票まで、<b>1回の操作で約0.4秒</b><span>(測定値。見本は Python 版です。ご依頼では Excel のボタンで動く形(VBA)でもお作りします)</span></p>
            </figure>
          </div>
        </section>

        <section className="trust" aria-label="経歴と作品の要点">
          <ul className="trust-in">
            <li><b>Excel 表計算 1級</b><span>Excel 表計算処理技能認定試験</span></li>
            <li><b>本業で基幹システム開発</b><span>大手小売・約60名のチームで設計〜テストを担当</span></li>
            <li><b>業務で VBA ツールを納品</b><span>CSV を Access に取り込むツールを、詳細設計〜納品・マニュアルまで1人で担当</span></li>
            <li><b>納品後2週間 無償修正</b><span>ご依頼の範囲の不具合</span></li>
          </ul>
        </section>

        <section id="services" className="light-sec needs-sec" aria-labelledby="needs-h">
          <div className="wrap">
            <div className="head flat" data-reveal style={{ padding: 0 }}>
              <p className="eyebrow dk">できること</p>
              <h2 id="needs-h">こんなお困りごとに</h2>
            </div>
            <ul className="needs">
              {needs.map((n) => (
                <li key={n.pain} id={n.id} data-reveal>
                  <p className="need-pain">{n.pain}</p>
                  {n.head && <p className="need-head">{n.head}</p>}
                  <p className="need-first"><span aria-hidden>→</span> {n.first}</p>
                  {n.proof && <p className="need-proof">{n.proof}</p>}
                  {n.work && <p className="need-work">{n.work}</p>}
                  {n.talk && <p className="need-work">{n.talk}</p>}
                  {n.offer && <div className="need-offer"><p className="need-proof">{n.offer.text}</p><p className="need-offer-links">{n.offer.links.map((o) => <a key={o.url} className="btn big primary" href={o.url} target="_blank" rel="noopener noreferrer">{o.name}</a>)}</p></div>}
                  {n.links.length > 0 && <p className="need-links"><span>関連する作品</span>{n.links.map((l) => <a key={l.repo} href={`${base}/works/${l.repo}/`}>{l.label}</a>)}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="works" className="light-sec featured-sec" aria-labelledby="featured-h">
          <div className="wrap">
            <div className="head flat" data-reveal style={{ padding: 0 }}>
              <p className="eyebrow dk">作品</p>
              <h2 id="featured-h">最初に見てほしい3件</h2>
              <p className="note">Excel・CSV の集計、Google スプレッドシートの月次集計、問い合わせの対応を自動にした個人制作の作品です。架空のデータで実際に動かし、件数と時間を測りました。</p>
            </div>
            <div className="featured">
              {top.map((w) => {
                const m = getDetail(w.repo).measure;
                const href = `${base}/works/${w.repo}/`;
                const rel = relatedDemo[w.repo] ? works.find((x) => x.repo === relatedDemo[w.repo]) : undefined;
                return (
                  <article className="work feat" key={w.repo}>
                    <div className="work-media">
                      {w.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={`${base}/${w.image}`} width={1000} height={625} alt="" loading="lazy" decoding="async" />
                      )}
                    </div>
                    <div className="work-body">
                      <h3><a className="work-link" href={href}>{w.title}</a></h3>
                      <p>{w.summary}</p>
                      {m && <BeforeAfter m={m} compact />}
                      <div className="links">
                        <a className="btn more" href={href} aria-label={`詳しく見る(${w.title})`}>詳しく見る <span aria-hidden>→</span></a>
                        {w.demo && <a className="btn demo" href={w.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>↗</span></a>}
                        <a className="btn ghost" href={w.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                      </div>
                      {rel?.demo && <p className="demo-try">社内文書をもとに答える AI は、こちらで実際に触れます(架空の文書) <a href={rel.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>↗</span></a></p>}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="hp-samples" className="light-sec featured-sec" aria-labelledby="hp-samples-h">
          <div className="wrap">
            <div className="head flat" data-reveal style={{ padding: 0 }}>
              <p className="eyebrow dk">ホームページ制作</p>
              <h2 id="hp-samples-h">ホームページ制作の見本</h2>
              <p className="note">業種ごとに雰囲気を変えて作った見本です(スマホ対応)。架空の店舗・会社で、実在の依頼者の実績ではありません。<a href={`${base}/samples/`}>見本の一覧</a></p>
            </div>
            <div className="featured">
              {samples.map((x) => (
                <article className="work feat" key={x.slug}>
                  <div className="work-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${base}/samples/${x.slug}.webp`} width={1000} height={625} alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="work-body">
                    <h3><a className="work-link" href={`${base}/samples/${x.slug}/`}>{x.title}</a></h3>
                    <p>{x.name}(架空)。{x.mood}。</p>
                    <p>ページ: {x.pages.join("・")}</p>
                    <div className="links"><span className="btn more">見本を開く <span aria-hidden>→</span></span></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="price" className="light-sec price-sec" aria-labelledby="price-h">
          <div className="wrap">
            <div className="head flat" data-reveal style={{ padding: 0 }}>
              <p className="eyebrow dk">料金</p>
              <h2 id="price-h">料金の目安</h2>
            </div>
            {prices.map((g) => (
              <div key={g.group} className="price-group" data-reveal>
                <h3>{g.group}</h3>
                <dl className="prices">
                  {g.items.map((p) => (
                    <div key={p.name}><dt>{p.name}{p.sub && <small>{p.sub}</small>}</dt><dd>{p.price}{p.days && <small>{p.days}</small>}</dd></div>
                  ))}
                </dl>
              </div>
            ))}
            <p className="note small">内容を伺い、範囲と金額を確定してから作業します。金額は各サイトの出品の価格で、「〜」は一番安いサイトの価格です(サイトによって異なります)。</p>
            <a className="btn big primary" href="#contact">無料で相談・お見積り</a>
          </div>
        </section>

        <section id="faq" className="light-sec faq-sec" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="head flat" data-reveal style={{ padding: 0 }}>
              <p className="eyebrow dk">よくある質問</p>
              <h2 id="faq-h">よくある質問</h2>
            </div>
            <div className="faq-grid">
              <div className="faqs">
                {faqs.map((f, i) => (
                  <details key={f.q} className="faq" open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <aside className="prep" aria-labelledby="prep-h" data-reveal>
                <h3 id="prep-h">ご相談の前にあると早いもの</h3>
                <ul>{prep.map((x) => <li key={x}>{x}</li>)}</ul>
                <p>そろっていなくても大丈夫です。1日以内にお返事し、必要なものをお伝えします。</p>
                <a className="btn big primary" href="#contact">無料で相談・お見積り</a>
              </aside>
            </div>
          </div>
        </section>

        {showreel && (
          <section id="reel" className="dark-sec pad" aria-labelledby="reel-h">
            <div className="wrap">
              <div className="head flat" data-reveal style={{ padding: 0, margin: "0 0 32px" }}>
                <p className="eyebrow">動画</p>
                <h2 id="reel-h">作品を動かした画面</h2>
                <p className="note" style={{ marginTop: 18 }}>各作品を実際に動かして録画し、字幕をつけた約 {Math.round(showreel.duration)} 秒の動画です。再生すると BGM が流れます。作品ごとの動画は、それぞれの紹介ページにあります。</p>
              </div>
              <div className="reel" data-reveal>
                <VideoPlayer video={showreel} label="作品をまとめた紹介動画" />
              </div>
            </div>
          </section>
        )}

        <section id="more-works" className="light-sec">
          <div className="head wide" data-reveal>
            <p className="eyebrow dk">作品</p>
            <h2>AI・Web の作品</h2>
            <p className="note">
              個人制作 {works.length} 件(うち動くデモ {demos} 件)のうち、上の3件のほかに、AI のツールや Web アプリなど {others.length} 件があります。業務で作ったものは守秘義務のため公開できないため、同じ技術で作った個人制作の作品です。サンプルデータはすべて架空のものです。各作品には自動テストを付けています(全 {works.length} 件で合計 {tests} 件。件数は各作品の README の記載)。
            </p>
          </div>
          <div className="wrapw">
            <WorksGrid works={others} />
          </div>
        </section>

        <section id="stack" className="dark-sec pad">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow">技術</p>
              <h2>技術スタック</h2>
              <p className="note">
                <span className="chip c-work">業務経験あり</span> 実際の業務で使用 / <span className="chip c-personal">個人開発・学習</span> 個人制作や学習での経験
              </p>
            </div>
            <div className="stack">
              {stack.map((g) => (
                <div className="stack-row" key={g.group} data-reveal>
                  <h3>{g.group}</h3>
                  <ul className="tags">
                    {g.work.map((t) => <li className="c-work" key={t}>{t}</li>)}
                    {g.personal.map((t) => <li className="c-personal" key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="note small">資格: AWS Certified Cloud Practitioner / Java プログラミング能力認定試験 2級 / C 言語プログラミング能力認定試験 2級 / IT パスポート ほか</p>
          </div>
        </section>

        <section id="career" className="light-sec pad">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow dk">経歴</p>
              <h2>職務経歴の要約</h2>
              <p className="career-sum">IT 業界 約5年8か月(開発 約2年9か月)</p>
              <p className="note">顧客名・社名は守秘義務のため伏せています。業務の成果物は公開できません。</p>
            </div>
            <ol className="timeline">
              {career.map((c) => (
                <li key={c.period + c.role} data-reveal>
                  <div className="period">{c.period}</div>
                  <div>
                    <h3>{c.role}</h3>
                    <p className="tech">{c.tech}</p>
                    <p>{c.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="method" className="light-sec pad">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow dk">開発の進め方</p>
              <h2>AI を使った開発の進め方</h2>
              <p className="note">AI に任せきりにせず、テストと人の確認、公開前の検査を挟んで品質を保ちます。</p>
            </div>
            <ol className="flowchart">
              {flow.map((f, i) => (
                <li key={f.t} data-reveal style={{ transitionDelay: `${i * 90}ms` }}><span className="fn">{i + 1}</span><h3>{f.t}</h3><p>{f.d}</p></li>
              ))}
            </ol>
            <p className="note small">AI の利用は隠しません。AI を使ってよいかはご契約の前に確認し、AI の利用が認められないご依頼は、お受けできないことがあります。</p>
          </div>
        </section>

        <section id="flow" className="dark-sec pad">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow">ご依頼の流れ</p>
              <h2>進め方</h2>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.n} data-reveal style={{ transitionDelay: `${i * 80}ms` }}><span className="num">{s.n}</span><h3>{s.t}</h3><p>{s.d}</p></li>
              ))}
            </ol>
            <p className="note small">AI を使ってよいかは、ご契約の前に確認します(よくある質問を参照)。</p>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="contact-bg" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}/photos/bg-contact.webp`} width={1600} height={1067} alt="" loading="lazy" decoding="async" />
          </div>
          <div className="wrap contact-in" data-reveal>
            <p className="eyebrow">ご依頼</p>
            <h2>ご依頼の窓口</h2>
            <p>ご依頼は、以下のサービス上の「Suno12」宛にメッセージをお送りください。</p>
            <p>{contactNote}</p>
            <p>3つのうち、すでに登録しているサイトからどうぞ(どのサイトでも1日以内に返信します)。</p>
            <ul className="channels">
              {contacts.map((c) => (
                <li key={c.name}>
                  {c.url ? <a className="btn big primary" href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a> : <span className="btn big disabled">{c.name}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>© {new Date().getFullYear()} {site.name} / 個人制作。設計・実装に Claude Code(AI)を活用しています。</p>
          <p><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a> ・ 写真: Unsplash(クレジットは CREDITS.md)</p>
          <p>動画の BGM: &quot;Inspired&quot; Kevin MacLeod (<a href="https://incompetech.com/" target="_blank" rel="noopener noreferrer">incompetech.com</a>) / Licensed under Creative Commons: By Attribution 4.0 / <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></p>
        </div>
      </footer>
    </>
  );
}
