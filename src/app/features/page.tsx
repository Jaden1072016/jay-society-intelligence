import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader, DevNotice } from "@/components/ui";
import { StatusBadge } from "@/components/StatusBadge";
import { features, apis } from "@/lib/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Planned features for Jay Society Intelligence: TikTok keyword research, hashtag discovery, audience analysis, posting time recommendations, video analytics, benchmarking and AI content optimization.",
  alternates: { canonical: "/features" },
};

const flow = [
  {
    title: "You sign in with TikTok",
    body: "You are sent to TikTok's own login page. We never see or store your TikTok password.",
  },
  {
    title: "You approve specific permissions",
    body: "TikTok shows exactly which data you are sharing. You can decline, and you can revoke access later.",
  },
  {
    title: "We read only what you approved",
    body: "Access tokens are stored encrypted and used only to fetch the analytics you authorized.",
  },
  {
    title: "You disconnect whenever you want",
    body: "Disconnecting stops all data access. You can also ask us to delete everything we hold.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        title="Features"
        intro="Everything Jay Society Intelligence is being built to do. Each feature is labeled with its current status, and none of them are live yet."
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <span className="flex items-center gap-2">
            <StatusBadge status="development" /> being built now
          </span>
          <span className="flex items-center gap-2">
            <StatusBadge status="planned" /> designed, not started
          </span>
        </div>
      </PageHeader>

      <section>
        <Container className="py-16 sm:py-20">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {features.map((f) => (
              <li key={f.slug} id={f.slug} className="scroll-mt-24 bg-night p-6 sm:p-8 md:last:odd:col-span-2">
                <div className="flex flex-col-reverse items-start gap-3 sm:flex-row sm:justify-between">
                  <h2 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">{f.title}</h2>
                  <StatusBadge status={f.status} />
                </div>
                <p className="mt-3 text-ink/90">{f.summary}</p>
                <p className="mt-2 leading-relaxed text-soft">{f.detail}</p>
                <p className="mt-5 text-sm text-muted">
                  <span className="text-soft">Data source:</span> {f.dataSource}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="tiktok-apis" className="scroll-mt-20 border-t border-line bg-panel/50">
        <Container className="py-20 md:py-24">
          <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
            <div>
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">
                TikTok API integration
              </h2>
              <p className="mt-4 leading-relaxed text-soft">
                We intend to build on authorized TikTok developer APIs. We are preparing applications for access.
                None of these APIs have been approved for this project yet, and Jay Society Intelligence is not an
                official TikTok partner.
              </p>
              <p className="mt-4 leading-relaxed text-soft">
                Any feature that depends on an API will launch only if and when that access is granted, and only
                within the scope TikTok allows.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-line">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">TikTok APIs we intend to apply for and how we would use them</caption>
                <thead className="bg-panel-2 text-soft">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium sm:px-5">
                      API
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium sm:px-5">
                      Intended use
                    </th>
                    <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell sm:px-5">
                      Access
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {apis.map((a) => (
                    <tr key={a.name} className="align-top">
                      <th scope="row" className="whitespace-nowrap px-4 py-4 font-medium text-ink sm:px-5">
                        {a.name}
                      </th>
                      <td className="px-4 py-4 leading-relaxed text-soft sm:px-5">
                        {a.use}
                        <span className="mt-2 block text-xs text-plan sm:hidden">Not yet approved</span>
                      </td>
                      <td className="hidden px-4 py-4 sm:table-cell sm:px-5">
                        <span className="whitespace-nowrap text-xs text-plan">Not yet approved</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className="mt-20 font-display text-2xl font-semibold tracking-[-0.01em]">
            How account connection will work
          </h3>
          <p className="mt-2 max-w-2xl text-soft">
            Connecting an account will use TikTok&apos;s OAuth 2.0 authorization. This flow is built into our
            codebase but switched off until access is approved.
          </p>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {flow.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="font-display text-sm font-semibold text-live">Step {i + 1}</span>
                <h4 className="mt-2 font-semibold text-ink">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-16">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.01em]">What we will never build</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-soft">
            Jay Society Intelligence is an analytics and research tool. It will not generate artificial engagement,
            sell or create fake followers, automate likes, comments or follows, or do anything else designed to
            manipulate platform metrics. Read the full rules in our{" "}
            <Link href="/terms#acceptable-use" className="text-live underline underline-offset-4">
              Terms of Service
            </Link>
            .
          </p>
          <DevNotice className="mt-10 max-w-3xl" />
        </Container>
      </section>
    </>
  );
}
