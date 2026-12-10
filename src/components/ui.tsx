import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function PageHeader({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <Container className="pb-14 pt-16 sm:pb-16 sm:pt-24">
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl">
          {title}
        </h1>
        {intro && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{intro}</div>}
        {children}
      </Container>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-medium transition-colors";
  const cls =
    variant === "primary"
      ? "bg-ink text-night hover:bg-white"
      : "border border-line-strong text-ink hover:border-soft hover:bg-panel";
  return (
    <Link href={href} className={`${base} ${cls}`}>
      {children}
    </Link>
  );
}

/** A plain, honest notice that the product is not live yet. */
export function DevNotice({ className = "" }: { className?: string }) {
  return (
    <div
      role="note"
      className={`flex gap-3 rounded-xl border border-plan/25 bg-plan-deep/25 p-4 text-sm leading-relaxed text-soft ${className}`}
    >
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-plan" aria-hidden="true" />
      <p>
        <span className="font-medium text-plan">The product is in development.</span> Analytics features
        described on this site are not available yet. We have not been approved for TikTok API access and we
        are not an official TikTok partner. No TikTok account data is collected today.
      </p>
    </div>
  );
}
