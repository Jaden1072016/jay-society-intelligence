type Props = { className?: string; withText?: boolean };

// The mark: a rising signal line inside a rounded tile, ending in a node.
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#10161f" stroke="#2c3846" />
      <path
        d="M7 21.5 L12.5 16 L16.5 19 L24 10.5"
        fill="none"
        stroke="#5fd3bc"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="10.5" r="2.6" fill="#e9b36a" />
    </svg>
  );
}

export function Logo({ className = "", withText = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      {withText && (
        <span className="font-display text-[1.05rem] leading-none tracking-[-0.02em]">
          <span className="font-semibold text-ink">Jay Society</span>{" "}
          <span className="font-normal text-soft">Intelligence</span>
        </span>
      )}
    </span>
  );
}
