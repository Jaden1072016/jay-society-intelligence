// Central site configuration. Public values only: never put secrets here.

export const site = {
  name: "Jay Society Intelligence",
  shortName: "JSI",
  description:
    "Jay Society Intelligence is an organic social media analytics and creator intelligence platform, in development, that helps creators understand their audience and improve organic performance on TikTok.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "jaden1072016@gmail.com",
  operator: "Jaden Malone",
  jurisdiction: "South Carolina, United States",
  legalUpdated: "December 10, 2026",
};

export const nav = [
  { href: "/features", label: "Features" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export type Status = "available" | "development" | "planned";

export type Feature = {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  status: Status;
  dataSource: string;
};

// Every product capability is in development. Nothing here is live yet.
export const features: Feature[] = [
  {
    slug: "keyword-research",
    title: "Keyword research and TikTok SEO",
    summary: "See which search terms people use to find content in your niche.",
    detail:
      "Track search terms related to your topics, how interest in them changes over time, and how your captions and on-screen text line up with them.",
    status: "development",
    dataSource: "Authorized TikTok discovery and search data, where access is granted",
  },
  {
    slug: "hashtags",
    title: "Trending hashtag discovery",
    summary: "Find hashtags that are rising in your category, not just the biggest ones.",
    detail:
      "Separate broad tags that rarely help from specific tags gaining momentum in your niche, with history so you can tell a spike from a trend.",
    status: "development",
    dataSource: "Authorized TikTok discovery data",
  },
  {
    slug: "audience",
    title: "Audience demographics and behavior",
    summary: "Understand who watches you and when they are active.",
    detail:
      "Aggregated audience views such as regions, age ranges and activity patterns, shown only for accounts you connect and only from data TikTok makes available.",
    status: "planned",
    dataSource: "Authorized account and audience analytics APIs",
  },
  {
    slug: "posting-times",
    title: "Posting time recommendations",
    summary: "Get suggested posting windows based on when your audience is online.",
    detail:
      "Recommendations combine your audience activity with how your past posts performed at different times, and they explain the reasoning behind each window.",
    status: "planned",
    dataSource: "Your connected account analytics",
  },
  {
    slug: "video-analytics",
    title: "Organic video performance analytics",
    summary: "Views, watch time, retention and engagement for each video in one place.",
    detail:
      "Compare videos side by side, spot where viewers drop off, and see which formats and topics hold attention for your audience.",
    status: "development",
    dataSource: "Your connected account analytics",
  },
  {
    slug: "music-content",
    title: "Trending music and content discovery",
    summary: "Spot sounds and formats picking up in your space.",
    detail:
      "Follow sounds and content formats as they gain traction, so you can decide early whether a trend fits your channel.",
    status: "planned",
    dataSource: "Authorized TikTok discovery data",
  },
  {
    slug: "benchmarking",
    title: "Creator and industry benchmarking",
    summary: "Measure your results against creators and categories like yours.",
    detail:
      "Benchmarks use publicly available, aggregated metrics so you can judge performance against realistic peers instead of the biggest accounts on the platform.",
    status: "planned",
    dataSource: "Public, aggregated metrics available through authorized APIs",
  },
  {
    slug: "ai-optimization",
    title: "AI video and content optimization",
    summary: "Feedback on hooks, captions, length and structure before you post.",
    detail:
      "AI review of your drafts and past videos, grounded in your own performance history, with suggestions you can accept or ignore.",
    status: "development",
    dataSource: "Content you choose to upload or connect",
  },
  {
    slug: "history",
    title: "Historical performance tracking",
    summary: "Keep a long-term record of how your account grows and changes.",
    detail:
      "Store snapshots of your metrics over time so you can see what changed after a new series, format or posting schedule.",
    status: "planned",
    dataSource: "Your connected account analytics",
  },
  {
    slug: "strategy",
    title: "Content strategy recommendations",
    summary: "A weekly plan built from what is working for you and your niche.",
    detail:
      "Turns your analytics, trend signals and benchmarks into clear next steps: what to make more of, what to test, and what to drop.",
    status: "planned",
    dataSource: "Combined insights from the features above",
  },
  {
    slug: "classification",
    title: "Audience interest and content classification",
    summary: "Research what topics your audience cares about.",
    detail:
      "Groups your videos and related content by topic and format so you can see which themes your audience responds to.",
    status: "planned",
    dataSource: "Your content and authorized discovery data",
  },
];

export const apis = [
  {
    name: "Organic API",
    use: "Reading performance data for organic content on accounts that users connect and authorize.",
  },
  {
    name: "Accounts API",
    use: "Connecting a creator's account through OAuth and reading the account details and analytics they approve.",
  },
  {
    name: "Discovery API",
    use: "Researching trending hashtags, sounds, keywords and creators for discovery and benchmarking features.",
  },
  {
    name: "TikTok Social MCP",
    use: "Giving the platform's AI features structured, permissioned access to the same authorized data, if this access is offered to us.",
  },
  {
    name: "Audience analytics APIs",
    use: "Aggregated audience demographics and activity, where TikTok makes these available for connected accounts.",
  },
];
