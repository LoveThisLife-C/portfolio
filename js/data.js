window.SITE = {
  name: "lovethislife",
  domain: "lovethislife.studio",
  tagline: "Software engineering with fashion-grade craft.",
  leader: {
    name: "Christina",
    role: "Founder & Lead Engineer",
    location: "Los Angeles",
    bio: "Christina leads lovethislife from LA — a studio where software engineering meets editorial taste. We ship products that feel as considered as they are technical.",
    image: "/images/christina-portrait.jpg",
  },
  contact: {
    email: "flowwithit29@gmail.com", phone: "+1 (562) 400-4301", tel: "+15624004301",
    location: "Los Angeles, CA",
  },
};

window.STACKS = [
  {
    slug: "web",
    title: "Full Stack Web & SaaS",
    short: "Web & SaaS",
    tagline: "Product-grade web platforms built to scale.",
    description:
      "From landing systems to multi-tenant SaaS, we engineer full-stack experiences with clean architecture, sharp UX, and shipping velocity that holds up under growth.",
    image: "/images/stack-web.jpg",
    video: "https://videos.pexels.com/video-files/13522169/13522169-hd_1920_1080_25fps.mp4",
    products: [
      {
        src: "/images/product-web-dashboard.jpg",
        alt: "SaaS analytics dashboard",
        title: "Revenue cockpit",
        solution: "Usage, MRR, and billing health in one operator view — built for multi-tenant SaaS.",
        device: "desktop",
      },
      {
        src: "/images/product-web-admin.jpg",
        alt: "Admin console with roles",
        title: "Tenant control plane",
        solution: "Roles, seats, and API keys without burying operators in tables.",
        device: "desktop",
      },
      {
        src: "/images/product-web-onboarding.jpg",
        alt: "SaaS onboarding wizard",
        title: "Guided onboarding",
        solution: "Step-driven activation that maps product value before day seven.",
        device: "desktop",
      },
      {
        src: "/images/product-web-kanban.jpg",
        alt: "Collaborative kanban board",
        title: "Realtime workspaces",
        solution: "Optimistic boards with presence — collaboration that feels native.",
        device: "desktop",
      },
      {
        src: "/images/product-web-api.jpg",
        alt: "Developer API portal",
        title: "Partner API surface",
        solution: "Versioned docs, keys, and webhooks partners can trust.",
        device: "desktop",
      },
      {
        src: "/images/product-web-analytics.jpg",
        alt: "Cohort analytics dashboard",
        title: "Growth analytics",
        solution: "Cohorts and retention wired into the product, not a side spreadsheet.",
        device: "desktop",
      },
    ],
    tools: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "GraphQL",
      "tRPC",
      "Redis",
      "Stripe",
      "Auth.js",
      "Tailwind",
      "AWS",
      "Vercel",
      "Docker",
    ],
    skills: [
      "Multi-tenant SaaS architecture",
      "Subscription & usage billing",
      "RBAC / SSO / OAuth",
      "REST & GraphQL API design",
      "Design systems & component libraries",
      "SSR / SSG / ISR performance",
      "Realtime dashboards (WebSockets)",
      "Background jobs & queues",
      "Observability & error tracking",
      "CI/CD & preview environments",
      "A/B testing & analytics hooks",
      "Accessibility (WCAG) & SEO",
    ],
    highlights: [
      "SaaS dashboards & billing flows",
      "API design & auth systems",
      "Design systems that stay fast",
      "Realtime ops portals",
      "Growth-ready marketing sites",
      "Secure multi-tenant data models",
    ],
    experiences: [
      {
        title: "Multi-tenant SaaS platforms",
        detail:
          "Role-based access, usage metering, and subscription lifecycle — engineered for real customers, not demos.",
      },
      {
        title: "High-conversion marketing sites",
        detail:
          "Performance-first frontends with motion, storytelling, and measurable conversion paths.",
      },
      {
        title: "Internal tools & ops portals",
        detail:
          "Admin suites that teams actually enjoy using — clear data, fewer clicks, durable APIs.",
      },
      {
        title: "Billing & entitlement systems",
        detail:
          "Stripe-backed plans, trials, seats, and feature flags wired into the product surface.",
      },
      {
        title: "Auth & identity layers",
        detail:
          "Magic links, OAuth, SSO, and org invites with session hardening and audit trails.",
      },
      {
        title: "Realtime collaboration UIs",
        detail:
          "Presence, live cursors, and optimistic updates without brittle state.",
      },
      {
        title: "API platforms for partners",
        detail:
          "Versioned public APIs, webhooks, rate limits, and developer-friendly docs.",
      },
      {
        title: "Design-system driven apps",
        detail:
          "Tokenized UI libraries that keep product and brand in sync across surfaces.",
      },
      {
        title: "Data-heavy dashboards",
        detail:
          "Charts, filters, and exports that stay snappy under large datasets.",
      },
      {
        title: "Migration & modernization",
        detail:
          "Lift legacy PHP/Rails frontends into modern React stacks without downtime.",
      },
    ],
  },
  {
    slug: "mobile",
    title: "Mobile Apps",
    short: "Mobile",
    tagline: "Native-feel apps with product polish.",
    description:
      "We build iOS and Android experiences that feel intentional — smooth navigation, thoughtful offline states, and release pipelines that keep shipping after launch day.",
    image: "/images/stack-mobile.jpg",
    video: "https://videos.pexels.com/video-files/6756650/6756650-hd_1920_1080_24fps.mp4",
    products: [
      {
        src: "/images/product-mobile-apps.jpg",
        alt: "Lifestyle apps on dual phones",
        title: "Lifestyle discovery",
        solution: "Booking and browse loops with gesture-first navigation.",
        device: "mobile",
      },
      {
        src: "/images/product-mobile-checkout.jpg",
        alt: "Mobile wallet checkout",
        title: "Wallet checkout",
        solution: "Biometric unlock and clear money movement on small screens.",
        device: "mobile",
      },
      {
        src: "/images/product-mobile-feed.jpg",
        alt: "Mobile lifestyle feed",
        title: "Retention feed",
        solution: "Home feeds that keep people coming back without noise.",
        device: "mobile",
      },
      {
        src: "/images/product-mobile-chat.jpg",
        alt: "Mobile messaging threads",
        title: "In-app messaging",
        solution: "Thread UX, push deep links, and offline-safe sends.",
        device: "mobile",
      },
      {
        src: "/images/product-mobile-maps.jpg",
        alt: "Maps booking mobile app",
        title: "Map-native booking",
        solution: "Pins, schedules, and routes that stay fluid under load.",
        device: "mobile",
      },
      {
        src: "/images/product-mobile-profile.jpg",
        alt: "Mobile profile and settings",
        title: "Account & prefs",
        solution: "Settings, notifications, and identity without buried menus.",
        device: "tablet",
      },
    ],
    tools: [
      "React Native",
      "Expo",
      "Swift",
      "Kotlin",
      "Flutter",
      "TypeScript",
      "Firebase",
      "Supabase",
      "App Store Connect",
      "Play Console",
      "Sentry",
      "OneSignal",
      "RevenueCat",
    ],
    skills: [
      "Cross-platform React Native / Expo",
      "Native iOS (Swift) modules",
      "Native Android (Kotlin) modules",
      "Offline-first sync & caching",
      "Push notifications & deep links",
      "In-app purchases & subscriptions",
      "Biometrics & secure storage",
      "Maps, camera, and media pipelines",
      "App Store & Play release ops",
      "Crash reporting & session replay",
      "Performance profiling on device",
      "Accessible mobile UX patterns",
    ],
    highlights: [
      "Cross-platform product apps",
      "Native modules when it matters",
      "Store-ready release pipelines",
      "Offline & sync reliability",
      "Push & deep-link journeys",
      "Monetization wired correctly",
    ],
    experiences: [
      {
        title: "Consumer lifestyle apps",
        detail:
          "Booking, discovery, and social loops with gesture-friendly navigation and brand-forward UI.",
      },
      {
        title: "Marketplace mobile clients",
        detail:
          "Buyer/seller flows, chat, and listings synced tightly with backend inventory.",
      },
      {
        title: "Fintech-lite wallets",
        detail:
          "Secure session handling, biometric unlock, and clear money movement UX.",
      },
      {
        title: "Offline field apps",
        detail:
          "Queue writes, conflict resolution, and graceful reconnect for teams on the move.",
      },
      {
        title: "Subscription mobile products",
        detail:
          "RevenueCat / StoreKit / Play Billing with entitlements mirrored server-side.",
      },
      {
        title: "Push-driven retention",
        detail:
          "Segmented campaigns, quiet hours, and deep links that land on the right screen.",
      },
      {
        title: "Camera & media experiences",
        detail:
          "Capture, compress, upload, and gallery flows tuned for real device constraints.",
      },
      {
        title: "Map-based products",
        detail:
          "Location search, clustering, and route UX that stays fluid under load.",
      },
      {
        title: "App Store launch ops",
        detail:
          "Metadata, review notes, TestFlight / internal tracks, and phased rollouts.",
      },
      {
        title: "Hybrid native bridges",
        detail:
          "When Expo isn’t enough — typed native modules without fracturing the codebase.",
      },
    ],
  },
  {
    slug: "ecommerce",
    title: "Ecommerce",
    short: "Ecommerce",
    tagline: "Stores that convert and stay maintainable.",
    description:
      "Commerce builds that balance editorial presentation with operational reality — catalogs, checkout, fulfillment hooks, and post-purchase flows that teams can actually run.",
    image: "/images/stack-ecommerce.jpg",
    video: "https://videos.pexels.com/video-files/8195083/8195083-hd_1920_1080_25fps.mp4",
    products: [
      {
        src: "/images/product-ecommerce-store.jpg",
        alt: "Fashion ecommerce PDP",
        title: "Editorial PDP",
        solution: "Garment-first product pages that still clear Core Web Vitals.",
        device: "desktop",
      },
      {
        src: "/images/product-ecommerce-checkout.jpg",
        alt: "Ecommerce checkout UI",
        title: "Conversion checkout",
        solution: "Cart-to-paid flows tuned for fashion and drop energy.",
        device: "tablet",
      },
      {
        src: "/images/product-ecommerce-lookbook.jpg",
        alt: "Lookbook collection grid",
        title: "Lookbook commerce",
        solution: "Editorial rooms instead of lifeless product grids.",
        device: "desktop",
      },
      {
        src: "/images/product-ecommerce-admin.jpg",
        alt: "Ecommerce ops admin",
        title: "Ops console",
        solution: "Orders, inventory, and fulfillment truth for the team.",
        device: "desktop",
      },
      {
        src: "/images/product-ecommerce-filters.jpg",
        alt: "Collection filters UI",
        title: "Merchandising search",
        solution: "Facets and rules that sell — not just filter.",
        device: "tablet",
      },
      {
        src: "/images/product-ecommerce-subscribe.jpg",
        alt: "Subscription portal",
        title: "Subscription portal",
        solution: "Pause, skip, and next-box UX tied to billing state.",
        device: "desktop",
      },
    ],
    tools: [
      "Shopify",
      "Hydrogen",
      "Next.js",
      "Medusa",
      "Stripe",
      "PayPal",
      "Algolia",
      "Klaviyo",
      "Segment",
      "Sanity",
      "Cloudinary",
      "ShipStation",
      "Shopify Plus",
    ],
    skills: [
      "Headless Shopify / Hydrogen",
      "Custom storefronts (Next.js)",
      "Catalog & variant modeling",
      "Checkout UX & conversion CRO",
      "Payments & fraud signals",
      "Subscriptions & bundles",
      "Search & merchandising",
      "Inventory & OMS integrations",
      "Email / SMS lifecycle flows",
      "PDP performance & image CDN",
      "Multi-currency & localization",
      "Analytics & attribution wiring",
    ],
    highlights: [
      "Headless storefronts",
      "Conversion-tuned checkout",
      "Catalog & merchandising systems",
      "Subscription commerce",
      "Ops & fulfillment hooks",
      "Lifecycle marketing wiring",
    ],
    experiences: [
      {
        title: "Editorial fashion storefronts",
        detail:
          "Lookbook-led PDPs and collections that still clear Core Web Vitals.",
      },
      {
        title: "Headless Shopify rebuilds",
        detail:
          "Hydrogen / Next storefronts with custom cart logic and brand motion.",
      },
      {
        title: "High-volume flash drops",
        detail:
          "Queueing, inventory locks, and checkout hardening for launch spikes.",
      },
      {
        title: "Subscription box commerce",
        detail:
          "Recurring orders, skip/pause, and portal UX tied to billing state.",
      },
      {
        title: "B2B wholesale portals",
        detail:
          "Price lists, net terms, and bulk reorder flows for trade buyers.",
      },
      {
        title: "Search & discovery upgrades",
        detail:
          "Algolia-backed facets, synonyms, and merchandising rules that sell.",
      },
      {
        title: "Post-purchase journeys",
        detail:
          "Order tracking, returns, and upsell surfaces that reduce support load.",
      },
      {
        title: "OMS & warehouse sync",
        detail:
          "ShipStation / ERP hooks so inventory truth stays consistent.",
      },
      {
        title: "International expansion",
        detail:
          "Localized catalogs, tax, and currency without forking the theme.",
      },
      {
        title: "Conversion experiments",
        detail:
          "Structured A/B on PDP, cart, and checkout with clean analytics.",
      },
    ],
  },
  {
    slug: "automation",
    title: "AI & Automation",
    short: "AI & Automation",
    tagline: "Agents and workflows that earn their keep.",
    description:
      "We design automation that removes busywork — LLM-powered assistants, reliable integrations, and human-in-the-loop controls so ops stay trustworthy at scale.",
    image: "/images/stack-automation.jpg",
    video: "https://videos.pexels.com/video-files/3141208/3141208-uhd_2560_1440_25fps.mp4",
    products: [
      {
        src: "/images/product-automation-flow.jpg",
        alt: "Workflow builder UI",
        title: "Workflow canvas",
        solution: "Visual pipelines with retries, logs, and human gates.",
        device: "desktop",
      },
      {
        src: "/images/product-automation-chat.jpg",
        alt: "AI support assistant",
        title: "Support copilots",
        solution: "Draft, classify, escalate — with approval before send.",
        device: "desktop",
      },
      {
        src: "/images/product-automation-docs.jpg",
        alt: "Document extraction UI",
        title: "Document intake",
        solution: "PDFs to structured records with confidence scores.",
        device: "desktop",
      },
      {
        src: "/images/product-automation-crm.jpg",
        alt: "CRM enrichment dashboard",
        title: "Lead enrichment",
        solution: "CRM scoring and routing without spreadsheet glue.",
        device: "desktop",
      },
      {
        src: "/images/product-automation-evals.jpg",
        alt: "AI eval harness",
        title: "Eval harness",
        solution: "Golden sets and drift alerts so prompts stay honest.",
        device: "desktop",
      },
      {
        src: "/images/product-automation-voice.jpg",
        alt: "Voice SMS automation console",
        title: "Voice & SMS ops",
        solution: "Twilio-backed booking and status flows operators can audit.",
        device: "desktop",
      },
    ],
    tools: [
      "OpenAI",
      "Anthropic",
      "LangChain",
      "LlamaIndex",
      "n8n",
      "Make",
      "Zapier",
      "Python",
      "FastAPI",
      "Pinecone",
      "pgvector",
      "Temporal",
      "Retool",
      "Twilio",
    ],
    skills: [
      "LLM app architecture",
      "RAG over private knowledge",
      "Tool-calling agents",
      "Prompt & eval pipelines",
      "Workflow orchestration (n8n / Make)",
      "Human-in-the-loop controls",
      "Document parsing & extraction",
      "Support / ops copilots",
      "CRM & Slack integrations",
      "Cost, latency & guardrails",
      "Voice & SMS automation",
      "Observability for AI runs",
    ],
    highlights: [
      "RAG knowledge assistants",
      "Ops copilots with guardrails",
      "Integration-heavy workflows",
      "Document extraction pipelines",
      "Agentic tool calling",
      "Eval & cost control loops",
    ],
    experiences: [
      {
        title: "Internal knowledge copilots",
        detail:
          "RAG over Notion/Drive/Slack with citations and permission-aware retrieval.",
      },
      {
        title: "Support triage agents",
        detail:
          "Classify, draft, and escalate tickets with human approval gates.",
      },
      {
        title: "Lead enrichment workflows",
        detail:
          "CRM enrichment, scoring, and routing without manual spreadsheet glue.",
      },
      {
        title: "Document intake systems",
        detail:
          "Parse PDFs/invoices into structured records with confidence scores.",
      },
      {
        title: "Content ops automation",
        detail:
          "Brief → draft → review loops for marketing teams with brand constraints.",
      },
      {
        title: "Multi-step agent tools",
        detail:
          "Agents that call APIs, databases, and browsers under strict allowlists.",
      },
      {
        title: "Voice & SMS assistants",
        detail:
          "Twilio-backed flows for booking, reminders, and status updates.",
      },
      {
        title: "Eval & regression harnesses",
        detail:
          "Golden sets, scoring, and alerts when prompts or models drift.",
      },
      {
        title: "Ops dashboards for AI",
        detail:
          "Run history, cost per workflow, and failure replay for operators.",
      },
      {
        title: "Legacy process replacement",
        detail:
          "Replace brittle Zapier chains with durable, observable pipelines.",
      },
    ],
  },
  {
    slug: "server",
    title: "Server & Data",
    short: "Server & Data",
    tagline: "Infrastructure that stays quiet under pressure.",
    description:
      "Backends, data platforms, and cloud ops built for clarity — schemas that age well, APIs teams trust, and observability that makes incidents shorter.",
    image: "/images/stack-server.jpg",
    video: "https://videos.pexels.com/video-files/3130182/3130182-uhd_2560_1440_30fps.mp4",
    products: [
      {
        src: "/images/product-server-monitor.jpg",
        alt: "Infrastructure monitoring",
        title: "Live observability",
        solution: "Metrics, traces, and alerts that wake the right person.",
        device: "desktop",
      },
      {
        src: "/images/product-server-data.jpg",
        alt: "Schema and API workspace",
        title: "Data workspace",
        solution: "Schemas and gateways that age well under change.",
        device: "desktop",
      },
      {
        src: "/images/product-server-k8s.jpg",
        alt: "Kubernetes cluster view",
        title: "Cluster control",
        solution: "Topology, rollouts, and HPA without mystery outages.",
        device: "desktop",
      },
      {
        src: "/images/product-server-sql.jpg",
        alt: "SQL performance analyzer",
        title: "Query performance",
        solution: "Explain plans and indexes tuned for real traffic.",
        device: "desktop",
      },
      {
        src: "/images/product-server-events.jpg",
        alt: "Event stream dashboard",
        title: "Event streams",
        solution: "Throughput, retries, and dead-letter clarity.",
        device: "desktop",
      },
      {
        src: "/images/product-server-iac.jpg",
        alt: "Infrastructure as code plan",
        title: "IaC & cost",
        solution: "Terraform plans beside spend — reviewable infrastructure.",
        device: "desktop",
      },
    ],
    tools: [
      "Node.js",
      "Go",
      "Python",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "Kubernetes",
      "Terraform",
      "AWS",
      "GCP",
      "Docker",
      "Grafana",
      "Prometheus",
      "dbt",
    ],
    skills: [
      "API & microservice design",
      "PostgreSQL schema & indexing",
      "Event-driven architectures",
      "Caching & rate limiting",
      "Kubernetes & container ops",
      "IaC with Terraform",
      "CI/CD & blue-green deploys",
      "Observability (metrics/logs/traces)",
      "Data pipelines & warehouses",
      "Backup, DR & security baselines",
      "AuthN/AuthZ at the edge",
      "Cost-aware cloud architecture",
    ],
    highlights: [
      "Reliable API platforms",
      "Data models that scale",
      "Event streams & workers",
      "K8s & cloud automation",
      "Observability by default",
      "Secure, cost-aware ops",
    ],
    experiences: [
      {
        title: "API platforms from zero",
        detail:
          "Versioned services, OpenAPI contracts, and gateway policies teams can grow into.",
      },
      {
        title: "PostgreSQL performance work",
        detail:
          "Indexing, partitioning, and query plans that survive real traffic.",
      },
      {
        title: "Event-driven backends",
        detail:
          "Kafka / SQS pipelines with idempotency, retries, and dead-letter clarity.",
      },
      {
        title: "Kubernetes productionization",
        detail:
          "Helm charts, HPA, secrets, and safe rollout strategies.",
      },
      {
        title: "Infrastructure as code",
        detail:
          "Terraform modules for networks, databases, and environments that stay reviewable.",
      },
      {
        title: "Observability stacks",
        detail:
          "Grafana / Prometheus / OpenTelemetry with alerts that wake the right person.",
      },
      {
        title: "Analytics warehouses",
        detail:
          "ELT into BigQuery/Snowflake with dbt models product teams can trust.",
      },
      {
        title: "Auth & zero-trust edges",
        detail:
          "JWT/mTLS, service identity, and least-privilege IAM across environments.",
      },
      {
        title: "Disaster recovery drills",
        detail:
          "Backups, PITR, and runbooks proven with scheduled failure tests.",
      },
      {
        title: "Cost & capacity planning",
        detail:
          "Right-sizing compute, storage tiers, and spend alerts before surprises.",
      },
    ],
  },
];

/* Editorial photography (Unsplash, free to use under the Unsplash License). */
(function () {
  const U = (id, w = 1800) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
  window.UNSPLASH = U;

  window.EDITORIAL = {
    heroStrip: [
      { src: U("1534190760961-74e8c1c5c3da", 2000), alt: "Los Angeles hills at sunset", cap: "Los Angeles" },
      { src: "/images/product-mobile-feed.jpg", alt: "Mobile feed app in hand", cap: "Mobile" },
      { src: "/images/product-ecommerce-store.jpg", alt: "Editorial fashion storefront", cap: "Commerce" },
      { src: U("1531297484001-80022131f5a1", 1400), alt: "Laptop glowing in the dark", cap: "Craft" },
    ],
    places: [
      { slug: "ecommerce", src: U("1567401893414-76b7b1e5a7a5", 1600), alt: "Boutique rails, merchandised by colour", label: "The boutique" },
      { slug: "mobile", src: U("1601784551446-20c9e07cdbdb", 1200), alt: "Smartphone still life", label: "The pocket" },
      { slug: "server", src: U("1555617981-dac3880eac6e", 1400), alt: "Processor on a motherboard", label: "The silicon" },
      { slug: "web", src: U("1517336714731-489689fd1ca8", 1200), alt: "Laptop keyboard in violet light", label: "The keyboard" },
      { slug: "automation", src: U("1531746790731-6c087fecd65a", 1600), alt: "White robotic hand", label: "The automaton" },
      { slug: "contact", src: U("1586023492125-27b2c045efd7", 1400), alt: "Minimal interior with a yellow chair", label: "The studio" },
    ],
    cta: U("1449824913935-59a10b8d2000", 2200),
    /* Video (Pexels, free under the Pexels License) */
    heroVideo: "https://videos.pexels.com/video-files/13907599/13907599-hd_1920_1080_30fps.mp4",
    ctaVideo: "https://videos.pexels.com/video-files/7005445/7005445-hd_1920_1080_30fps.mp4",
    /* Images used inside the 3D device screens */
    screens: {
      hero: U("1539109136881-3be0616acf4b", 1400),
      products: [
        { src: U("1434389677669-e08b4cac3105", 600), name: "Knit poncho", price: "$184" },
        { src: U("1551028719-00167b16eac5", 600), name: "Leather biker", price: "$620" },
        { src: U("1523381210434-271e8be1f52b", 600), name: "Sage overshirt", price: "$148" },
        { src: U("1521572163474-6864f9cf17ab", 600), name: "Heavy tee", price: "$58" },
        { src: U("1543163521-1bf539c55dd2", 600), name: "Print heel", price: "$295" },
        { src: U("1490481651871-ab68de25d43d", 600), name: "Linen edit", price: "$210" },
      ],
      feed: [
        { src: U("1515886657613-9f3515b0c78f", 700), t: "Morning drop", s: "12 new pieces" },
        { src: U("1485462537746-965f33f7f6a7", 700), t: "City layers", s: "Curated for you" },
        { src: U("1496747611176-843222e1e57c", 700), t: "Coastal linen", s: "Back in stock" },
        { src: U("1509631179647-0177331693ae", 700), t: "After dark", s: "Editor's pick" },
      ],
    },
    stackPhotos: {
      web: [U("1551288049-bebda4e38f71", 1800), U("1555066931-4365d14bab8c", 1200)],
      mobile: [U("1512941937669-90a1b58e7e9c", 1800), U("1556742049-0cfed4f6a45d", 1200)],
      ecommerce: [U("1441986300917-64674bd600d8", 1800), U("1483985988355-763728e1935b", 1200)],
      automation: [U("1677442136019-21780ecad995", 1800), U("1522071820081-009f0129c71c", 1200)],
      server: [U("1558494949-ef010cbdcc31", 1800), U("1515879218367-8466d910aaa4", 1200)],
    },
  };
})();

/* Platforms per stack + richer product frames (editorial look + real product + details). */
(function () {
  const U = window.UNSPLASH;
  const P = (name, icon, note) => ({ name, icon, note });
  const item = (id, name, price) => ({ src: U(id, 700), name, price });
  window.STACK_EXTRA = {
    web: {
      platforms: [
        P("WordPress", "wordpress", "Classic, block themes & headless WP"),
        P("Webflow", "webflow", "CMS builds, interactions, DevLink"),
        P("Squarespace", "squarespace", "Custom code blocks & brand sites"),
        P("Wix Studio", "wix", "Velo logic & dynamic pages"),
        P("Framer", "framer", "Launch sites with motion"),
        P("Next.js", "nextdotjs", "App Router, RSC, edge rendering"),
        P("React", "react", "Design-system driven UIs"),
        P("Laravel", "laravel", "Billing-heavy SaaS backends"),
        P("Django", "django", "Admin-first data products"),
        P("Rails", "rubyonrails", "Fast CRUD to production"),
        P("Supabase", "supabase", "Auth, Postgres, realtime"),
        P("Firebase", "firebase", "Realtime & hosting"),
      ],
      looks: [
        { look: "1539109136881-3be0616acf4b", item: item("1523275335684-37898b6baf30", "Field watch — white", "$240"), details: ["MRR, churn & cohort charts in one view", "Stripe webhooks reconciled nightly", "Role-aware widgets per tenant"], built: ["Next.js", "Stripe", "PostgreSQL"] },
        { look: "1488161628813-04466f872be2", item: item("1591047139829-d91aecb6caea", "Clay bomber", "$310"), details: ["Seats, roles & SSO per workspace", "Audit log with diff view", "Scoped API keys with rotation"], built: ["Laravel", "React", "Redis"] },
        { look: "1515886657613-9f3515b0c78f", item: item("1594633312681-425c7b97ccd1", "Blush jogger", "$96"), details: ["Checklist activation in 4 steps", "Sample data on first login", "Event-tracked funnel to day 7"], built: ["Webflow", "Supabase", "Segment"] },
        { look: "1485968579580-b6d095142e6e", item: item("1434389677669-e08b4cac3105", "Knit poncho", "$184"), details: ["Presence cursors & live updates", "Optimistic drag with conflict merge", "Offline queue that replays"], built: ["React", "Firebase", "WebSockets"] },
        { look: "1554412933-514a83d2f3c8", item: item("1551028719-00167b16eac5", "Leather biker", "$620"), details: ["Versioned REST + typed SDKs", "Interactive docs with live keys", "Usage-based quotas & billing"], built: ["Django", "OpenAPI", "Stripe"] },
        { look: "1509631179647-0177331693ae", item: item("1505740420928-5e560c06d30e", "Studio headphones", "$349"), details: ["Attribution across web & app", "Warehouse-backed, sub-second charts", "Exports to Sheets & Slack"], built: ["WordPress (headless)", "Next.js", "BigQuery"] },
      ],
    },
    mobile: {
      platforms: [
        P("Swift / SwiftUI", "swift", "Native iOS, widgets, Live Activities"),
        P("Kotlin / Compose", "jetpackcompose", "Native Android, Material 3"),
        P("React Native · Expo", "expo", "One codebase, OTA updates"),
        P("Flutter", "flutter", "Pixel-perfect cross-platform"),
        P("Ionic · Capacitor", "capacitor", "Web teams shipping native"),
        P("PWA", "pwa", "Installable, offline-ready web"),
        P("App Store", "appstore", "Review, TestFlight, ASO"),
        P("Google Play", "googleplay", "Tracks, staged rollouts"),
        P("RevenueCat", "revenuecat", "Subscriptions & paywalls"),
        P("Firebase", "firebase", "Push, analytics, crash"),
        P("Stripe", "stripe", "Apple Pay & Google Pay"),
        P("Figma", "figma", "Prototypes to tokens"),
      ],
      looks: [
        { look: "1495385794356-15371f348c31", item: item("1584917865442-de89df76afd3", "Rouge top-handle", "$420"), details: ["Personalised edit on open", "Save-to-board gestures", "Image CDN tuned for 3G"], built: ["SwiftUI", "Kotlin", "GraphQL"] },
        { look: "1469334031218-e382a71b716b", item: item("1543163521-1bf539c55dd2", "Print heel", "$295"), details: ["Apple Pay & Google Pay in one tap", "Saved cards, 3-D Secure", "Receipts in-app & by email"], built: ["React Native", "Stripe", "Expo"] },
        { look: "1485462537746-965f33f7f6a7", item: item("1521572163474-6864f9cf17ab", "Heavy tee", "$58"), details: ["Push timed by local habits", "Streaks & drop countdowns", "Deep links into any product"], built: ["Flutter", "Firebase", "OneSignal"] },
        { look: "1550614000-4895a10e1bfd", item: item("1434389677669-e08b4cac3105", "Knit poncho", "$184"), details: ["Stylist chat with product cards", "Read receipts & typing", "Moderation & reporting"], built: ["SwiftUI", "Supabase", "Realtime"] },
        { look: "1475180098004-ca77a66827be", item: item("1523275335684-37898b6baf30", "Field watch — white", "$240"), details: ["Clustered maps of nearby stores", "Book a fitting in 3 taps", "Calendar & wallet passes"], built: ["Kotlin", "Mapbox", "Node"] },
        { look: "1544022613-e87ca75a784a", item: item("1591047139829-d91aecb6caea", "Clay bomber", "$310"), details: ["Sizes, styles & alerts", "Subscriptions via RevenueCat", "Account deletion compliant"], built: ["Ionic", "Capacitor", "RevenueCat"] },
      ],
    },
    ecommerce: {
      platforms: [
        P("Shopify · Plus", "shopify", "Themes, Hydrogen, Checkout Extensibility"),
        P("WooCommerce", "woocommerce", "WordPress-native stores"),
        P("Squarespace Commerce", "squarespace", "Brand-led small catalogs"),
        P("Wix eCommerce", "wix", "Fast launches, Velo add-ons"),
        P("Webflow Ecommerce", "webflow", "Editorial stores with motion"),
        P("BigCommerce", "bigcommerce", "B2B & multi-storefront"),
        P("Adobe Commerce", "", "Magento migrations & upkeep"),
        P("Medusa", "medusa", "Open-source headless"),
        P("Shopware", "shopware", "EU-ready commerce"),
        P("Stripe", "stripe", "Payments, Billing, Tax"),
        P("PayPal", "paypal", "Wallets & BNPL"),
        P("Klaviyo", "", "Flows, segments, SMS"),
        P("Algolia", "algolia", "Search & merchandising"),
        P("Sanity", "sanity", "Content-led commerce"),
      ],
      looks: [
        { look: "1554412933-514a83d2f3c8", item: item("1551028719-00167b16eac5", "Leather biker", "$620"), details: ["Editorial PDP with shoppable stories", "Size guide & fit notes", "Sub-1s LCP on mobile"], built: ["Shopify Plus", "Hydrogen", "Sanity"] },
        { look: "1483985988355-763728e1935b", item: item("1584917865442-de89df76afd3", "Rouge top-handle", "$420"), details: ["One-page checkout, wallets first", "Address autocomplete & tax", "Post-purchase upsell"], built: ["WooCommerce", "Stripe", "PayPal"] },
        { look: "1566174053879-31528523f8ae", item: item("1543163521-1bf539c55dd2", "Print heel", "$295"), details: ["Shop-the-look hotspots", "Campaign pages from CMS", "Video lookbooks that load fast"], built: ["Squarespace", "Custom code", "Klaviyo"] },
        { look: "1567401893414-76b7b1e5a7a5", item: item("1591047139829-d91aecb6caea", "Clay bomber", "$310"), details: ["Orders, returns & stock in one view", "Pick lists & label printing", "Low-stock alerts to Slack"], built: ["BigCommerce", "Node", "ShipStation"] },
        { look: "1558769132-cb1aea458c5e", item: item("1434389677669-e08b4cac3105", "Knit poncho", "$184"), details: ["Typo-tolerant instant search", "Boost & bury rules for merch", "Facets that never dead-end"], built: ["Wix eCommerce", "Algolia", "Velo"] },
        { look: "1581044777550-4cfa60707c03", item: item("1594633312681-425c7b97ccd1", "Blush jogger", "$96"), details: ["Skip, swap & pause in a tap", "Win-back flows on cancel", "Bundles priced by tier"], built: ["Webflow", "Recharge", "Stripe Billing"] },
      ],
    },
    automation: {
      platforms: [
        P("Zapier", "zapier", "Quick wins across 6,000 apps"),
        P("Make", "make", "Visual scenarios with branching"),
        P("n8n", "n8n", "Self-hosted, code-friendly flows"),
        P("GoHighLevel", "", "Agency CRM, funnels, SMS"),
        P("HubSpot", "hubspot", "CRM, workflows, custom objects"),
        P("Salesforce", "", "Flows, Apex, integrations"),
        P("Zoho", "zoho", "CRM & Creator apps"),
        P("Airtable", "airtable", "Ops databases & interfaces"),
        P("Notion", "notion", "Docs as a knowledge base"),
        P("Retool", "retool", "Internal tools fast"),
        P("Bubble", "", "No-code MVPs"),
        P("OpenAI", "", "GPT models & assistants"),
        P("Anthropic", "anthropic", "Claude for agents & docs"),
        P("Twilio", "", "SMS & voice"),
      ],
      looks: [
        { look: "1520975954732-35dd22299614", item: item("1505740420928-5e560c06d30e", "Studio headphones", "$349"), details: ["Drag-and-drop flow builder", "Retries, branches & approvals", "Run history with replay"], built: ["n8n", "Make", "Postgres"] },
        { look: "1531746020798-e6953c6e8e04", item: item("1521572163474-6864f9cf17ab", "Heavy tee", "$58"), details: ["Drafts replies from your policies", "Hands off to humans with context", "Tagged & routed in Zendesk"], built: ["Anthropic", "HubSpot", "Zapier"] },
        { look: "1492707892479-7bc8d5a4ee93", item: item("1523275335684-37898b6baf30", "Field watch — white", "$240"), details: ["Invoices & POs parsed to fields", "Confidence scores & review queue", "Synced to Airtable or ERP"], built: ["OpenAI", "Airtable", "Retool"] },
        { look: "1617137968427-85924c800a22", item: item("1551028719-00167b16eac5", "Leather biker", "$620"), details: ["Firmographics on every new lead", "Scoring & owner routing", "Sequences that start themselves"], built: ["GoHighLevel", "Salesforce", "Clearbit"] },
        { look: "1524504388940-b1c1722653e1", item: item("1434389677669-e08b4cac3105", "Knit poncho", "$184"), details: ["Golden sets per prompt", "Diffs between model versions", "Cost & latency budgets"], built: ["Anthropic", "Python", "Notion"] },
        { look: "1487222477894-8943e31ef7b2", item: item("1584917865442-de89df76afd3", "Rouge top-handle", "$420"), details: ["Booking by SMS or phone", "Order-status lookups", "Transcripts to your CRM"], built: ["Twilio", "Zoho", "OpenAI"] },
      ],
    },
    server: {
      platforms: [
        P("AWS", "", "ECS, Lambda, RDS, S3"),
        P("Google Cloud", "googlecloud", "Cloud Run, BigQuery"),
        P("Azure", "", "App Service & Entra ID"),
        P("Vercel", "vercel", "Edge & preview deploys"),
        P("Netlify", "netlify", "Jamstack & functions"),
        P("DigitalOcean", "digitalocean", "Lean droplets & K8s"),
        P("Cloudflare", "cloudflare", "Workers, R2, Zero Trust"),
        P("Docker", "docker", "Reproducible builds"),
        P("Kubernetes", "kubernetes", "Production clusters"),
        P("Terraform", "terraform", "Infra as code"),
        P("PostgreSQL", "postgresql", "Tuning, partitioning"),
        P("MongoDB", "mongodb", "Document workloads"),
        P("Redis", "redis", "Caching & queues"),
        P("Grafana", "grafana", "Dashboards & alerts"),
      ],
      looks: [
        { look: "1488161628813-04466f872be2", item: item("1505740420928-5e560c06d30e", "Studio headphones", "$349"), details: ["Golden signals per service", "SLO burn alerts to on-call", "Traces linked from every error"], built: ["Grafana", "Prometheus", "Sentry"] },
        { look: "1479064555552-3ef4979f8908", item: item("1521572163474-6864f9cf17ab", "Heavy tee", "$58"), details: ["Self-serve SQL with guardrails", "dbt models & lineage", "Scheduled reports"], built: ["BigQuery", "dbt", "Google Cloud"] },
        { look: "1539008835657-9e8e9680c956", item: item("1543163521-1bf539c55dd2", "Print heel", "$295"), details: ["Blue/green deploys", "Autoscaling for drop-day spikes", "Secrets via vault"], built: ["Kubernetes", "AWS", "Helm"] },
        { look: "1500917293891-ef795e70e1f6", item: item("1591047139829-d91aecb6caea", "Clay bomber", "$310"), details: ["p95 down from 1.8s to 120ms", "Index & partition strategy", "Read replicas & pooling"], built: ["PostgreSQL", "Redis", "pgBouncer"] },
        { look: "1529626455594-4ff0802cfb7e", item: item("1594633312681-425c7b97ccd1", "Blush jogger", "$96"), details: ["Order events fan out once", "Idempotent consumers", "Dead-letter replays"], built: ["Kafka", "Node", "MongoDB"] },
        { look: "1445205170230-053b83016050", item: item("1434389677669-e08b4cac3105", "Knit poncho", "$184"), details: ["Every resource in Terraform", "Per-env cost dashboards", "Preview stacks per PR"], built: ["Terraform", "Cloudflare", "Vercel"] },
      ],
    },
  };
  // merge into STACKS
  (window.STACKS || []).forEach((s) => {
    const x = window.STACK_EXTRA[s.slug];
    if (!x) return;
    s.platforms = x.platforms;
    (s.products || []).forEach((p, i) => { const l = x.looks[i]; if (l) Object.assign(p, { look: U(l.look, 1400), item: l.item, details: l.details, built: l.built }); });
  });
})();

/* Product still-lifes for "Solutions, framed." + the framed gallery pair per stack. */
(function () {
  const U = window.UNSPLASH;
  const STILLS = {
    web: ["1517336714731-489689fd1ca8", "1541807084-5c52b6b3adef", "1498050108023-c5249f4df085", "1593642632559-0c6d3fc62b89", "1484788984921-03950022c9ef", "1593640408182-31c70c8268f5"],
    mobile: ["1511707171634-5f897ff02aa9", "1601784551446-20c9e07cdbdb", "1574944985070-8f3ebc6b79d2", "1598327105666-5b89351aff97", "1546868871-7041f2a55e12", "1610438235354-a6ae5528385c"],
    ecommerce: ["1590874103328-eac38a683ce7", "1560343090-f0409e92791a", "1515562141207-7a88fb7ce338", "1511499767150-a48a237f0083", "1566150905458-1bf1fc113f0d", "1629198688000-71f23e745b6e"],
    automation: ["1531746790731-6c087fecd65a", "1583394838336-acd977736f90", "1608248543803-ba4f8c70ae0b", "1522312346375-d1a52e2b99b3", "1484704849700-f032a568e944", "1485827404703-89b55fcc595e"],
    server: ["1544197150-b99a580bb7a8", "1597852074816-d933c7d2b988", "1555617981-dac3880eac6e", "1434056886845-dac89ffe9b56", "1615655096345-61a54750068d", "1587829741301-dc798b83add3"],
  };
  const GALLERY = {
    web: [["1525547719571-a2d4ac8945e2", "Afterglow", "The machine the work ships from."], ["1496181133206-80ce9b88a853", "Clean desk, clean deploys", "Quiet tools, loud results."]],
    mobile: [["1605236453806-6ff36851218e", "Pocket edition", "Where most of your customers live."], ["1510557880182-3d4d3cba35a5", "In hand", "Built for one thumb and a short commute."]],
    ecommerce: [["1509695507497-903c140c43b0", "The accessory", "Details are the product."], ["1602173574767-37ac01994b2a", "Gold standard", "Merchandised like a window, built like a vault."]],
    automation: [["1620712943543-bcc4688e7485", "Off duty", "Automations that take the boring shift."], ["1610701596007-11502861dcfa", "Single source", "One clean input, many tidy outputs."]],
    server: [["1524805444758-089113d48a6d", "Movement", "Infrastructure is a mechanism. We keep it in time."], ["1518770660439-4636190af475", "Under the hood", "The parts nobody sees and everybody feels."]],
  };
  (window.STACKS || []).forEach((s) => {
    (STILLS[s.slug] || []).forEach((id, i) => { if (s.products && s.products[i]) s.products[i].still = U(id, 1400); });
    s.gallery = (GALLERY[s.slug] || []).map(([id, title, note]) => ({ src: U(id, 1600), title, note }));
  });
})();

/* Stack 06 — IoT & Embedded Systems (self-contained: core data + platforms + stills + gallery). */
(function () {
  const U = window.UNSPLASH;
  const P = (name, icon, note) => ({ name, icon, note });
  const iot = {
    slug: "iot",
    title: "IoT & Embedded Systems",
    short: "IoT & Embedded",
    tagline: "Firmware, devices and the cloud that runs them.",
    description:
      "From microcontroller firmware to fleet dashboards, we engineer connected products end to end — low-power devices, secure provisioning, over-the-air updates and telemetry you can actually act on.",
    image: U("1562408590-e32931084e23", 1600),
    video: "https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_30fps.mp4",
    products: [
      { src: "/images/product-iot-climate.jpg", alt: "Smart building climate dashboard", title: "Climate control", solution: "Zones, setpoints and energy for a whole building — sensors to schedule.", device: "tablet",
        details: ["Room-level sensors over Thread & Wi-Fi", "Occupancy-aware schedules", "Energy reporting per floor"], built: ["ESP32", "Matter", "Home Assistant"], still: "1545259741-2ea3ebf61fa3" },
      { src: "/images/product-iot-fleet.jpg", alt: "Device fleet map with live telemetry", title: "Fleet telemetry", solution: "Every device on a live map, with battery, position and health at a glance.", device: "desktop",
        details: ["GPS + cellular trackers and drones", "Geofences and low-battery alerts", "Offline buffering, replay on reconnect"], built: ["AWS IoT Core", "MQTT", "Mapbox"], still: "1508614589041-895b88991e3e" },
      { src: "/images/product-iot-provision.jpg", alt: "Zero-touch device provisioning console", title: "Device provisioning", solution: "Zero-touch onboarding with a certificate per device, from factory to field.", device: "desktop",
        details: ["QR claim flow for installers", "X.509 per device, secure element", "Batch import from the factory line"], built: ["Zephyr", "Secure element", "Postgres"], still: "1555664424-778a1e5e1b48" },
      { src: "/images/product-iot-ota.jpg", alt: "Firmware over-the-air rollout", title: "Firmware OTA", solution: "Signed delta updates rolled out in rings, with automatic rollback.", device: "desktop",
        details: ["A/B partitions, signed images", "Canary rings with health gates", "Delta updates to save bandwidth"], built: ["FreeRTOS", "MCUboot", "Mender"], still: "1517077304055-6e89abbf09b0" },
      { src: "/images/product-iot-telemetry.jpg", alt: "Industrial vibration and temperature telemetry", title: "Predictive maintenance", solution: "High-rate sensor streams with anomaly alerts before the line stops.", device: "desktop",
        details: ["50 Hz vibration + temperature", "Edge filtering on the gateway", "Anomaly model flags drift early"], built: ["Raspberry Pi", "Node-RED", "TimescaleDB"], still: "1562408590-e32931084e23" },
      { src: "/images/product-iot-app.jpg", alt: "Smart home companion app", title: "Companion app", solution: "One app to pair, control and update every device in the home.", device: "mobile",
        details: ["BLE pairing in under a minute", "Scenes, schedules and sharing", "Works locally when the internet doesn't"], built: ["Swift", "Kotlin", "BLE"], still: "1543512214-318c7553f230" },
    ],
    tools: ["C / C++", "Rust", "MicroPython", "ESP-IDF", "Zephyr", "FreeRTOS", "MQTT", "BLE", "LoRaWAN", "AWS IoT", "Node-RED", "Grafana"],
    skills: [
      "Embedded C/C++ & Rust firmware",
      "RTOS tasks, power & memory budgets",
      "BLE, Wi-Fi, Thread & LoRaWAN",
      "Secure boot & device identity",
      "OTA updates with rollback",
      "Sensor drivers & calibration",
      "Edge gateways & local processing",
      "MQTT / CoAP device messaging",
      "Fleet management & provisioning",
      "Time-series telemetry & alerting",
      "Companion mobile apps",
      "Hardware bring-up with partners",
    ],
    highlights: ["Low-power firmware", "Secure provisioning", "OTA you can trust", "Fleet telemetry", "Edge + cloud", "Companion apps"],
    experiences: [
      { title: "Connected consumer devices", detail: "Firmware, pairing and app for products that live in people's homes." },
      { title: "Smart building sensors", detail: "Room-level climate, occupancy and energy, wired into building schedules." },
      { title: "Asset & fleet tracking", detail: "GPS and cellular trackers with geofences, alerts and offline buffering." },
      { title: "Industrial telemetry", detail: "High-rate sensor streams from the line to dashboards and alerts." },
      { title: "OTA update pipelines", detail: "Signed, staged firmware rollouts with health gates and rollback." },
      { title: "Device identity & security", detail: "Secure boot, per-device certificates and key rotation." },
      { title: "Edge gateways", detail: "Local processing on Linux gateways so devices keep working offline." },
      { title: "Low-power design", detail: "Sleep states and radio budgets that stretch batteries to years." },
      { title: "Matter & smart home", detail: "Interoperable devices for Apple Home, Google Home and Home Assistant." },
      { title: "Prototype to production", detail: "From dev-board proof of concept to firmware ready for the factory." },
    ],
    platforms: [
      P("ESP32 · ESP-IDF", "espressif", "Wi-Fi + BLE nodes"),
      P("Arduino", "arduino", "Fast prototypes & tooling"),
      P("Raspberry Pi", "raspberrypi", "Linux edge gateways"),
      P("STM32", "stmicroelectronics", "Low-power MCUs"),
      P("Nordic nRF", "nordicsemiconductor", "BLE & Thread"),
      P("Zephyr RTOS", "", "Portable, secure firmware"),
      P("FreeRTOS", "", "Tasks on tiny chips"),
      P("Rust embedded", "rust", "Memory-safe firmware"),
      P("MQTT", "mqtt", "Device messaging"),
      P("AWS IoT Core", "", "Fleet, shadows, jobs"),
      P("Azure IoT Hub", "", "Enterprise device fleets"),
      P("Matter", "", "Interoperable smart home"),
      P("Home Assistant", "homeassistant", "Local-first automations"),
      P("LoRaWAN", "", "Long-range, low-power"),
    ],
    gallery: [
      { src: U("1580584126903-c17d41830450", 1600), title: "Red line", note: "Every trace has a job. So does every line of firmware." },
      { src: U("1473968512647-3e447244af8f", 1600), title: "Above the canopy", note: "Devices in the wild, reporting home." },
    ],
  };
  iot.products.forEach((p) => (p.still = U(p.still, 1400)));
  (window.STACKS = window.STACKS || []).push(iot);
  if (window.EDITORIAL && window.EDITORIAL.places) {
    const pl = window.EDITORIAL.places;
    const at = pl.findIndex((p) => p.slug === "contact");
    pl.splice(at < 0 ? pl.length : at, 0, { slug: "iot", src: U("1550751827-4bd374c3f58b", 1400), alt: "Circuit board rendered in light", label: "The board" });
  }
})();

/* Extra, tool-specific skills per stack (merged, de-duplicated). */
(function () {
  const MORE = {
    web: [
      "WordPress themes & custom plugins", "Headless WordPress (WPGraphQL)", "Webflow CMS & custom code", "Squarespace & Wix custom builds",
      "Framer launch sites", "Next.js App Router & server components", "TypeScript end to end", "Stripe Billing & usage-based pricing",
      "Multi-tenant data isolation", "SSO with SAML & OIDC", "Core Web Vitals & performance budgets", "Accessibility (WCAG 2.2 AA)",
      "Technical SEO, schema & sitemaps", "Storybook design systems", "End-to-end tests with Playwright",
    ],
    mobile: [
      "SwiftUI & UIKit", "Jetpack Compose", "React Native + Expo (EAS)", "Flutter & Dart", "Ionic & Capacitor",
      "Offline-first sync (SQLite, Realm)", "Push notifications (APNs, FCM)", "In-app purchases with RevenueCat", "Deep & universal links",
      "Widgets, Live Activities & App Clips", "Maps, location & geofencing", "Biometric auth & secure storage",
      "App Store & Google Play review, ASO", "Crash reporting & release health", "Accessibility (VoiceOver, TalkBack)",
    ],
    ecommerce: [
      "Shopify Liquid themes (OS 2.0)", "Shopify Hydrogen & Storefront API", "Checkout Extensibility & Shopify Functions", "Shopify Plus scripts & B2B",
      "WooCommerce custom plugins", "Squarespace Commerce customization", "Wix eCommerce & Velo", "Webflow Ecommerce", "BigCommerce multi-storefront",
      "Magento / Adobe Commerce migrations", "Product data & PIM integrations", "Algolia search & merchandising", "Klaviyo flows & segmentation",
      "Subscriptions with Recharge & Stripe", "Payments, tax & multi-currency", "ERP, 3PL & OMS integrations", "A/B testing & conversion optimization",
    ],
    automation: [
      "Zapier multi-step Zaps", "Make scenarios & routers", "Self-hosted n8n", "GoHighLevel funnels & workflows", "HubSpot workflows & custom objects",
      "Salesforce Flow & Apex integrations", "Zoho CRM & Creator", "Airtable & Notion ops databases", "Retool internal tools", "Bubble MVPs",
      "LLM apps with Claude & OpenAI", "RAG over company docs", "Tool-using agents & function calling", "Prompt evals & regression tests",
      "Document OCR & data extraction", "Twilio SMS & voice bots", "Webhooks, queues & retries",
    ],
    server: [
      "Node.js, Go & Python services", "REST, GraphQL & gRPC APIs", "PostgreSQL tuning & partitioning", "MongoDB data modeling", "Redis caching & job queues",
      "Kafka & event streaming", "AWS (ECS, Lambda, RDS, S3)", "Google Cloud (Cloud Run, BigQuery)", "Azure App Service & Functions",
      "Vercel, Netlify & Cloudflare Workers", "Docker & Kubernetes with Helm", "Terraform & GitOps", "OpenTelemetry tracing",
      "Prometheus & Grafana dashboards", "Zero-trust access & secrets management", "Backups, DR & incident runbooks",
    ],
    iot: [
      "ESP-IDF & Arduino firmware", "Zephyr & FreeRTOS", "Rust on microcontrollers (Embassy)", "STM32 & Nordic nRF bring-up",
      "Raspberry Pi & Linux gateways", "Yocto & embedded Linux images", "BLE GATT services", "Matter & Thread devices", "LoRaWAN networks",
      "MQTT broker & topic design", "AWS IoT Core & Azure IoT Hub", "MCUboot secure OTA", "Power profiling & sleep modes",
      "JTAG/SWD hardware debugging", "Sensor fusion & calibration", "Home Assistant integrations",
    ],
  };
  (window.STACKS || []).forEach((s) => {
    const seen = new Set((s.skills || []).map((x) => x.toLowerCase()));
    (MORE[s.slug] || []).forEach((x) => { if (!seen.has(x.toLowerCase())) { seen.add(x.toLowerCase()); (s.skills = s.skills || []).push(x); } });
  });
})();

/* Freelancer.com profile — public figures as listed on the profile (Dec 2026). */
window.SITE.freelancer = {
  url: "https://www.freelancer.com/u/floatingfish29",
  username: "FloatingFish29",
  name: "Christina",
  tagline: "Dream a life you love. I'll make it inevitable.",
  location: "Los Angeles",
  asOf: "Dec 2026",
  rating: 5.0,
  top: 3, // Top 3% of freelancers on the platform
  /* her Freelancer Recap 2026 card (front + back), figures exactly as printed on it */
  recap: {
    year: 2026, rarity: "1 in 390", title: "The Five-Star", wins: 39, countries: 5, milestones: 107,
    topSkill: "HTML · 14 projects", fastest: "Under 1 minute after posting", note: "Spotless record. Clients notice.",
    period: "1 Jan – 30 Nov 2026", front: "/images/fl-recap-front.jpg", back: "/images/fl-recap-back.jpg",
  },
  /* full text of public Freelancer.com reviews (one spelling fix: “nailded” → “nailed”) */
  testimonials: [
    {"quote": "It doesn’t get any better than this. Her knowledge of the components was off the charts. She got everything working together in a few hours. I’d been working on it for two weeks (without success). I’m going to buy some lotto tickets now. Clearly, this is my lucky day.", "who": "Bkusens1", "where": "United States", "project": "SMHUB Zigbee2MQTT IR Setup", "stack": "IoT", "date": "Nov 2026"},
    {"quote": "Christina has been fantastic to work with. As a start-up with no admin support, the automations she has built, particularly integrating Trello with JobAdder, have made an enormous difference. They have saved me countless hours of admin, allowing me to focus on growing my business and generating revenue. Nothing is ever too much trouble, she is incredibly responsive, and everything is clearly documented. I couldn’t recommend Christina highly enough and will definitely use her again.", "who": "liamj364", "where": "Australia", "project": "Automate JobAdder–Trello Workflow", "stack": "Automation", "date": "Nov 2026"},
    {"quote": "This is an Interim Review - still working together. When I posted, a number of talented people replied. Technically I could have picked anyone. But Christina sent me a picture during our initial chats which captured the essence of the project straight away. She understood the Story I wanted. The initial look wow’d us. The Architecture of the game she nailed and Christina opened our eyes to what we could achieve. We are excited to move forward to nail a better story. She has made us better.", "who": "gary3169", "where": "United Kingdom", "project": "Blackout Ridge Emergency Escape Game", "stack": "Web", "date": "Sep 2026"},
    {"quote": "Very easy to work with Christina. She was lightning fast, great communication and fixed our conversion tracking issue. Will use again!", "who": "amandabutler78", "where": "United States", "project": "Google Ads Audit and Conversion Tracking Fix", "stack": "Web", "date": "Oct 2026"},
    {"quote": "I asked for a Shopify website for a new apparel company and she nailed it!", "who": "BadEarl", "where": "United States", "project": "Shopify Fashion Store Setup", "stack": "E‑commerce", "date": "Sep 2026"},
    {"quote": "She jumped right on the task and had the issues fixed in quick order.", "who": "aetherly", "where": "United States", "project": "Fix Zapier Errors", "stack": "Automation", "date": "Oct 2026"},
  ],
  onTime: 100,
  onBudget: 100,
  completion: 100,
  badges: [
    { key: "preferred", name: "Preferred Freelancer", note: "Invited to Freelancer's Preferred Freelancer Program and passed its SLA exam." },
    { key: "verified", name: "Verified", note: "Identity, payment, phone and email verified by Freelancer." },
    { key: "shareholder", name: "Foundation Shareholder", note: "Holds the Freelancer Foundation Shareholder insignia." },
  ],
  skills: ["Shopify", "WooCommerce", "Squarespace", "WordPress", "Next.js", "React.js", "TypeScript", "Node.js", "Supabase", "PostgreSQL",
    "React Native", "Flutter", "Swift", "SwiftUI", "Android", "iOS Development", "n8n", "Zapier", "Make.com", "Zoho CRM", "Salesforce.com",
    "LLM Integration", "AI Automation", "Amazon Web Services", "Microsoft Azure", "Stripe", "API Integration", "PCB Layout", "Figma", "Web Security"],
};

/* Past work per stack — real Freelancer.com projects (review quoted from the client), live client sites
   (screenshots in /images/work), portfolio pieces, and clearly-labelled studio concepts. */
(function () {
  const C = (r, t, d, tags, q) => ({ kind: "client", r, t, d, tags, q });
  const F = (t, d, tags) => ({ kind: "portfolio", t, d, tags });
  const S = (t, d, tags) => ({ kind: "concept", t, d, tags });
  const app = (o, url, k, by, rating, count) => Object.assign(o, { app: { url, by, rating, count, icon: `/images/work/app-${k}-icon.jpg`, shots: [1, 2, 3].map((n) => `/images/work/app-${k}-${n}.jpg`) } });
  const live = (o, url, k) => Object.assign(o, { live: { url, host: new URL(url).hostname.replace(/^www\./, ""), d: `/images/work/live-${k}-d.jpg?v=2`, m: `/images/work/live-${k}-m.jpg?v=2` } });

  const BOOKS = () => live(C(5, "Dominion Books — an author's book shop",
    "A multi-page site for an author's book: the story, a free sample, reader reviews and ordering with PayPal — set up so the author can run it himself.",
    ["Vite", "PayPal", "Vercel", "Email"],
    "I am very pleased with her patience working with a technically challenged senior. She did a great job!"), "https://www.howardwilliamsbooks.com/", "howardwilliamsbooks");
  const DTF = () => live(C(5, "No Limits — DTF gang-sheet builder",
    "A custom Shopify app: customers upload artwork, arrange it on 22-inch film, remove backgrounds, auto-pack the sheet and pay by the foot — with local pickup or UPS shipping at checkout.",
    ["Shopify app", "Fabric.js", "UPS", "Checkout"],
    "She did an excellent job on the website. I would recommend Christina to everyone."), "https://nolimitsdtftransfers.com/", "nolimitsdtftransfers");

  const PAST = {
    web: [
      BOOKS(),
      DTF(),
      C(5, "Website design, build & cloud hosting plan",
        "A second project with a returning client: we wrote the design plan, then delivered every item on it — site design, build, domain and a cloud server to host it.",
        ["Website design", "HTML", "Hosting", "InDesign"],
        "My only concern is that if too many of you reading this hire her, she won't have time to work with me on our next project. She is EXCELLENT."),
      C(5, "WordPress & WooCommerce backend, ongoing",
        "Backend partner for two established WooCommerce sites — memberships, subscriptions and digital products, plus the custom functionality the plugins couldn't do.",
        ["WordPress", "WooCommerce", "PHP", "Payments"],
        "She's knowledgeable, professional, responsive, and knows how to identify and solve problems."),
      C(5, "Nonprofit website redesign",
        "A dated Wix site rebuilt page by page: a cleaner structure that walks visitors through the story and towards the donate button.",
        ["Wix", "Web design", "IA", "Donations"],
        "The website met all our expectations, and more."),
      C(5, "Google Ads conversion tracking, fixed",
        "A law firm's campaigns reported almost no conversions despite real leads. We traced the break across the CMS, Tag Manager and Calendly, fixed it and documented it.",
        ["Google Ads", "GTM", "Analytics", "JavaScript"],
        "She was lightning fast, great communication and fixed our conversion tracking issue. Will use again!"),
    ],
    mobile: [
      app(C(0, "CocoonWeaver — voice notes, privately",
        "A calm, private voice-notes app for iPhone: speak a thought and it's transcribed on the device and sorted into colour-coded “cocoons” — no account, nothing leaves the phone. Featured by Apple as App of the Day and an Editors' Choice.",
        ["iOS", "Voice capture", "On-device transcription", "Privacy"]), "https://apps.apple.com/us/app/cocoonweaver-audio-notes/id1464144628", "cocoonweaver", "The Origin AG", 4.6, "321"),
      app(C(0, "Tide Guide — tides & marine weather",
        "Tide and marine-weather charts for thousands of stations worldwide, on iPhone, iPad, Apple Watch and Mac — full-screen charts, monthly tables and widgets. An Apple Design Award and App Store App of the Year finalist.",
        ["iOS", "watchOS", "Charts", "Widgets"]), "https://apps.apple.com/us/app/tide-guide-charts-tables/id1406371071", "tideguide", "Condor Digital", 4.7, "10.5K"),
      app(C(0, "NowPlaying — music discovery with liner notes",
        "A new record every day, then everything about it: who played bass, where it was recorded, what it samples — artist profiles and liner notes built on Apple Music. App Store featured.",
        ["iOS", "Apple Music", "Discovery", "Content"]), "https://apps.apple.com/us/app/nowplaying-music-discovery/id1596487035", "nowplaying", "Modum B.V.", 4.6, "198"),
      C(5, "Power Apps production fix & new features",
        "An in-production business app with a ComboBox that wouldn't filter. Fixed it, added the missing field, then kept going into a second milestone.",
        ["Power Apps", "App development", "Data"],
        "Delivered our first milestone very quickly, and even worked over the weekend on our second milestone."),
      Object.assign(C(5, "Blackout Ridge — emergency escape game",
        "A story-led escape game set in a remote emergency relay station. We shaped the look, the game architecture and the level flow from the first sketch.",
        ["Game design", "Level design", "Game art", "Programming"],
        "Christina sent me a picture during our initial chats which captured the essence of the project straight away. She has made us better."), { qn: "Interim review" }),
      F("Full-stack web & mobile apps",
        "Web and mobile apps built end to end — UI, API, database, authentication, dashboards and payments — tested and deployed across phone, tablet and desktop.",
        ["React Native", "APIs", "Auth", "Payments"]),
    ],
    ecommerce: [
      live(C(5, "Bad Earl — Shopify store for an apparel brand",
        "From a bare Shopify install to a fashion-first store: theme, collections, size and colour variants, size guides, shipping, payments and SEO basics.",
        ["Shopify", "Theme", "Variants", "SEO"],
        "I asked for a Shopify website for a new apparel company and she nailed it!"), "https://badearlapparel.com/", "badearlapparel"),
      live(C(5, "Surcam — dental implant store",
        "A medical-grade catalogue for clinics and labs: implant systems by clinical indication, SKU search and paste-a-list ordering, connection-based browsing and a calm, trustworthy checkout.",
        ["Shopify", "Catalogue", "SKU search", "B2B"]), "https://surcamdental.shop/", "surcamdental"),
      DTF(),
      live(C(0, "Big Joe — lounge furniture storefront",
        "A Shopify storefront for a 30-year-old bean-bag and lounge furniture brand: best-seller rails, colour swatches, seasonal sales and rich product pages.",
        ["Shopify", "Merchandising", "Promotions", "PDP"]), "https://buybigjoe.com/", "buybigjoe"),
      C(5, "WooCommerce memberships & subscriptions",
        "Memberships, recurring subscriptions and digital downloads configured and extended on WooCommerce, with payment gateways and custom backend logic.",
        ["WooCommerce", "Subscriptions", "PHP", "Gateways"],
        "She works quickly, communicates clearly, and pays attention to the details."),
    ],
    automation: [
      C(5, "Recruitment pipeline: document checks on autopilot",
        "For a medical recruiter: each new job checks candidates against the document list for that role and emails a personalised request for anything missing.",
        ["JobAdder", "Trello", "Make.com", "Zapier"],
        "She's helped clear a significant admin backlog and set up automations that have freed up my time to focus on recruiting, candidates and clients."),
      C(5, "JobAdder ↔ Trello sync with reminders",
        "Jobs created or changed in either system appear in the other automatically, with timely nudges so nothing slips — fully documented for a team with no admin support.",
        ["API", "Workflow", "Docs", "Zapier"],
        "They have saved me countless hours of admin, allowing me to focus on growing my business and generating revenue."),
      C(5, "AI assistant inside a sales CRM, made reliable",
        "The CRM's assistant summarised customers and drafted replies — when it worked. We hardened the OpenAI integration, error handling and prompts behind a FastAPI service.",
        ["Python", "FastAPI", "OpenAI", "MySQL"],
        "Super fast, very patient, and delivered excellent quality work."),
      C(5, "Zapier flows rescued after an API retirement",
        "Two production Zaps died when Zapier retired its legacy IMAP and Webhook apps. Migrated both to current integrations posting into the client's REST API.",
        ["Zapier", "IMAP", "REST API", "Webhooks"],
        "She jumped right on the task and had the issues fixed in quick order."),
      C(5, "LinkedIn admin taken off a founder's plate",
        "Unwanted admin stripped out of a start-up founder's daily LinkedIn routine, with the procedure written up so it stays that way.",
        ["LinkedIn", "Admin", "Process"],
        "Christina has been an absolute dream to work with… fantastic at taking that workload off my shoulders, saving me valuable time."),
    ],
    server: [
      C(5, "Financial model for mobile-home communities",
        "An investment model covering rent roll, occupancy, operating costs and capex, returning NOI, ROI, IRR and cash-on-cash for each community.",
        ["Excel", "Financial modelling", "Real estate"],
        "Her project exceeded our expectations. Highly recommended."),
      C(5, "Sales data analysis & reporting",
        "Order totals, revenue by region and rep, average order value, top customers and status counts — in pivot tables and charts that update with new data.",
        ["Excel", "Google Sheets", "Pivot tables", "Charts"],
        "Her expertise in Excel and Google Sheets is impressive, and the entire process is smooth from start to finish."),
      C(5, "2,000 LinkedIn profiles into a candidate database",
        "Research, not copy-paste: 2,000 professional profiles reviewed, filled out and structured for a recruiter's database — in a week.",
        ["Research", "Data", "Excel", "LinkedIn"],
        "This project had been sitting on the back burner for five months… Christina got it done in just one week!"),
      C(5, "A year of taxi operations, organised",
        "A taxi company's raw yearly trip data sorted and categorised into spreadsheets, with pickup-time averages it could finally act on.",
        ["Excel", "VBA", "Data cleaning", "Analysis"],
        "Her ability to identify, sort, organize and categorize raw taxi data to Excel spreadsheets is incredible."),
      C(5, "QuickBooks rules for card statements",
        "Categories and bank rules built from how charges actually appear on the statement, so each monthly import lands in the right expense bucket by itself.",
        ["QuickBooks", "Bookkeeping", "Rules"],
        "She was an easy person to work with and completed the task to my satisfaction."),
    ],
    iot: [
      C(5, "Zigbee2MQTT IR blaster on an SMHUB",
        "From nothing installed to a working hub: firmware, Zigbee2MQTT running on the device itself, IR pairing and commands over MQTT.",
        ["Zigbee", "MQTT", "Embedded", "Linux"],
        "Her knowledge of the components was off the charts. She got everything working together in a few hours. I'd been working on it for two weeks (without success)."),
      S("Forest-edge sensors over LoRaWAN",
        "Solar sensors reporting soil moisture and temperature every 15 minutes from places with no Wi-Fi or mobile signal.",
        ["LoRaWAN", "Low power", "Solar", "Dashboards"]),
      S("ESP32 firmware with safe OTA updates",
        "Signed over-the-air updates with automatic rollback, so a bad release never bricks a device in the field.",
        ["ESP32", "C++", "OTA", "Security"]),
      S("Cold-chain monitoring for a café group",
        "Fridges across several sites: temperature alerts by text before stock spoils, and an automatic daily log for inspections.",
        ["Sensors", "Alerts", "Home Assistant", "Reports"]),
    ],
  };
  (window.STACKS || []).forEach((s) => { s.past = PAST[s.slug] || []; });
})();

/* Plain-language introductions and section headings, one set per stack.
   plain: who it's for, the problem it solves, what the client gets.
   heads: [words, accented words] for the platforms, concept screens, skills and patterns sections. */
(function () {
  const COPY = {
    web: {
      plain: {
        who: "Founders, small businesses and teams who need a website or web app that does real work: taking orders, signing people in, showing their data.",
        problem: "Website builders stop short, or the site you have has become slow, fragile and hard to change.",
        get: "A working product built end to end (design, front end, back end, database, sign-in and payments), hosted, documented and handed over so your team can run it.",
      },
      heads: { platforms: ["Hosting, CMSs and", "payments we wire in."], product: ["Concept screens for", "web apps and SaaS."], skills: ["From front end", "to database."], patterns: ["Web problems we", "solve often."] },
    },
    mobile: {
      plain: {
        who: "Businesses and founders who want an app on iPhone and Android, or need an existing app fixed and extended.",
        problem: "Apps are easy to start and hard to finish: offline use, sign-in, store review and keeping it updated after launch.",
        get: "An app ready for the App Store and Google Play, with the screens, data sync, notifications and release setup to keep shipping updates.",
      },
      heads: { platforms: ["Stores, SDKs and", "services we ship to."], product: ["Concept screens for", "apps people keep."], skills: ["From first sketch", "to store release."], patterns: ["App problems we", "solve often."] },
    },
    ecommerce: {
      plain: {
        who: "Brands and shops selling online on Shopify, WooCommerce or a custom store.",
        problem: "Stores that look good but are hard to run day to day, or that lose buyers between the product page and checkout.",
        get: "A store set up for how you actually sell (catalogue, variants, payments, shipping and email), plus custom features when no plugin does the job.",
      },
      heads: { platforms: ["Shopify, WooCommerce and", "the tools around them."], product: ["Concept screens for", "stores that convert."], skills: ["From catalogue", "to delivery."], patterns: ["Store problems we", "solve often."] },
    },
    automation: {
      plain: {
        who: "Teams buried in repeat admin: recruiters, agencies, sales teams and busy founders.",
        problem: "Copying data between tools, chasing documents and sending the same emails by hand, or automations that broke and nobody knows how to fix.",
        get: "Workflows that move the data for you, AI assistants with checks and a human sign-off where it matters, and written notes so your team can see what runs and why.",
      },
      heads: { platforms: ["Zapier, Make, OpenAI and", "the apps you run."], product: ["Concept screens for", "workflows and assistants."], skills: ["From trigger", "to approval."], patterns: ["Admin we take", "off your plate."] },
    },
    server: {
      plain: {
        who: "Businesses whose numbers live in spreadsheets, accounting tools and databases, and product teams that need a dependable backend.",
        problem: "Data spread across files nobody fully trusts, reports that take days, and systems that are hard to change or keep running.",
        get: "Clean, organised data and reports you can act on (financial models, analysis, bookkeeping rules) and, for products, APIs, databases and hosting set up to stay up.",
      },
      heads: { platforms: ["Databases, clouds and", "data tools."], product: ["Concept screens for", "data and operations."], skills: ["From raw data", "to report."], patterns: ["Data problems we", "solve often."] },
    },
    iot: {
      plain: {
        who: "Hardware makers, smart-home owners and businesses connecting sensors, hubs and devices.",
        problem: "Getting devices, firmware, wireless networks and the cloud to work together, and keeping them updated once they're out in the field.",
        get: "Working firmware, device setup and pairing, a clear path for data from device to dashboard, and safe over-the-air updates.",
      },
      heads: { platforms: ["Chips, radios and", "IoT clouds."], product: ["Concept screens for", "connected products."], skills: ["From firmware", "to dashboard."], patterns: ["Device problems we", "solve often."] },
    },
  };
  (window.STACKS || []).forEach((s) => Object.assign(s, COPY[s.slug] || {}));
})();
