import type { Metadata } from "next";
import { contacts, site } from "@/lib/config";
import { getWorks } from "@/lib/works";
import Motion from "@/components/Motion";
import WorksGrid from "@/components/WorksGrid";
import VideoPlayer from "@/components/VideoPlayer";
import { showreel } from "@/lib/videos";
import SiteNav from "@/components/SiteNav";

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
  { period: "2021/04 〜 2024/03", role: "テスター(ネットワーク機器・半導体工場システムなど)", tech: "テスト自動化補助 / VB.NET", note: "回帰テスト、負荷試験、手順書作成。2024年3月から開発職" },
];

const steps = [
  { n: "1", t: "ご相談", d: "やりたいことと現状(使っているファイルや環境)を伺います。" },
  { n: "2", t: "お見積もり", d: "成果物と金額・納期を明確にしてご提案します(固定報酬)。" },
  { n: "3", t: "開発", d: "AI を使って設計・実装し、途中経過を共有しながら進めます。" },
  { n: "4", t: "納品", d: "動作確認と使い方の説明つきで納品。修正にも対応します。" },
];

// 「悩み → まず取りかかること」を1行で。関連する作品へのリンクつき。
const needs: { pain: string; first: string; links: { repo: string; label: string }[] }[] = [
  { pain: "Excel・CSV の転記や集計に毎日時間がかかる", first: "今の手順とファイルを伺い、VBA・Python でボタン1つの操作にします", links: [{ repo: "python-office-automation", label: "Python 事務自動化" }, { repo: "scraping-dashboard", label: "データ収集ダッシュボード" }] },
  { pain: "見積もりや予約を Web で受けたい・小さな業務アプリがほしい", first: "必要な画面と項目を一緒に決め、小さな Web ツールから作ります", links: [{ repo: "price-simulator", label: "料金シミュレーター" }, { repo: "booking-saas", label: "予約管理" }, { repo: "corporate-site-template", label: "会社サイト" }] },
  { pain: "AI(Claude Code)を業務や開発に取り入れたい", first: "使い方を伺い、CLAUDE.md と設定ファイルを用意して導入します", links: [{ repo: "claude-code-starter", label: "Claude Code 導入" }, { repo: "remote-mcp-server", label: "MCP サーバー" }, { repo: "file-agent-mcp", label: "フォルダ検索 MCP" }] },
  { pain: "問い合わせ・社内の質問が多くて手が回らない", first: "社内文書をもとに答える AI を試作し、最終判断は人が行う形にします", links: [{ repo: "rag-chatbot", label: "社内文書チャットボット" }, { repo: "ai-inquiry-agent", label: "問い合わせ対応 AI" }, { repo: "ai-minutes", label: "AI 議事録" }] },
];

// 料金の目安(各サイトの出品価格と同じ。これ以外の金額は書かない)
const prices = [
  { name: "Excel・CSV の自動化(VBA・Python)", price: "5,000円〜" },
  { name: "Claude Code の導入・設定", price: "10,000円〜" },
  { name: "小さな Web ツール・業務アプリ", price: "お見積り(作業量に応じて)" },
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
  return (
    <>
      <Motion />
      <SiteNav home />

      <main id="top">
        <section className="hero">
          <div className="hero-in">
            <div className="hero-text">
              <p className="hero-band">Excel・CSV の手作業、小さな Web ツール、AI の導入をご相談ください</p>
              <h1><span>Web アプリと AI ツール、</span><br /><span>業務の自動化を</span><span>開発しています。</span></h1>
              <p className="lead">
                Claude Code などの AI を使って設計・実装し、自動テストと人の確認を通してから納品します。下の作品は個人で作ったもので、実際に動かした画面を載せています。
              </p>
              <div className="cta">
                <a className="btn big primary" href="#contact">無料で相談・お見積り</a>
                <a className="btn big outline" href="#works">作品を見る</a>
              </div>
              <p className="cta-note">{contactNote}</p>
            </div>
            <div className="hero-shots" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="hs1" src={`${base}/works/price-simulator.webp`} width={1000} height={625} alt="" fetchPriority="high" decoding="async" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="hs2" src={`${base}/works/scraping-dashboard.webp`} width={1000} height={625} alt="" decoding="async" />
            </div>
          </div>
        </section>

        <section className="trust" aria-label="経歴と作品の要点">
          <ul className="trust-in">
            <li><b>Excel 表計算 1級</b><span>Excel 表計算処理技能認定試験</span></li>
            <li><b>基幹システム開発に参加中</b><span>大手小売・約60名のチーム</span></li>
            <li><b>作品 {works.length}件</b><span>うち動くデモ {demos}件</span></li>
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
                <li key={n.pain} data-reveal>
                  <p className="need-pain">{n.pain}</p>
                  <p className="need-first"><span aria-hidden>→</span> {n.first}</p>
                  <p className="need-links"><span>関連する作品</span>{n.links.map((l) => <a key={l.repo} href={`${base}/works/${l.repo}/`}>{l.label}</a>)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="price" className="light-sec price-sec" aria-labelledby="price-h">
          <div className="wrap">
            <div className="head flat" data-reveal style={{ padding: 0 }}>
              <p className="eyebrow dk">料金</p>
              <h2 id="price-h">料金の目安</h2>
            </div>
            <dl className="prices" data-reveal>
              {prices.map((p) => (
                <div key={p.name}><dt>{p.name}</dt><dd>{p.price}</dd></div>
              ))}
            </dl>
            <p className="note small">内容を伺い、範囲と金額を確定してから作業します。表示は各サイトでの価格です。</p>
            <a className="btn big primary" href="#contact">無料で相談・お見積り</a>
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

        <section id="works" className="light-sec">
          <div className="head wide" data-reveal>
            <p className="eyebrow dk">作品</p>
            <h2>作品</h2>
            <p className="note">
              業務で作ったものは守秘義務のため公開できないため、同じ技術で作った個人制作の作品です。サンプルデータはすべて架空のものです。各作品には自動テストを付けています(合計 {tests} 件。件数は各作品の README の記載)。
            </p>
          </div>
          <div className="wrapw">
            <WorksGrid works={works} />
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
            <p className="note small">AI の利用は隠さず、ご依頼者様のご希望に合わせます。AI を使ってよいか事前に確認し、AI 不可の場合は使わずに進めます。</p>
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
            <p className="note small">AI の利用はご依頼者様のご希望に合わせます(使用してよいか事前にご確認します)。</p>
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
          <p>動画の BGM: &quot;Inspired&quot; Kevin MacLeod (<a href="https://incompetech.com/" target="_blank" rel="noopener noreferrer">incompetech.com</a>) / Licensed under Creative Commons: By Attribution 4.0 / <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">https://creativecommons.org/licenses/by/4.0/</a></p>
        </div>
      </footer>
    </>
  );
}
