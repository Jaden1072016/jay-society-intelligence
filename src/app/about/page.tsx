import type { Metadata } from "next";
import { Container, PageHeader, ButtonLink } from "@/components/ui";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Jay Society Intelligence exists, who it is for, and an honest look at what is available today versus what is still in development.",
  alternates: { canonical: "/about" },
};

const today = [
  "This website, describing the product and its planned features",
  "An early access list you can join by email",
  "Published Privacy Policy and Terms of Service",
];

const building = [
  "TikTok OAuth account connection (built, switched off until API access is approved)",
  "Organic video performance analytics",
  "Keyword, hashtag and trend research",
  "AI feedback on hooks, captions and structure",
];

const later = [
  "Audience demographics and posting time recommendations",
  "Creator and industry benchmarking",
  "Long-term history and weekly strategy recommendations",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Analytics that help creators make better decisions"
        intro="Jay Society Intelligence started from a creator's problem: native analytics show what happened, but rarely why, and almost never what to do next."
      />

      <section>
        <Container className="grid gap-12 py-16 sm:py-20 md:grid-cols-2 md:gap-20">
          <div className="space-y-5 text-lg leading-relaxed text-soft">
            <p>
              The project grew out of Jay Society, a creator brand that streams and posts short-form video across
              TikTok, YouTube, Twitch and Instagram. Running that channel meant spending hours comparing posts,
              guessing at posting times and chasing hashtags that did nothing.
            </p>
            <p>
              Jay Society Intelligence is the tool we wanted for that work. It is meant for independent creators and
              small creator teams who take organic growth seriously and want answers grounded in their own data.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.01em]">What we believe</h2>
            <dl className="mt-6 space-y-6">
              <div>
                <dt className="font-semibold text-ink">Organic growth over shortcuts</dt>
                <dd className="mt-1 leading-relaxed text-soft">
                  Real audiences come from better content. We will never offer artificial engagement or fake
                  followers.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Creators own their data</dt>
                <dd className="mt-1 leading-relaxed text-soft">
                  Access requires your permission, stays within what you approve, and can be revoked at any time.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Explain, then recommend</dt>
                <dd className="mt-1 leading-relaxed text-soft">
                  Every suggestion should show the evidence behind it so you can decide for yourself.
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section id="status" className="scroll-mt-20 border-t border-line bg-panel/50">
        <Container className="py-20">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">Where things stand</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-soft">
            The product is early. Here is exactly what exists today and what does not.
          </p>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              { status: "available" as const, items: today },
              { status: "development" as const, items: building },
              { status: "planned" as const, items: later },
            ].map((col) => (
              <div key={col.status}>
                <StatusBadge status={col.status} />
                <ul className="mt-5 space-y-3">
                  {col.items.map((i) => (
                    <li key={i} className="border-b border-line pb-3 leading-relaxed text-soft">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-3xl text-sm leading-relaxed text-muted">
            Jay Society Intelligence has not been approved for TikTok API access and is not affiliated with,
            endorsed by, or a partner of TikTok or ByteDance.
          </p>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <p className="max-w-lg text-lg text-soft">Questions about the project, or want to help test it?</p>
          <ButtonLink href="/contact">Contact us</ButtonLink>
        </Container>
      </section>
    </>
  );
}
