import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contacts, site } from "@/lib/config";
import { getWorks, type Work } from "@/lib/works";
import { getDetail, relatedDemo } from "@/lib/details";
import SiteNav from "@/components/SiteNav";
import Motion from "@/components/Motion";
import Frame from "@/components/Frame";
import VideoPlayer from "@/components/VideoPlayer";
import BeforeAfter from "@/components/BeforeAfter";
import { getVideo } from "@/lib/videos";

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

function Sec({ id, label, title, dark = false, children }: { id: string; label: string; title: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <section className={dark ? "dark-sec pad" : "light-sec"} aria-labelledby={id}>
      <div className="wrap">
        <div className="head flat" data-reveal style={{ padding: 0, margin: "0 0 36px" }}>
          <p className={dark ? "eyebrow" : "eyebrow dk"}>{label}</p>
          <h2 id={id}>{title}</h2>
        </div>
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
  const video = getVideo(repo);
  const rel = relatedDemo[repo] ? works.find((x) => x.repo === relatedDemo[repo]) : undefined;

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
        license: `${work.github}/blob/HEAD/LICENSE`,
        author: { "@type": "Person", name: site.name, url: site.url },
        sameAs: [work.github, ...(work.demo ? [work.demo] : [])],
        isPartOf: { "@type": "WebSite", name: "Suno12 Portfolio", url: site.url },
        ...(video
          ? {
              video: {
                "@type": "VideoObject",
                name: `${work.title} の紹介動画`,
                description: work.summary,
                thumbnailUrl: `${site.url}${video.poster.slice(1)}`,
                contentUrl: `${site.url}${video.mp4.slice(1)}`,
                uploadDate: "2026-12-22",
                duration: `PT${Math.round(video.duration)}S`,
              },
            }
          : {}),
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
      <Motion />
      <SiteNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <main id="top">
        <section className="wd-hero">
          <div className="blob b1" aria-hidden /><div className="blob b2" aria-hidden />
          <div className="wrap">
            <nav aria-label="パンくずリスト" className="crumbs">
              <ol>
                <li><a href={`${base}/`}>ホーム</a></li>
                <li><a href={`${base}/#works`}>作品</a></li>
                <li aria-current="page">{work.title}</li>
              </ol>
            </nav>
            <p className="eyebrow">{work.cats.join(" / ")}</p>
            <h1>{work.title}</h1>
            <p className="lead">{work.summary}</p>
            <div className="cta">
              {work.demo && <a className="btn big primary" href={work.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>↗</span></a>}
              <a className="btn big ghost" href={work.github} target="_blank" rel="noopener noreferrer">GitHub でソースを見る <span aria-hidden>↗</span></a>
            </div>
            {rel?.demo && <p className="demo-try">社内文書をもとに答える AI は、こちらで実際に触れます(架空の文書) <a href={rel.demo} target="_blank" rel="noopener noreferrer">デモを見る <span aria-hidden>↗</span></a></p>}
            <ul className="tags" aria-label="使っている技術">{work.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          {main && (
            <div className="wd-stage">
              <Frame shot={main} label={work.repo} sizes="(max-width: 1100px) 100vw, 1000px" priority />
            </div>
          )}
        </section>

        <Sec id="h-problem" label="課題" title="どんな困りごとを解決するか">
          <div className="wd-split">
            <p className="wd-lead" data-reveal>{d.lead}</p>
            {d.problems.length > 0 && (
              <ul className="wd-cards">
                {d.problems.map((p, i) => (
                  <li key={p} data-reveal style={{ transitionDelay: `${i * 80}ms` }}><span className="wd-q" aria-hidden>“</span>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </Sec>

        {d.measure && (
          <Sec id="h-ba" label="Before / After" title="動かして測った結果(架空のデータ)">
            <BeforeAfter m={d.measure} />
          </Sec>
        )}

        {(rest.length > 0 || video) && (
          <Sec id="h-shots" label="画面" title="実際の画面" dark>
            {video && (
              <div className="wd-video" data-reveal>
                <p className="wd-video-note">紹介動画(約 {Math.round(video.duration)} 秒・実際に動かした画面と字幕。再生すると BGM が流れます)</p>
                <VideoPlayer video={video} label={`${work.title} の紹介動画`} />
              </div>
            )}
            {rest.length > 0 && <div className="wd-gallery">
              {rest.map((s) => (
                <figure key={s.src} data-reveal>
                  <Frame shot={s} label={work.repo} sizes="(max-width: 900px) 100vw, 520px" />
                  <figcaption>{s.alt}</figcaption>
                </figure>
              ))}
            </div>}
          </Sec>
        )}

        <Sec id="h-features" label="機能" title="主な機能">
          <ul className="wd-features">{d.features.map((x) => <li key={x} data-reveal>{x}</li>)}</ul>
        </Sec>

        <Sec id="h-tech" label="技術" title="使っている技術とその理由" dark>
          <dl className="wd-tech-list">
            {d.tech.map((t) => (
              <div key={t.name} data-reveal>
                <dt>{t.name}</dt>
                <dd>{t.why}</dd>
              </div>
            ))}
          </dl>
        </Sec>

        <Sec id="h-quality" label="品質" title="品質と制作の記録">
          <div className="wd-q-grid">
            <div className="wd-stat" data-reveal>
              {work.build?.tests != null ? <><b>{work.build.tests}<small>件</small></b><span>自動テスト(README の記載)</span></> : <><b>閲覧のみ</b><span>ライセンス(無断利用禁止)</span></>}
            </div>
            <div>
              {d.quality.length > 0 && <ul className="wd-checks">{d.quality.map((q) => <li key={q} data-reveal>{q}</li>)}</ul>}
              {d.notes.length > 0 && (
                <>
                  <h3 className="wd-sub">できていないこと・注意点</h3>
                  <ul className="wd-notes">{d.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                </>
              )}
              <h3 className="wd-sub">制作の記録</h3>
              <ul className="wd-rec">
                <li>個人制作(作者: {site.name})。設計・実装に Claude Code(AI)を使っています。</li>
                <li>ライセンス: 閲覧のみ・無断利用禁止。ソースコードは制作実績として <a href={work.github} target="_blank" rel="noopener noreferrer">GitHub</a> で公開しています(複製・改変・業務での利用はできません)。</li>
                <li>このページの内容は、作品の README の記載に基づきます{d.measure ? "(「動かして測った結果」は、上の測り方で測った値です)" : ""}。サンプルデータはすべて架空です。</li>
              </ul>
            </div>
          </div>
        </Sec>

        <section className="contact" aria-labelledby="h-contact">
          <div className="contact-bg" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${base}/photos/bg-contact.webp`} width={1600} height={1067} alt="" loading="lazy" decoding="async" />
          </div>
          <div className="wrap contact-in" data-reveal>
            <p className="eyebrow">ご依頼</p>
            <h2 id="h-contact">似たものを作りたい方へ</h2>
            <p>「{work.title}」のようなものを作りたい、自社向けに作り変えたい、などのご相談は、以下のサービス上の「Suno12」宛にメッセージをお送りください。</p>
            <ul className="channels">
              {contacts.map((c) => (
                <li key={c.name}>
                  {c.url ? <a className="btn big primary" href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a> : <span className="btn big disabled">{c.name}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <nav className="wd-pager" aria-label="ほかの作品">
          <div className="wrapw wd-pager-in">
            <a className="wd-prev" href={`${base}/works/${prev.repo}/`}><span>← 前の作品</span><b>{prev.title}</b></a>
            <a className="wd-back btn ghost" href={`${base}/#works`}>作品一覧へ戻る</a>
            <a className="wd-next" href={`${base}/works/${next.repo}/`}><span>次の作品 →</span><b>{next.title}</b></a>
          </div>
        </nav>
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
