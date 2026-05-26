export const navItems = [
  { label: "Product", href: "#product" },
  { label: "Solutions", href: "#solutions" },
  { label: "Templates", href: "/templates" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#resources" },
];

export const heroStats = [
  { value: "1:1", label: "Private reply per matched comment" },
  { value: "0", label: "Scraping or password sharing" },
  { value: "24/7", label: "Queue-backed delivery readiness" },
];

export const trustSignals = [
  "Official Meta API path",
  "No scraping",
  "Encrypted tokens",
  "Rate-limit aware queue",
  "Stripe-backed plans",
  "Shareable reports",
];

export const painPoints = [
  {
    title: "Comment intent disappears fast",
    description:
      "People ask for links, prices, guides, and discount codes while they are already engaged. Manual inbox work misses that timing.",
  },
  {
    title: "Unofficial automation creates risk",
    description:
      "Browser bots and password sharing can break trust. CampaignCue is built around Meta webhooks and private replies.",
  },
  {
    title: "Agencies need proof, not screenshots",
    description:
      "Client campaigns need logs, delivery state, tracked links, and reports that explain what happened after the reel went live.",
  },
];

export const productFeatures = [
  {
    title: "Campaign builder",
    description:
      "Choose an Instagram post or reel, add keywords, write the private reply, and launch a trackable campaign.",
    tone: "cyan",
  },
  {
    title: "Template library",
    description:
      "Start from launch, lead magnet, price reply, waitlist, and creator funnel recipes instead of rebuilding from zero.",
    tone: "rose",
  },
  {
    title: "Tracked links",
    description:
      "Route campaign links through CampaignCue so teams can see clicks, CTR, and campaign response quality.",
    tone: "emerald",
  },
  {
    title: "Live delivery logs",
    description:
      "See sent, queued, skipped, failed, duplicate, and plan-limited replies without guessing what the worker did.",
    tone: "amber",
  },
  {
    title: "Client reports",
    description:
      "Share read-only campaign performance pages with agencies and clients while keeping workspace controls private.",
    tone: "indigo",
  },
  {
    title: "Agency workspaces",
    description:
      "Support multiple Instagram accounts, account selection, member invites, and workflows built for client operators.",
    tone: "slate",
  },
];

export const intelligenceCards = [
  {
    label: "Smart setup",
    title: "Campaign recipes suggest the fastest path",
    description:
      "Use proven structures for lead magnets, product launches, pricing replies, and waitlists, then customize the exact DM.",
  },
  {
    label: "Guardrails",
    title: "Automation stays inside operational limits",
    description:
      "Plan limits, monthly usage, duplicate handling, and rate-limit aware delivery keep campaigns observable.",
  },
  {
    label: "Context",
    title: "Logs make every reply explainable",
    description:
      "Operators can diagnose skipped replies, failed sends, token issues, and tracked-link performance from one place.",
  },
];

export const solutionTabs = [
  {
    id: "agencies",
    label: "Agencies",
    title: "Package comment-to-DM funnels for every client launch",
    description:
      "Run repeatable campaigns across accounts, prove delivery, and send clean client reports without living in Instagram inboxes.",
    replaces: ["Manual inbox checks", "Screenshot reporting", "One-off spreadsheet tracking"],
    metric: "10 accounts on Agency",
  },
  {
    id: "commerce",
    label: "DTC brands",
    title: "Turn product comments into instant buying paths",
    description:
      "Reply to LINK, PRICE, SIZE, DROP, or BUY comments with the right private reply and track link clicks after the send.",
    replaces: ["Delayed link replies", "Missed product intent", "Untracked bio-link traffic"],
    metric: "Tracked CTR by campaign",
  },
  {
    id: "creators",
    label: "Creators",
    title: "Capture attention while a reel is still moving",
    description:
      "Send guides, resources, affiliate links, and waitlist replies automatically when followers comment the right keyword.",
    replaces: ["Pinned-comment clutter", "Manual copy paste", "Lost launch spikes"],
    metric: "100 DMs on Free",
  },
  {
    id: "coaches",
    label: "Coaches",
    title: "Move high-intent comments into qualified conversations",
    description:
      "Use keyword replies for webinars, consult calls, lead magnets, challenges, and price questions without manual triage.",
    replaces: ["Slow follow-up", "Messy lead capture", "Generic autoresponders"],
    metric: "Private reply first",
  },
  {
    id: "local",
    label: "Local teams",
    title: "Reply to service requests before the lead cools down",
    description:
      "Automate replies for menus, bookings, service pages, event details, and promo codes from Instagram comments.",
    replaces: ["After-hours misses", "Repeated FAQs", "Untracked promo comments"],
    metric: "Always-on logs",
  },
];

export const showcaseTabs = [
  {
    id: "builder",
    label: "Builder",
    title: "Launch a keyword campaign from one focused workspace",
    description:
      "Pick the reel, choose match keywords, write the private reply, and keep active status visible before launch.",
  },
  {
    id: "logs",
    label: "Live logs",
    title: "Know exactly what happened to every comment",
    description:
      "Queue status, duplicate protection, plan checks, send outcomes, and failures stay visible for operators.",
  },
  {
    id: "reports",
    label: "Reports",
    title: "Share campaign performance without exposing controls",
    description:
      "Client-safe report pages show campaign outcomes, tracked-link clicks, and delivery quality in a clean view.",
  },
  {
    id: "agency",
    label: "Agency",
    title: "Manage account context without losing campaign focus",
    description:
      "Switch Instagram accounts, invite teammates, and keep campaigns tied to the right workspace and client.",
  },
];

export const roiStats = [
  {
    value: "1 job",
    label: "per automation/comment pair",
    description: "Stable job IDs reduce duplicate sends and duplicate failure noise.",
  },
  {
    value: "CTR",
    label: "tracked per campaign",
    description: "Tracked links help teams measure which comments become clicks.",
  },
  {
    value: "100-10k",
    label: "monthly DM limits",
    description: "Free, Pro, and Agency plans make usage predictable before scale.",
  },
  {
    value: "Meta",
    label: "compliance path",
    description: "Built around private replies and webhooks instead of scraping.",
  },
];

export const proofCards = [
  {
    title: "Built for launch operators",
    description:
      "CampaignCue is shaped for teams that need speed, logs, and repeatable playbooks when comments spike.",
  },
  {
    title: "Built for client trust",
    description:
      "Shareable reports and delivery logs make the campaign easier to explain after the work is done.",
  },
  {
    title: "Built for review readiness",
    description:
      "The product language, flows, and architecture are aligned with official API usage instead of risky workarounds.",
  },
];

export const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    description: "Validate one campaign without a credit card.",
    features: ["1 automation", "100 DMs/month", "Email magic-link signup", "Basic delivery logs"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Pro",
    price: "$19",
    cadence: "per month",
    description: "For creators and brands running recurring campaigns.",
    features: [
      "10 automations",
      "2,000 DMs/month",
      "Tracked links and analytics",
      "Stripe customer portal",
    ],
    cta: "Start Pro",
    featured: true,
  },
  {
    name: "Agency",
    price: "$49",
    cadence: "per month",
    description: "For teams managing client accounts and reports.",
    features: [
      "Unlimited automations",
      "10,000 DMs/month",
      "Multiple Instagram accounts",
      "Shareable client reports",
    ],
    cta: "Start Agency",
    featured: false,
  },
];

export const resourceLinks = [
  {
    title: "Campaign templates",
    description: "Browse repeatable comment-to-DM campaign recipes.",
    href: "/templates",
  },
  {
    title: "Manychat alternative",
    description: "See how CampaignCue positions against broad chatbot tools.",
    href: "/manychat-alternative",
  },
  {
    title: "Agency automation",
    description: "Explore Instagram DM automation workflows for client teams.",
    href: "/instagram-dm-automation-agencies",
  },
];
