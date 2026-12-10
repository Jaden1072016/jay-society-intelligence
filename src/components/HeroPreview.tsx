// Illustrative product preview. Contains no real data and no metrics.
const curve =
  "M0 230 C 60 226, 110 214, 160 208 S 250 196, 300 170 S 380 150, 430 160 S 520 120, 570 96 S 660 70, 720 82 S 820 46, 900 34";

const notes = [
  { x: 300, y: 170, label: "Posted in suggested window", delay: "1.4s", tone: "#5fd3bc" },
  { x: 570, y: 96, label: "Rising hashtag added", delay: "1.9s", tone: "#8ea6ff" },
  { x: 900, y: 34, label: "Format repeated from top video", delay: "2.4s", tone: "#e9b36a" },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function HeroPreview() {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_40px_120px_-40px_rgba(95,211,188,0.18)]">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="text-sm font-medium text-ink">Organic performance</span>
          <span className="hidden text-sm text-muted sm:inline">Last 7 days</span>
        </div>
        <span className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs text-muted">
          Illustrative preview, not real data
        </span>
      </div>

      <div className="grid md:grid-cols-[1fr_260px]">
        <div className="relative px-3 pb-4 pt-6 sm:px-6">
          <svg
            viewBox="0 0 960 270"
            className="h-auto w-full"
            role="img"
            aria-label="Sample chart showing organic views rising over a week, annotated with the actions that preceded each rise"
          >
            <defs>
              <linearGradient id="fillGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#5fd3bc" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#5fd3bc" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[60, 120, 180, 240].map((y) => (
              <line key={y} x1="0" x2="960" y1={y} y2={y} stroke="#1f2935" strokeDasharray="3 6" />
            ))}
            <path d={`${curve} L 900 270 L 0 270 Z`} fill="url(#fillGrad)" className="curve-fill" />
            <path
              d={curve}
              fill="none"
              stroke="#5fd3bc"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="curve-draw"
            />
            {notes.map((n, i) => (
              <g key={n.label} className="curve-note" style={{ animationDelay: n.delay }}>
                <circle cx={n.x} cy={n.y} r="10" fill={n.tone} opacity="0.15" />
                <circle cx={n.x} cy={n.y} r="4.5" fill={n.tone} />
                <g
                  transform={`translate(${i === 2 ? n.x - 262 : n.x + 14}, ${n.y + (i === 0 ? 18 : 14)})`}
                  className="hidden sm:block"
                >
                  <rect width={n.label.length * 7.4 + 22} height="28" rx="7" fill="#151c27" stroke="#2c3846" />
                  <text x="11" y="18.5" fill="#e8edf3" fontSize="13" fontFamily="var(--font-sans)">
                    {n.label}
                  </text>
                </g>
              </g>
            ))}
          </svg>
          <div className="mt-2 flex justify-between px-1 text-xs text-muted" aria-hidden="true">
            {days.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </div>

        <figcaption className="border-t border-line p-5 md:border-l md:border-t-0">
          <p className="text-sm font-medium text-ink">What changed this week</p>
          <ul className="mt-4 space-y-4 text-sm">
            {notes.map((n) => (
              <li key={n.label} className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: n.tone }} />
                <span className="leading-snug text-soft">{n.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            The goal: connect each change in performance to something you did, so you know what to repeat.
          </p>
        </figcaption>
      </div>
    </figure>
  );
}
