import type { Work } from "@/lib/works";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const palette = {
  vba: { a: "#107c41", b: "#0b5a2f" },
  python: { a: "#2b6cb0", b: "#1e4a80" },
  web: { a: "#6d5bd0", b: "#4a3ba3" },
  ai: { a: "#c2693a", b: "#8f4620" },
} as const;

function Glyph({ kind }: { kind: Work["kind"] }) {
  const s = { fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (kind === "vba")
    return (
      <g {...s}>
        <rect x="120" y="50" width="160" height="100" rx="8" />
        <path d="M120 80h160M120 110h160M173 50v100M227 50v100" />
        <path d="M140 170l20 14 40-24" stroke="#bdf3d2" />
      </g>
    );
  if (kind === "python")
    return (
      <g {...s}>
        <rect x="110" y="50" width="180" height="110" rx="10" />
        <path d="M110 76h180" />
        <path d="M135 105l22 14-22 14M175 135h40" />
      </g>
    );
  if (kind === "ai")
    return (
      <g {...s}>
        <path d="M130 70h140a10 10 0 0110 10v60a10 10 0 01-10 10h-80l-30 24v-24h-30a10 10 0 01-10-10V80a10 10 0 0110-10z" transform="translate(-10 -4)" />
        <path d="M175 100l10 10-10 10M205 120h20" />
      </g>
    );
  return (
    <g {...s}>
      <rect x="105" y="45" width="190" height="120" rx="10" />
      <path d="M105 72h190" />
      <rect x="125" y="88" width="60" height="55" rx="4" />
      <path d="M205 92h70M205 112h70M205 132h45" />
    </g>
  );
}

export default function Thumb({ work }: { work: Work }) {
  if (work.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="thumb" src={`${base}/${work.image}`} alt={`${work.title} のスクリーンショット`} loading="lazy" />;
  }
  const c = palette[work.kind];
  const id = `g-${work.repo}`;
  return (
    <svg className="thumb" viewBox="0 0 400 225" role="img" aria-label={`${work.title} のイメージ図`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c.a} />
          <stop offset="1" stopColor={c.b} />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill={`url(#${id})`} />
      <Glyph kind={work.kind} />
    </svg>
  );
}
