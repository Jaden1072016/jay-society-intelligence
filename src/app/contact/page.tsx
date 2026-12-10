import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Jay Society Intelligence for early access, privacy and data deletion requests, or questions about the platform.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        intro="Ask a question, request early access, or send a privacy request. We usually reply within two business days."
      />
      <section>
        <Container className="grid gap-14 py-16 sm:py-20 md:grid-cols-[1.2fr_0.8fr] md:gap-20">
          <div id="early-access" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.01em]">Send a message</h2>
            <p className="mt-2 text-soft">
              For early access, pick that topic and tell us your TikTok handle and niche.
            </p>
            <div className="mt-8">
              <ContactForm email={site.contactEmail} />
            </div>
          </div>

          <aside className="space-y-10 md:border-l md:border-line md:pl-12">
            <div>
              <h2 className="font-semibold text-ink">Email</h2>
              <a
                href={`mailto:${site.contactEmail}`}
                className="mt-2 inline-block break-all text-live underline underline-offset-4"
              >
                {site.contactEmail}
              </a>
            </div>
            <div>
              <h2 className="font-semibold text-ink">Privacy and data deletion</h2>
              <p className="mt-2 text-sm leading-relaxed text-soft">
                To request a copy or deletion of your data, choose &quot;Data deletion or privacy request&quot; and
                send from the email address linked to your account. Details are in our{" "}
                <Link href="/privacy#deletion" className="text-live underline underline-offset-4">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            <div>
              <h2 className="font-semibold text-ink">Disconnecting TikTok</h2>
              <p className="mt-2 text-sm leading-relaxed text-soft">
                Once account connection launches, you will be able to disconnect in your account settings or revoke
                access from TikTok&apos;s app permissions settings.
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
