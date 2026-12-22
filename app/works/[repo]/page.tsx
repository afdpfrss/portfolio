import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contacts, site } from "@/lib/config";
import { getWorks, type Work } from "@/lib/works";
import { getDetail } from "@/lib/details";
import SiteNav from "@/components/SiteNav";
import Frame from "@/components/Frame";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Props = { params: Promise<{ repo: string }> };

export const dynamicParams = false;

// 作品を足すときは、data/works.json と data/details.json に1件ずつ追加する(ページは自動で増える)。
export function generateStaticParams() {
  return getWorks().map((w) => ({ repo: w.repo }));
}

function find(repo: string): { work: Work; index: number; works: Work[] } | null {
  const works = getWorks();
  const index = works.findIndex((w) => w.repo === repo);
  return index < 0 ? null : { work: works[index], index, works };
}

const pageUrl = (repo: string) => `${site.url}works/${repo}/`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { repo } = await params;
  const f = find(repo);
  if (!f) return {};
  const { work } = f;
  const d = getDetail(repo);
  const title = `${work.title} | Suno12 の作品`;
  const description = `${work.summary}。${d.lead}`.slice(0, 120);
  const image = d.og
    ? { url: `${site.url}${d.og}`, width: 1200, height: 630, alt: `${work.title} のスクリーンショット` }
    : { url: `${site.url}og.png`, width: 1200, height: 630, alt: "Suno12 ポートフォリオ" };
  return {
    title,
    description,
    alternates: { canonical: pageUrl(repo) },
    openGraph: { title, description, url: pageUrl(repo), siteName: "Suno12 Portfolio", locale: "ja_JP", type: "article", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

function Sec({ id, label, title, alt = false, dark = false, children }: { id: string; label: string; title: string; alt?: boolean; dark?: boolean; children: React.ReactNode }) {
  return (
    <section className={`sec${alt ? " alt" : ""}${dark ? " dark" : ""}`} aria-labelledby={id}>
      <div className="wrap">
        <div className="sec-head"><p className="label">{label}</p><h2 id={id}>{title}</h2></div>
        {children}
      </div>
    </section>
  );
}

export default async function WorkPage({ params }: Props) {
  const { repo } = await params;
  const f = find(repo);
  if (!f) notFound();
  const { work, index, works } = f;
  const d = getDetail(repo);
  const prev = works[(index - 1 + works.length) % works.length];
  const next = works[(index + 1) % works.length];
  const [main, ...rest] = d.shots;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl(repo)}#work`,
        name: work.title,
        headline: work.title,
        description: work.summary,
        abstract: d.lead,
        url: pageUrl(repo),
        image: d.og ? `${site.url}${d.og}` : `${site.url}og.png`,
        inLanguage: "ja",
        keywords: work.tech.join(", "),
        genre: work.cats.join(", "),
        license: "https://opensource.org/licenses/MIT",
        author: { "@type": "Person", name: site.name, url: site.url },
        sameAs: [work.github, ...(work.demo ? [work.demo] : [])],
        isPartOf: { "@type": "WebSite", name: "Suno12 Portfolio", url: site.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: site.url },
          { "@type": "ListItem", position: 2, name: "作品", item: `${site.url}#works` },
          { "@type": "ListItem", position: 3, name: work.title, item: pageUrl(repo) },
        ],
      },
    ],
  };

  return (
    <>
      <SiteNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <main id="top">
        <section className="wd-hero">
          <div className="wrap">
            <nav aria-label="パンくずリスト" className="crumbs in1">
              <ol>
                <li><a href={`${base}/`}>ホーム</a></li>
                <li><a href={`${base}/#works`}>作品</a></li>
                <li aria-current="page">{work.title}</li>
              </ol>
            </nav>
            <p className="label in1">{work.cats.join(" / ")}</p>
            <h1 className="in2">{work.title}</h1>
            <p className="lead in3">{work.summary}</p>
            <div className="actions in3">
              {work.demo && <a className="btn blue" href={work.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>↗</span></a>}
              <a className={work.demo ? "btn" : "btn primary"} href={work.github} target="_blank" rel="noopener noreferrer">GitHub でソースを見る <span aria-hidden>↗</span></a>
            </div>
            <ul className="tags in3" aria-label="使っている技術">{work.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            {main && (
              <div className="wd-stage in4">
                <Frame shot={main} label={work.repo} sizes="(max-width: 1100px) 100vw, 980px" priority />
              </div>
            )}
          </div>
        </section>

        <Sec id="h-problem" label="課題" title="どんな困りごとを解決するか" alt>
          <div className="split">
            <p className="lead2">{d.lead}</p>
            {d.problems.length > 0 && <ul className="qlist">{d.problems.map((p) => <li key={p}>{p}</li>)}</ul>}
          </div>
        </Sec>

        {rest.length > 0 && (
          <Sec id="h-shots" label="画面" title="実際の画面" dark>
            <div className="gallery">
              {rest.map((s) => (
                <figure key={s.src}>
                  <div className={s.phone ? "pcell" : undefined}>
                    <Frame shot={s} label={work.repo} sizes="(max-width: 900px) 100vw, 560px" />
                  </div>
                  <figcaption>{s.alt}</figcaption>
                </figure>
              ))}
            </div>
          </Sec>
        )}

        <Sec id="h-features" label="機能" title="主な機能">
          <ul className="feat">{d.features.map((x) => <li key={x}>{x}</li>)}</ul>
        </Sec>

        <Sec id="h-tech" label="技術" title="使っている技術とその理由" alt>
          <dl className="techs">
            {d.tech.map((t) => (
              <div key={t.name}>
                <dt>{t.name}</dt>
                <dd>{t.why}</dd>
              </div>
            ))}
          </dl>
        </Sec>

        <Sec id="h-quality" label="品質" title="品質と制作の記録">
          <div className="qgrid">
            <div className="stat">
              {work.build?.tests != null ? <><b>{work.build.tests}<small>件</small></b><span>自動テスト(README の記載)</span></> : <><b>MIT</b><span>ライセンス</span></>}
            </div>
            <div>
              {d.quality.length > 0 && <ul className="checks">{d.quality.map((q) => <li key={q}>{q}</li>)}</ul>}
              {d.notes.length > 0 && (
                <>
                  <h3 style={{ marginTop: 22 }}>できていないこと・注意点</h3>
                  <ul className="notes">{d.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                </>
              )}
              <h3 style={{ marginTop: 22 }}>制作の記録</h3>
              <ul className="rec muted">
                <li>個人制作(作者: {site.name})。設計・実装に Claude Code(AI)を使っています。</li>
                <li>ライセンス: MIT。ソースコードは <a href={work.github} target="_blank" rel="noopener noreferrer">GitHub</a> で公開しています。</li>
                <li>このページの内容は、作品の README の記載に基づきます。サンプルデータはすべて架空です。</li>
              </ul>
            </div>
          </div>
        </Sec>

        <section className="sec alt" aria-labelledby="h-contact">
          <div className="wrap">
            <div className="cta-box">
              <h2 id="h-contact">似たものを作りたい方へ</h2>
              <p>「{work.title}」のようなものを作りたい、自社向けに作り変えたい、などのご相談は、以下のサービス上の「Suno12」宛にメッセージをお送りください。</p>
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

        <nav className="wrap pager" aria-label="ほかの作品">
          <a className="pv" href={`${base}/works/${prev.repo}/`}><span>← 前の作品</span><b>{prev.title}</b></a>
          <a className="btn back" href={`${base}/#works`}>作品一覧へ戻る</a>
          <a className="nx" href={`${base}/works/${next.repo}/`}><span>次の作品 →</span><b>{next.title}</b></a>
        </nav>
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
