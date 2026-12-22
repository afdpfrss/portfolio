import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contacts, site } from "@/lib/config";
import { getWorks, type Work } from "@/lib/works";
import { getDetail, type Shot } from "@/lib/details";
import SiteNav from "@/components/SiteNav";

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

function Img({ shot, sizes, priority = false }: { shot: Shot; sizes: string; priority?: boolean }) {
  const srcSet = shot.small ? `${base}/${shot.small.src} ${shot.small.w}w, ${base}/${shot.src} ${shot.w}w` : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}/${shot.src}`}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={shot.w}
      height={shot.h}
      alt={shot.alt}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

function Sec({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="sec" aria-labelledby={id}>
      <div className="wrap">
        <div className="sec-head"><h2 id={id}>{title}</h2></div>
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
        <section className="wd-head">
          <div className="wrap">
            <nav aria-label="パンくずリスト" className="crumbs">
              <ol>
                <li><a href={`${base}/`}>ホーム</a></li>
                <li><a href={`${base}/#works`}>作品</a></li>
                <li aria-current="page">{work.title}</li>
              </ol>
            </nav>
            <p className="cats">{work.cats.join(" / ")}</p>
            <h1>{work.title}</h1>
            <p className="lead">{work.summary}</p>
            <div className="actions">
              {work.demo && <a className="btn primary" href={work.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>↗</span></a>}
              <a className="btn" href={work.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden>↗</span></a>
            </div>
            <ul className="tags" aria-label="使っている技術">{work.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            {main && (
              <figure className="shot wd-main">
                <div className="frame"><Img shot={main} sizes="(max-width: 1100px) 100vw, 1040px" priority /></div>
                <figcaption>{main.alt}</figcaption>
              </figure>
            )}
          </div>
        </section>

        <Sec id="h-problem" title="どんな困りごとを解決するか">
          <p>{d.lead}</p>
          {d.problems.length > 0 && (
            <>
              <h3>こんなご依頼に</h3>
              <ul className="plain">{d.problems.map((p) => <li key={p}>{p}</li>)}</ul>
            </>
          )}
        </Sec>

        <Sec id="h-features" title="主な機能">
          <ul className="plain">{d.features.map((x) => <li key={x}>{x}</li>)}</ul>
        </Sec>

        {rest.length > 0 && (
          <Sec id="h-shots" title="画面">
            <div className="gallery">
              {rest.map((s) => (
                <figure className="shot" key={s.src}>
                  <div className="frame"><Img shot={s} sizes="(max-width: 820px) 100vw, 520px" /></div>
                  <figcaption>{s.alt}</figcaption>
                </figure>
              ))}
            </div>
          </Sec>
        )}

        <Sec id="h-tech" title="使っている技術とその理由">
          <dl className="techs">
            {d.tech.map((t) => (
              <div key={t.name}>
                <dt>{t.name}</dt>
                <dd>{t.why}</dd>
              </div>
            ))}
          </dl>
        </Sec>

        <Sec id="h-quality" title="品質">
          {d.quality.length > 0 && <ul className="checks">{d.quality.map((q) => <li key={q}>{q}</li>)}</ul>}
          {d.notes.length > 0 && (
            <>
              <h3 style={{ marginTop: 20 }}>できていないこと・注意点</h3>
              <ul className="notes">{d.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            </>
          )}
        </Sec>

        <Sec id="h-record" title="制作の記録">
          <ul className="plain">
            <li>個人制作(作者: {site.name})。設計・実装に Claude Code(AI)を使っています。</li>
            {work.build?.tests != null && <li>自動テスト {work.build.tests} 件</li>}
            <li>ライセンス: MIT。ソースコードは <a href={work.github} target="_blank" rel="noopener noreferrer">GitHub</a> で公開しています。</li>
            <li>このページの内容は、作品の README の記載に基づきます。サンプルデータはすべて架空です。</li>
          </ul>
        </Sec>

        <Sec id="h-contact" title="似たものを作りたい方へ">
          <div className="box">
            <p>「{work.title}」のようなものを作りたい、自社向けに作り変えたい、などのご相談は、以下のサービス上の「Suno12」宛にメッセージをお送りください。</p>
            <ul className="channels">
              {contacts.map((c) => (
                <li key={c.name}>
                  {c.url ? <a className="btn primary" href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a> : <span className="btn disabled">{c.name}</span>}
                </li>
              ))}
            </ul>
          </div>
        </Sec>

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
