import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Jay Society Intelligence, covering account access, acceptable use, TikTok platform compliance and the in-development status of the service.",
  alternates: { canonical: "/terms" },
};

const toc = [
  { id: "agreement", label: "Agreement" },
  { id: "status", label: "Service status" },
  { id: "eligibility", label: "Eligibility" },
  { id: "account-access", label: "Account access" },
  { id: "tiktok", label: "TikTok compliance" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "content", label: "Your content" },
  { id: "ai", label: "AI suggestions" },
  { id: "termination", label: "Disconnection and termination" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "liability", label: "Limitation of liability" },
  { id: "law", label: "Governing law" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function TermsPage() {
  const mail = <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>;
  return (
    <LegalPage
      title="Terms of Service"
      updated={site.legalUpdated}
      toc={toc}
      summary={
        <p>
          <strong className="text-ink">In short:</strong> {site.name} is an analytics tool in development. You
          connect your own TikTok account with permission, you stay in control and can disconnect at any time, and
          you may not use the service to manipulate TikTok or break its rules.
        </p>
      }
    >
      <h2 id="agreement">Agreement</h2>
      <p>
        These terms govern your use of the {site.name} website and application (the &quot;Service&quot;),
        operated by {site.operator} in {site.jurisdiction}. By using the Service you agree to these terms and to
        our <Link href="/privacy">Privacy Policy</Link>. If you do not agree, do not use the Service.
      </p>

      <h2 id="status">Service status</h2>
      <p>
        The Service is in development. Features described on this website are planned or under construction
        unless clearly labeled as available. Early access versions may be incomplete, change without notice, or be
        withdrawn. {site.name} has not been approved for TikTok API access and is not an official TikTok partner.
        Features that depend on TikTok APIs will only launch if that access is granted.
      </p>

      <h2 id="eligibility">Eligibility</h2>
      <p>
        You must be at least 18 years old, or the age of majority where you live, and able to form a binding
        contract. If you use the Service for a business or another person, you confirm you are authorized to
        accept these terms for them.
      </p>

      <h2 id="account-access">Authorized account access</h2>
      <ul>
        <li>You may only connect TikTok accounts that you own or are authorized to manage.</li>
        <li>
          Connection uses TikTok&apos;s OAuth authorization. You choose which permissions to grant, and we only
          access data within those permissions.
        </li>
        <li>We will never ask for your TikTok password. Do not share it with us or anyone claiming to be us.</li>
        <li>You are responsible for activity under your {site.name} account and for keeping your login secure.</li>
      </ul>

      <h2 id="tiktok">TikTok platform compliance</h2>
      <p>
        Your use of TikTok remains subject to TikTok&apos;s own Terms of Service and Community Guidelines. Our use
        of TikTok data is subject to TikTok&apos;s Developer Terms of Service and API policies, and we will
        operate the Service within them. If TikTok changes or withdraws API access, we may need to change or
        remove features without notice.
      </p>

      <h2 id="acceptable-use">Acceptable use</h2>
      <p>You agree not to use the Service, or attempt to use it, to:</p>
      <ul>
        <li>Generate artificial engagement, including fake views, likes, comments, shares or follows</li>
        <li>Buy, sell or create fake followers or accounts</li>
        <li>Automate likes, follows, comments, messages or other interactions on TikTok</li>
        <li>Manipulate, inflate or misrepresent platform metrics or rankings</li>
        <li>Access accounts or data you are not authorized to access</li>
        <li>Scrape, harvest or resell data obtained through the Service</li>
        <li>Spam, harass, impersonate or deceive others</li>
        <li>Violate TikTok&apos;s policies, any law, or the rights of others</li>
        <li>Reverse engineer, overload or interfere with the Service or its security</li>
      </ul>
      <p>The Service does not offer any of these capabilities, and we will suspend accounts that try to misuse it.</p>

      <h2 id="content">Your content and data</h2>
      <p>
        You keep all rights to your content and data. You give us a limited permission to process it only to
        provide the Service to you, as described in the Privacy Policy. We do not claim ownership of your videos,
        captions or analytics.
      </p>

      <h2 id="ai">AI suggestions</h2>
      <p>
        AI-generated recommendations are suggestions, not guarantees. They can be wrong or incomplete. You decide
        what to publish and are responsible for making sure your content follows TikTok&apos;s rules and the law.
        We do not promise any specific growth, reach or results.
      </p>

      <h2 id="termination">Disconnection and termination</h2>
      <p>
        You can disconnect your TikTok account or stop using the Service at any time. Disconnecting revokes our
        access and starts deletion of your TikTok-sourced data as described in the{" "}
        <Link href="/privacy#retention">Privacy Policy</Link>. You can request full deletion at any time by
        emailing {mail}.
      </p>
      <p>
        We may suspend or end access if you break these terms, if required by law or by TikTok, or if we stop
        offering the Service. Where practical, we will give notice first.
      </p>

      <h2 id="disclaimers">Disclaimers</h2>
      <p>
        The Service is provided &quot;as is&quot; and &quot;as available&quot;, especially while it is in
        development. To the extent permitted by law, we disclaim all warranties, express or implied, including
        merchantability, fitness for a particular purpose and non-infringement. Analytics depend on data provided
        by third parties and may be delayed or inaccurate.
      </p>

      <h2 id="liability">Limitation of liability</h2>
      <p>
        To the extent permitted by law, we are not liable for indirect, incidental, special, consequential or
        punitive damages, or for lost profits, revenue, followers or data. Our total liability for any claim
        related to the Service is limited to the greater of the amount you paid us in the 12 months before the
        claim or 50 US dollars.
      </p>

      <h2 id="law">Governing law</h2>
      <p>
        These terms are governed by the laws of the State of South Carolina, United States, without regard to
        conflict of law rules, except where the law of your country of residence requires otherwise.
      </p>

      <h2 id="changes">Changes to these terms</h2>
      <p>
        We may update these terms as the Service develops. The date at the top shows the latest version. If we
        make material changes, we will notify users before they take effect. Continuing to use the Service after
        that means you accept the updated terms.
      </p>

      <h2 id="contact">Contact</h2>
      <p>Questions about these terms: {mail}.</p>
    </LegalPage>
  );
}
