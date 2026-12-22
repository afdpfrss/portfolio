import { contacts, site } from "@/lib/config";
import { getWorks } from "@/lib/works";
import Motion from "@/components/Motion";
import Services, { type Service } from "@/components/Services";
import WorksGrid from "@/components/WorksGrid";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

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
  { n: "3", t: "開発", d: "AI を活用して速く・コストを抑えて作ります。途中経過も共有します。" },
  { n: "4", t: "納品", d: "動作確認と使い方の説明つきで納品。修正にも対応します。" },
];

const services: Service[] = [
  { title: "Excel VBA 自動化", text: "転記・集計・CSV 取り込み・帳票作成を、ボタン1つの操作に。", tags: ["VBA", "Excel", "Access"], img: "svc-vba", w: 1200, h: 1804, alt: "モニターとノート PC が置かれた机" },
  { title: "Python 自動化", text: "フォルダ整理・Excel/CSV の集計・PDF 作成などの事務作業をコマンド1つで。", tags: ["Python", "pandas", "openpyxl"], img: "svc-python", w: 1200, h: 1200, alt: "コードが表示されたノート PC" },
  { title: "Web サイト・Web アプリ", text: "スマホ対応のサイト、計算機・管理画面などの Web アプリ、業務システム。", tags: ["React", "Next.js", "TypeScript"], img: "svc-web", w: 1200, h: 675, alt: "ネオンの光の中でコードを書く机" },
  { title: "Claude Code・AI 活用", text: "AI を使った開発の高速化、CLAUDE.md・フック・MCP などの導入支援。", tags: ["Claude Code", "MCP", "Agent SDK"], img: "svc-ai", w: 1200, h: 800, alt: "暗い背景に浮かぶワイヤーフレームの曲面" },
];

export default function Home() {
  const works = getWorks();
  const demos = works.filter((w) => w.demo).length;
  return (
    <>
      <Motion />
      <header className="nav">
        <div className="nav-in">
          <a href="#top" className="brand">Suno12</a>
          <nav aria-label="メイン">
            <a href="#services">できること</a>
            <a href="#works">作品</a>
            <a href="#stack">技術</a>
            <a href="#career">経歴</a>
            <a href="#contact">ご依頼</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-bg" aria-hidden>
            <div className="hero-photo" data-parallax="0.18">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/photos/hero.webp`} srcSet={`${base}/photos/hero-800.webp 800w, ${base}/photos/hero.webp 1600w`} sizes="100vw" width={1600} height={1068} alt="" fetchPriority="high" decoding="async" />
            </div>
            <div className="blob b1" /><div className="blob b2" />
            <div className="hero-shade" />
          </div>
          <div className="hero-in">
            <p className="eyebrow">Freelance Developer</p>
            <h1><span>業務の手作業を、</span><br /><span>仕組みに変える</span><span>開発者。</span></h1>
            <p className="lead">
              Suno12 です。IT 業界 約5年8か月(開発 約2年9か月)。Excel VBA・Python の自動化から Web アプリ開発まで、Claude Code を活用して速く・丁寧にお作りします。
            </p>
            <div className="cta">
              <a className="btn big primary" href="#works">作品を見る</a>
              <a className="btn big ghost" href="#contact">ご依頼について</a>
            </div>
            <ul className="facts" aria-label="実績の数">
              <li><b>{works.length}</b><span>公開作品</span></li>
              <li><b>{demos}</b><span>動くデモ</span></li>
              <li><b>4</b><span>得意分野</span></li>
            </ul>
          </div>
          <a href="#services" className="scroll-cue" aria-label="下へスクロール"><span /></a>
        </section>

        <section id="services" className="dark-sec">
          <div className="head" data-reveal>
            <p className="eyebrow">What I do</p>
            <h2>ご依頼いただける内容</h2>
          </div>
          <Services items={services} />
        </section>

        <section id="works" className="light-sec">
          <div className="head wide" data-reveal>
            <p className="eyebrow dk">Works</p>
            <h2>作品</h2>
            <p className="note">
              業務で作ったものは守秘義務のため公開できないため、同じ技術で作った個人制作の作品です。サンプルデータはすべて架空のものです。
            </p>
          </div>
          <div className="wrapw">
            <WorksGrid works={works} />
          </div>
        </section>

        <section id="stack" className="dark-sec pad">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow">Stack</p>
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
              <p className="eyebrow dk">Career</p>
              <h2>職務経歴の要約</h2>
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

        <section id="flow" className="dark-sec pad">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow">Flow</p>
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
            <p className="eyebrow">Contact</p>
            <h2>ご依頼の窓口</h2>
            <p>ご依頼は、以下のサービス上の「Suno12」宛にメッセージをお送りください。</p>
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
        </div>
      </footer>
    </>
  );
}
