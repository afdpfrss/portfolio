import type { Metadata } from "next";
import { contacts, site } from "@/lib/config";
import { getWorks } from "@/lib/works";
import WorksGrid from "@/components/WorksGrid";
import SiteNav from "@/components/SiteNav";
import Frame from "@/components/Frame";
import { getDetail } from "@/lib/details";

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

const services: { title: string; text: string; links: { repo: string; label: string }[] }[] = [
  { title: "AI チャットボット・問い合わせ対応", text: "社内文書をもとに答えるチャットボットや、問い合わせを分類して返信案を作るツール。最終的な判断は人が行う形にします。", links: [{ repo: "rag-chatbot", label: "社内文書チャットボット" }, { repo: "ai-inquiry-agent", label: "問い合わせ対応 AI" }] },
  { title: "業務の自動化(Python・Excel VBA)", text: "ファイルの整理、Excel / CSV の集計、帳票の作成、Web からのデータ収集など、繰り返しの作業をコマンドやボタンで行えるようにします。", links: [{ repo: "python-office-automation", label: "事務作業の自動化" }, { repo: "scraping-dashboard", label: "データ収集" }, { repo: "ai-short-video", label: "動画の自動生成" }] },
  { title: "Web サイト・Web アプリ", text: "スマホ対応の会社サイト、料金の計算機、予約管理などの Web アプリ。", links: [{ repo: "corporate-site-template", label: "会社サイト" }, { repo: "price-simulator", label: "料金シミュレーター" }, { repo: "booking-saas", label: "予約管理" }] },
  { title: "Claude Code の導入・MCP・AI ツール", text: "Claude Code の設定(CLAUDE.md・フックなど)、AI から社内データを使うための MCP サーバー、議事録などの AI ツール。", links: [{ repo: "claude-code-starter", label: "Claude Code 導入" }, { repo: "remote-mcp-server", label: "MCP サーバー" }, { repo: "ai-minutes", label: "AI 議事録" }] },
];

// トップの最初の画面に重ねて見せる作品の画面(作品 / 何枚目)
const collage = [
  { cls: "c1", repo: "ai-inquiry-agent", n: 0, label: "AI 問い合わせ対応" },
  { cls: "c2", repo: "rag-chatbot", n: 1, label: "社内文書チャットボット" },
  { cls: "c3", repo: "scraping-dashboard", n: 0, label: "データ収集ダッシュボード" },
  { cls: "c4", repo: "rag-chatbot", n: 3, label: "スマホ" },
];

export default function Home() {
  const works = getWorks();
  const demos = works.filter((w) => w.demo).length;
  const tests = works.reduce((a, w) => a + (w.build?.tests ?? 0), 0);
  return (
    <>
      <SiteNav home />
      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-text">
              <p className="pill in1"><b>公開作品 {works.length} 件</b>ソースコードはすべて GitHub で公開</p>
              <h1 className="in2">Web アプリ・AI ツール・<br />業務自動化の開発</h1>
              <p className="lead in3">Suno12 です。IT 業界 約5年8か月(うち開発 約2年9か月)。開発には Claude Code などの AI を使い、自動テストと人の確認を通してから納品します。下の作品はすべて個人で作ったもので、実際に動かした画面を載せています。</p>
              <div className="actions in3">
                <a className="btn primary" href="#works">作品を見る</a>
                <a className="btn" href="#contact">ご依頼の窓口</a>
              </div>
            </div>
          </div>
          <div className="wrap">
            <div className="collage in4" aria-label="作品の画面の例">
              {collage.map((c, i) => {
                const shot = getDetail(c.repo).shots[c.n];
                return (
                  <a key={c.cls} className={c.cls} href={`${base}/works/${c.repo}/`} aria-label={`${c.label} の紹介ページ`}>
                    <Frame shot={{ ...shot, alt: "" }} label={c.label} sizes={c.cls === "c1" ? "(max-width: 900px) 100vw, 900px" : "500px"} priority={i === 0} />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section id="works" className="sec dark">
          <div className="wrap">
            <div className="sec-head">
              <p className="label">作品</p>
              <h2>作った作品</h2>
              <p>業務の成果物は守秘義務のため公開できないので、同じ技術で個人的に作ったものです。サンプルデータはすべて架空です。カードを押すと、作品ごとの紹介ページ(解決する課題・機能・画面・技術・テスト)を開きます。動くデモ {demos} 件、自動テストは合計 {tests} 件(各 README の記載)。</p>
            </div>
            <WorksGrid works={works} />
          </div>
        </section>

        <section id="services" className="sec">
          <div className="wrap">
            <div className="sec-head">
              <p className="label">できること</p>
              <h2>お受けできる開発</h2>
            </div>
            <ul className="svc">
              {services.map((s, i) => (
                <li key={s.title}>
                  <span className="num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <p className="rel">{s.links.map((l) => <a key={l.repo} href={`${base}/works/${l.repo}/`}>{l.label}</a>)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="stack" className="sec alt">
          <div className="wrap">
            <div className="sec-head">
              <p className="label">技術・資格</p>
              <h2>使える技術</h2>
              <p><span className="chip c-work">業務経験あり</span> 実際の業務で使用 / <span className="chip c-personal">個人開発・学習</span> 個人制作や学習で使用</p>
            </div>
            <div className="stack">
              {stack.map((g) => (
                <div className="stack-row" key={g.group}>
                  <h3>{g.group}</h3>
                  <ul className="tags">
                    {g.work.map((t) => <li className="c-work" key={t}>{t}</li>)}
                    {g.personal.map((t) => <li className="c-personal" key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="small muted" style={{ marginTop: 18 }}>資格: AWS Certified Cloud Practitioner / Java プログラミング能力認定試験 2級 / C 言語プログラミング能力認定試験 2級 / IT パスポート ほか</p>
          </div>
        </section>

        <section id="career" className="sec">
          <div className="wrap">
            <div className="sec-head">
              <p className="label">経歴</p>
              <h2>職務経歴の要約</h2>
              <p>顧客名・社名は守秘義務のため伏せています。</p>
            </div>
            <ol className="timeline">
              {career.map((c) => (
                <li key={c.period + c.role}>
                  <div className="period">{c.period}</div>
                  <div>
                    <h3>{c.role}</h3>
                    <p>{c.tech} ・ {c.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="sec alt">
          <div className="wrap">
            <div className="sec-head">
              <p className="label">ご依頼</p>
              <h2>進め方</h2>
            </div>
            <ol className="steps">
              <li><b>ご相談</b>やりたいことと、今の状況(使っているファイルや環境)を伺います。</li>
              <li><b>お見積もり</b>作るものと金額・納期を決めてからご提案します(固定報酬)。</li>
              <li><b>開発</b>途中経過を共有しながら進めます。</li>
              <li><b>納品</b>動作確認と使い方の説明をつけて納品します。</li>
            </ol>
            <div className="cta-box">
              <h2>ご依頼の窓口</h2>
              <p>以下のサービス上の「Suno12」宛にメッセージをお送りください。AI の利用は事前に確認し、ご希望に合わせます(AI を使わない指定にも対応します)。</p>
              <ul className="channels">
                {contacts.map((c) => (
                  <li key={c.name}>
                    {c.url ? <a className="btn" href={c.url} target="_blank" rel="noopener noreferrer">{c.name} <span aria-hidden>↗</span></a> : <span className="btn disabled">{c.name}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>© {new Date().getFullYear()} {site.name} / 個人制作。設計・実装に Claude Code(AI)を使っています。</p>
          <p><a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></p>
        </div>
      </footer>
    </>
  );
}
