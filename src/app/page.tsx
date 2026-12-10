import Link from "next/link";
import { Container, ButtonLink, DevNotice } from "@/components/ui";
import { HeroPreview } from "@/components/HeroPreview";
import { StatusBadge } from "@/components/StatusBadge";
import { features } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const questions = [
  { q: "What are people in my niche searching for?", slug: "keyword-research" },
  { q: "Which hashtags are actually rising, not just big?", slug: "hashtags" },
  { q: "When is my audience online?", slug: "posting-times" },
  { q: "Where do viewers stop watching my videos?", slug: "video-analytics" },
  { q: "How do I compare with creators my size?", slug: "benchmarking" },
  { q: "What should I make next week?", slug: "strategy" },
];

const commitments = [
  {
    title: "You connect, you control",
    body: "Account data will only be read after you sign in with TikTok and approve specific permissions. You can disconnect at any time.",
  },
  {
    title: "Authorized APIs only",
    body: "We plan to use official TikTok developer APIs under their terms. No scraping of private data, and no use of your login credentials.",
  },
  {
    title: "No artificial engagement",
    body: "The platform will never generate fake followers, automated likes, bot comments or anything else that manipulates platform metrics.",
  },
];

export default function Home() {
  const bySlug = Object.fromEntries(features.map((f) => [f.slug, f]));

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="grid-field pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative pb-20 pt-16 sm:pt-24">
          <Link
            href="/about#status"
            className="inline-flex items-center gap-2 rounded-full border border-plan/30 bg-plan-deep/30 px-3 py-1 text-xs text-plan transition-colors hover:border-plan/60"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-plan" aria-hidden="true" />
            In development. See what is ready and what is planned
          </Link>

          <h1 className="mt-7 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-7xl">
            Know why your TikToks land, and what to post next.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft sm:text-xl">
            Jay Society Intelligence is an organic analytics and creator intelligence platform. It is being built
            to show creators who their audience is, what their niche is searching for, and which of their own
            decisions moved performance.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact#early-access">Join early access</ButtonLink>
            <ButtonLink href="/features" variant="secondary">
              See planned features
            </ButtonLink>
          </div>

          <div className="mt-16">
            <HeroPreview />
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid gap-12 py-20 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-28">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
              Built around the questions creators already ask
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-soft">
              Each feature is designed to answer one practical question with data from your own account and
              your niche. Status shows how far along each one is.
            </p>
            <Link href="/features" className="mt-6 inline-block text-sm font-medium text-live hover:underline">
              Explore all eleven features
            </Link>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {questions.map(({ q, slug }) => {
              const f = bySlug[slug];
              return (
                <li key={slug}>
                  <Link
                    href={`/features#${slug}`}
                    className="group flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <span>
                      <span className="block text-lg text-ink transition-colors group-hover:text-live">{q}</span>
                      <span className="mt-1 block text-sm text-muted">{f.title}</span>
                    </span>
                    <StatusBadge status={f.status} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-panel/50">
        <Container className="py-20 md:py-28">
          <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
            Growth you can trust, because it is real
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {commitments.map((c) => (
              <div key={c.title} className="border-l-2 border-live/50 pl-5">
                <h3 className="text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-soft">{c.body}</p>
              </div>
            ))}
          </div>
          <DevNotice className="mt-14 max-w-3xl" />
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="flex flex-col items-start gap-6 py-20 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em]">Be first to try it</h2>
            <p className="mt-2 max-w-lg text-soft">
              Join the early access list and we will reach out when the first features are ready to test.
            </p>
          </div>
          <ButtonLink href="/contact#early-access">Join early access</ButtonLink>
        </Container>
      </section>
    </>
  );
}
