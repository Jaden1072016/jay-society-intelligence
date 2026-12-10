import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Jay Society Intelligence handles data today and how it will handle TikTok account data, OAuth access, retention, disconnection and deletion requests.",
  alternates: { canonical: "/privacy" },
};

const toc = [
  { id: "who-we-are", label: "Who we are" },
  { id: "current", label: "What we collect today" },
  { id: "tiktok-data", label: "TikTok data (planned)" },
  { id: "use", label: "How we use data" },
  { id: "never", label: "What we never do" },
  { id: "sharing", label: "Sharing" },
  { id: "retention", label: "Data retention" },
  { id: "disconnect", label: "Disconnecting" },
  { id: "deletion", label: "Deletion requests" },
  { id: "security", label: "Security" },
  { id: "rights", label: "Your rights" },
  { id: "children", label: "Children" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPage() {
  const mail = <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>;
  return (
    <LegalPage
      title="Privacy Policy"
      updated={site.legalUpdated}
      toc={toc}
      summary={
        <p>
          <strong className="text-ink">In short:</strong> the product is in development. Today this website does
          not use accounts, cookies for tracking, or analytics, and it does not collect TikTok data. When account
          connection launches, we will only access TikTok data you approve through TikTok&apos;s official OAuth
          login, use it only to show you your own analytics and insights, never sell it, and delete it when you
          disconnect or ask us to.
        </p>
      }
    >
      <h2 id="who-we-are">Who we are</h2>
      <p>
        {site.name} (&quot;we&quot;, &quot;us&quot;) is an independent software project operated by {site.operator}{" "}
        in {site.jurisdiction}. It is an organic social media analytics and creator intelligence platform that is
        currently in development. This policy covers this website and the {site.name} application.
      </p>
      <p>
        {site.name} is not affiliated with, endorsed by, or a partner of TikTok or ByteDance.
      </p>

      <h2 id="current">What we collect today</h2>
      <p>The application is not live yet. On this website today:</p>
      <ul>
        <li>
          <strong>No accounts and no TikTok data.</strong> There is no sign-up and no TikTok account connection is
          active.
        </li>
        <li>
          <strong>Messages you send us.</strong> The contact form opens your own email app. If you email us, we
          receive your name, email address and whatever you write, and we use it only to reply and to manage the
          early access list.
        </li>
        <li>
          <strong>Basic server logs.</strong> Our hosting provider (Railway) automatically records technical request
          data such as IP address, browser type, requested page and time, for security and reliability.
        </li>
        <li>
          <strong>No tracking.</strong> We do not use advertising cookies, third-party analytics or tracking pixels.
        </li>
      </ul>

      <h2 id="tiktok-data">TikTok data we plan to access</h2>
      <p>
        We intend to apply for access to authorized TikTok developer APIs. If access is approved, and only after
        you choose to connect your account, we may receive the following, limited to the permissions (scopes) you
        approve on TikTok&apos;s consent screen:
      </p>
      <ul>
        <li>Basic profile information, such as your display name, avatar and account identifier</li>
        <li>Account-level statistics, such as follower and engagement counts</li>
        <li>Information about your public videos and their organic performance metrics</li>
        <li>Aggregated audience insights, such as regions, age ranges and activity times, where TikTok provides them</li>
        <li>Public discovery data, such as trending hashtags, sounds and keywords, which is not tied to you</li>
      </ul>
      <h3>OAuth authentication</h3>
      <p>
        Account connection uses TikTok&apos;s OAuth 2.0 authorization flow. You log in on TikTok, not on our site,
        so we never see or store your TikTok password. TikTok gives us access tokens limited to the scopes you
        approved. We store those tokens encrypted and use them only to retrieve the data described above.
      </p>

      <h2 id="use">How we use data</h2>
      <ul>
        <li>To show you analytics, benchmarks and recommendations for your own content</li>
        <li>To generate AI-assisted suggestions for your content, based on your data</li>
        <li>To keep a history of your performance so you can track change over time</li>
        <li>To operate, secure and fix the service</li>
        <li>To reply to your messages and manage early access</li>
      </ul>
      <p>
        We use TikTok data only in ways permitted by TikTok&apos;s Developer Terms of Service, API policies and
        the scopes you granted. We will not use it to build profiles of people outside the service or to train
        general-purpose AI models.
      </p>

      <h2 id="never">What we never do</h2>
      <ul>
        <li>We never sell your personal data or TikTok data.</li>
        <li>We never post, comment, like, follow or message on your behalf.</li>
        <li>We never generate artificial engagement, fake followers, automated likes or any activity that manipulates platform metrics.</li>
        <li>We never ask for your TikTok password.</li>
      </ul>

      <h2 id="sharing">Sharing</h2>
      <p>We share data only with service providers that help us run the platform, under confidentiality obligations:</p>
      <ul>
        <li>Hosting and infrastructure (currently Railway)</li>
        <li>Database and storage providers used to run the service</li>
        <li>AI model providers used to generate content suggestions, limited to the data needed for each request</li>
      </ul>
      <p>
        We may also disclose data if required by law. If the project is transferred to a new operator, this policy
        will continue to apply to data collected under it, and we will notify you first.
      </p>

      <h2 id="retention">Data retention</h2>
      <ul>
        <li>
          <strong>Connected account data</strong> is kept while your account is connected, so we can show history.
        </li>
        <li>
          <strong>Access tokens</strong> are deleted immediately when you disconnect or when they are revoked.
        </li>
        <li>
          <strong>After disconnection</strong>, TikTok-sourced data about your account is deleted within 30 days.
        </li>
        <li>
          <strong>Inactive accounts</strong> with no sign-in for 12 months are deleted, after an email reminder.
        </li>
        <li>
          <strong>Emails</strong> you send us are kept as long as needed to respond and manage early access, then deleted.
        </li>
        <li>
          <strong>Server logs</strong> are kept for a limited period by our hosting provider for security purposes.
        </li>
      </ul>
      <p>We also follow any shorter retention or refresh periods that TikTok requires for API data.</p>

      <h2 id="disconnect">Disconnecting your TikTok account</h2>
      <p>You will be able to disconnect at any time in either of these ways:</p>
      <ul>
        <li>In {site.name}, from your account settings, using the disconnect option</li>
        <li>In the TikTok app, by removing {site.name} from your authorized apps and services</li>
      </ul>
      <p>
        Disconnecting immediately stops all data access and deletes your tokens. Data already collected is then
        deleted as described above.
      </p>

      <h2 id="deletion">Data deletion requests</h2>
      <p>
        You can ask us to delete all data we hold about you at any time, whether or not your account is connected.
        Email {mail} with the subject &quot;Data deletion request&quot;, from the email address linked to your
        account if you have one, and include your TikTok username if you connected one. You can also use the{" "}
        <Link href="/contact">contact form</Link>.
      </p>
      <p>
        We will confirm your request, may ask you to verify that you own the account, and will complete the
        deletion within 30 days, including data held by our service providers. We will tell you when it is done.
      </p>

      <h2 id="security">Security</h2>
      <p>
        We use encryption in transit (HTTPS) and encrypt access tokens at rest. Access to production data is
        limited to what is needed to run the service. No system is perfectly secure, and if a breach affects your
        data we will notify you as required by law.
      </p>

      <h2 id="rights">Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, export or delete your personal
        data, and to object to or restrict certain processing. To use any of these rights, contact {mail}. We will
        not treat you differently for using them.
      </p>

      <h2 id="children">Children</h2>
      <p>
        {site.name} is not directed to children. You must be at least 18 years old, or the age of majority where
        you live, to use the application. We do not knowingly collect data from children, and we will delete it
        if we learn we have.
      </p>

      <h2 id="changes">Changes to this policy</h2>
      <p>
        We will update this policy as the product develops, and especially before any new type of data is
        collected. The date at the top shows the latest version. If we make material changes, we will notify
        connected users before they take effect.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Questions about this policy: {mail}, or use our <Link href="/contact">contact page</Link>.
      </p>
    </LegalPage>
  );
}
