import type { ReactNode } from "react";
import { Container } from "./ui";

export function LegalPage({
  title,
  updated,
  summary,
  toc,
  children,
}: {
  title: string;
  updated: string;
  summary: ReactNode;
  toc: { id: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <>
      <section className="border-b border-line">
        <Container className="pb-12 pt-16 sm:pt-24">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-muted">Last updated {updated}</p>
          <div className="mt-8 max-w-3xl rounded-xl border border-line bg-panel p-5 text-soft leading-relaxed">
            {summary}
          </div>
        </Container>
      </section>
      <Container className="grid py-14 lg:grid-cols-[220px_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="text-sm font-semibold text-ink">On this page</p>
            <ul className="mt-3 space-y-2 text-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-muted hover:text-ink">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <article className="prose-legal max-w-[70ch]">{children}</article>
      </Container>
    </>
  );
}
