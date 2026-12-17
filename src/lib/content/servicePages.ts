import type { FAQItem } from "@/lib/schema";

/**
 * Dedicated service landing pages at /services/<slug>. One page per search
 * intent ("custom software development company", "SaaS development company"…),
 * each built answer-first: a plain definition, what we build, when it fits,
 * cost and timeline, then FAQ.
 *
 * Copy rule (see .agents/context/company-and-brand.md): every factual claim
 * about Bloom Matrix here comes from the approved brand file or the Nov 2026
 * briefs. No client names, no numbers and no guarantees that are not in those
 * sources. If you need a new claim, ask the team first.
 */

export type ServiceBullet = { title: string; body: string };

export type ServicePage = {
  slug: string;
  /** Short name used in menus, breadcrumbs and link lists. */
  name: string;
  /** schema.org serviceType. */
  serviceType: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Answer-first block: the question people ask, and a direct answer. */
  definitionQuestion: string;
  definition: string;
  buildHeading: string;
  build: ServiceBullet[];
  fitHeading: string;
  fit: string[];
  /** Cost and timeline, in plain words. */
  cost: string;
  /** Why Bloom Matrix for this service, tied to something we actually run. */
  proof: string;
  faqs: FAQItem[];
  /** Slugs of the other service pages most related to this one. */
  related: string[];
};

/** The lifecycle is the same for every service. */
export const SERVICE_PROCESS: ServiceBullet[] = [
  {
    title: "Discover",
    body: "A free discovery call to understand the problem, the people who will use the software and what a good result looks like. You then get a written quote with scope and timeline.",
  },
  {
    title: "Design",
    body: "Screens, flows and the technical architecture are worked out and agreed before development starts, so changes happen on paper and not in code.",
  },
  {
    title: "Build",
    body: "Engineering against the agreed scope, with AI built in where it helps the product do its job.",
  },
  {
    title: "Deploy",
    body: "Launch on cloud infrastructure, and on the app stores where there is a mobile app.",
  },
  {
    title: "Evolve",
    body: "We stay on after launch to support, maintain and keep improving the product as your business changes.",
  },
];

const OWNERSHIP_FAQ: FAQItem = {
  question: "Who owns the code?",
  answer: "Ownership is agreed in writing in the project agreement before work starts.",
};

const START_FAQ: FAQItem = {
  question: "How do we start?",
  answer:
    "Message us on WhatsApp or fill in the contact form. We begin with a free discovery call to understand what you need, then send a written quote.",
};

const QUOTE_SENTENCE =
  "Each project is quoted after a free discovery call, based on scope and timeline, and you get a clear written quote before any work starts.";

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    serviceType: "Custom software development",
    title: "Custom Software Development Company in Coimbatore | Bloom Matrix",
    metaDescription:
      "Custom software development company. We design, build and run web software, business portals, internal systems and APIs around your requirements, with AI built in.",
    eyebrow: "Custom software development",
    h1: "Custom software development, built around how your business works.",
    intro:
      "Bloom Matrix is an AI-first custom software development company based in Coimbatore, India. We design, build and run web applications, business portals, internal systems and APIs from your exact requirements, and we stay on as your long-term technology partner after launch.",
    definitionQuestion: "What is custom software development?",
    definition:
      "Custom software development means designing and building software for one business's exact processes, data and customers, instead of buying a ready-made product used by many companies. You decide what it does, and it changes when your business changes. In the UK it is usually called bespoke software development.",
    buildHeading: "What we build",
    build: [
      {
        title: "Enterprise and business applications",
        body: "the systems a company runs on every day, built around its own way of working.",
      },
      {
        title: "Customer platforms and business portals",
        body: "logins where your customers, partners or staff can see, do and track what they need.",
      },
      {
        title: "Internal systems",
        body: "tools that replace spreadsheets and manual steps in operations, sales and reporting.",
      },
      {
        title: "APIs and integrations",
        body: "the layer that connects your software to payment gateways, WhatsApp, CRM, ERP and accounting tools.",
      },
      {
        title: "Platform engineering and architecture",
        body: "a product architecture designed to be scalable, maintainable and secure from day one.",
      },
    ],
    fitHeading: "When custom software is the right choice",
    fit: [
      "The way you quote, schedule, deliver or serve customers is what makes you different, and a generic tool would flatten it.",
      "You pay for several tools that do not talk to each other, and staff copy data between them by hand.",
      "Per-user subscription costs keep rising as the team grows.",
      "You need to own your data and decide your own roadmap.",
      "You want AI built into the way you work, not added on the side.",
    ],
    cost: `${QUOTE_SENTENCE} Most projects take 6 to 16 weeks, depending on scope. Larger systems are usually released in phases, starting with the part that matters most.`,
    proof:
      "We treat software as a product, not a one-off project. We build and run our own products, including Anril, our AI revenue platform, and a live consumer marketplace app, so we know what it takes to keep software working after launch and not only to ship it.",
    faqs: [
      {
        question: "How much does custom software development cost?",
        answer:
          "Each project is quoted after a free discovery call, based on scope and timeline. We share a clear written quote before any work starts.",
      },
      {
        question: "How long does it take to build custom software?",
        answer:
          "Most projects take 6 to 16 weeks, depending on scope. We share a timeline after the free discovery call.",
      },
      {
        question: "Is custom software better than off-the-shelf software?",
        answer:
          "Not always. If a well-known tool already does most of what you need, buy it. Custom software is worth it when your process is your advantage, when your tools do not connect, or when subscription costs keep climbing as you grow.",
      },
      {
        question: "Can you add AI to software we already use?",
        answer:
          "Yes. We can add AI assistants, automation and data dashboards to the systems you already use.",
      },
      OWNERSHIP_FAQ,
    ],
    related: ["saas-development", "mobile-app-development", "business-automation"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    serviceType: "Mobile app development",
    title: "Mobile App Development Company in Coimbatore | Bloom Matrix",
    metaDescription:
      "Mobile app development company. We design, build and run Android, iOS and web apps, including marketplace apps with payments, and keep them running after launch.",
    eyebrow: "Mobile app development",
    h1: "Mobile app development, from first idea to launch and beyond.",
    intro:
      "Bloom Matrix is an AI-first mobile app development company based in Coimbatore, India. We design, build and run Android, iOS and web apps from your requirements, and we keep them working after launch as your long-term technology partner.",
    definitionQuestion: "What does a mobile app development company do?",
    definition:
      "A mobile app development company designs, builds, tests and launches apps for Android and iOS phones, usually together with the web admin panel and the server software behind them. A good one also stays on after launch, because an app needs hosting, security updates and improvements for as long as people use it.",
    buildHeading: "What we build",
    build: [
      {
        title: "Business apps",
        body: "apps for your customers or your team, with logins, bookings, payments, notifications and dashboards.",
      },
      {
        title: "Marketplace and consumer apps",
        body: "apps that connect users with providers or experts, with messaging and in-app payments.",
      },
      {
        title: "Android, iOS and web together",
        body: "one product across phones and the browser, with the admin panel your team needs to run it.",
      },
      {
        title: "AI inside the app",
        body: "assistants that answer users, voice features and personalised experiences where they help.",
      },
      {
        title: "After-launch running",
        body: "hosting, app store releases, security updates and steady improvements.",
      },
    ],
    fitHeading: "When to build an app",
    fit: [
      "Your customers need to book, pay, track or message you from their phone.",
      "Your field or operations team needs a tool that works on the move.",
      "You are launching a marketplace or a consumer product.",
      "Your existing app is slow, hard to change or no longer supported.",
    ],
    cost: `${QUOTE_SENTENCE} Most apps take 6 to 16 weeks, depending on scope. The fastest way to control cost is to launch with the features users need on day one, then add the rest once you see how people use the app.`,
    proof:
      "We do not only build apps for clients. We designed, built and run a live consumer marketplace app on Android and the web that connects users with 150+ experts through text and voice messages, with in-app payments. Running our own app is how we know what breaks after launch and how to prevent it.",
    faqs: [
      {
        question: "How long does it take to build an app?",
        answer:
          "Most projects take 6 to 16 weeks, depending on scope. We share a timeline after the free discovery call.",
      },
      {
        question: "How much does mobile app development cost?",
        answer:
          "Each project is quoted after the discovery call, based on scope and timeline. We share a clear written quote before any work starts.",
      },
      {
        question: "Do you build for both Android and iOS?",
        answer:
          "Yes. We build Android, iOS and web apps, and we advise on the right approach for your users and budget during the discovery call.",
      },
      {
        question: "Do you maintain the app after launch?",
        answer:
          "Yes. We stay on to run, support and improve the app after launch. Support and ongoing product evolution are part of how we work.",
      },
      OWNERSHIP_FAQ,
    ],
    related: ["custom-software-development", "ai-development", "saas-development"],
  },
  {
    slug: "ai-development",
    name: "AI Development",
    serviceType: "AI development",
    title: "AI Development Company in Coimbatore: AI Assistants & Agents",
    metaDescription:
      "AI development company. We build AI assistants, AI agents and voice AI that answer customers on WhatsApp, Instagram and your website, and qualify leads.",
    eyebrow: "AI development",
    h1: "AI assistants and agents that solve real business problems.",
    intro:
      "Bloom Matrix is an AI-first technology company based in Coimbatore, India. We build AI assistants, AI agents, voice AI and knowledge systems that plug into how your business already works, and we scope every AI project around a measurable business outcome.",
    definitionQuestion: "What is an AI assistant for business?",
    definition:
      "An AI assistant for business is software that understands a customer's question in plain language and answers it using your own information, on channels such as WhatsApp, Instagram and your website, at any hour. An AI agent goes one step further: it also takes actions, such as qualifying a lead, booking a slot or updating a CRM record.",
    buildHeading: "What we build",
    build: [
      {
        title: "AI assistants and conversational AI",
        body: "answer enquiries on WhatsApp, Instagram and your website around the clock, using your own information.",
      },
      {
        title: "AI agents",
        body: "qualify leads and carry out routine steps before your team needs to step in.",
      },
      {
        title: "Voice AI",
        body: "AI that speaks with callers, including AI telecalling.",
      },
      {
        title: "Knowledge systems and LLM integration",
        body: "connect large language models to your documents and data, so answers come from your information.",
      },
      {
        title: "AI inside existing software",
        body: "add assistants, automation and dashboards to the systems you already use.",
      },
    ],
    fitHeading: "When AI is worth building",
    fit: [
      "Enquiries arrive at all hours and many go unanswered or are answered late.",
      "Your team repeats the same answers and the same qualifying questions every day.",
      "Leads go cold between the first message and the first call.",
      "Useful knowledge is locked in documents that staff have to search by hand.",
    ],
    cost: `${QUOTE_SENTENCE} Adding an assistant to an existing system is usually a smaller project than building a new product, and it is scoped the same way: by the outcome it must deliver.`,
    proof:
      "AI is not a side offering for us. We built and run Anril, our own AI-powered revenue acceleration platform, which combines conversational AI on WhatsApp, Instagram and web chat with AI telecalling, CRM, lead management and workflow automation. The same engineering goes into the AI we build for clients.",
    faqs: [
      {
        question: "Can you add AI to our existing software?",
        answer:
          "Yes. We can add AI assistants, automation and data dashboards to the systems you already use.",
      },
      {
        question: "Which channels can an AI assistant work on?",
        answer:
          "AI assistants can answer enquiries on WhatsApp, Instagram and your website 24/7, and qualify leads before your team calls.",
      },
      {
        question: "What is the difference between an AI assistant and an AI agent?",
        answer:
          "An AI assistant answers questions. An AI agent also takes actions, such as qualifying a lead or updating a record, as part of a workflow.",
      },
      {
        question: "Do you have your own AI product?",
        answer:
          "Yes. Anril is Bloom Matrix's AI-powered revenue acceleration platform, combining conversational AI, AI telecalling, CRM, lead management and workflow automation.",
      },
      START_FAQ,
    ],
    related: ["business-automation", "saas-development", "custom-software-development"],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    serviceType: "SaaS development",
    title: "SaaS Development Company in Coimbatore | Bloom Matrix",
    metaDescription:
      "SaaS development company that runs its own SaaS product. We build multi-tenant SaaS platforms with logins, billing and dashboards, ready to grow.",
    eyebrow: "SaaS development",
    h1: "SaaS product development, by a team that runs its own SaaS.",
    intro:
      "Bloom Matrix is an AI-first SaaS development company based in Coimbatore, India. We design, build and run multi-tenant SaaS platforms with logins, billing and dashboards, built to grow from the first few customers to many without a rewrite.",
    definitionQuestion: "What is a SaaS development company?",
    definition:
      "A SaaS development company builds software that customers subscribe to and use over the internet, instead of installing it. The core of the work is multi-tenant architecture: one platform that serves many customer accounts at once, keeps each customer's data separate, and handles sign-up, billing and roles for all of them.",
    buildHeading: "What we build",
    build: [
      {
        title: "Multi-tenant SaaS architecture",
        body: "one platform, many customers, with each customer's data and settings kept separate.",
      },
      {
        title: "Logins, roles, billing and dashboards",
        body: "the parts every SaaS product needs before its first paying customer.",
      },
      {
        title: "CRM and lead management platforms",
        body: "software that captures, routes and follows up enquiries.",
      },
      {
        title: "Customer engagement and revenue platforms",
        body: "products that manage conversations and turn them into revenue activity.",
      },
      {
        title: "Workflow and operational platforms",
        body: "SaaS tools that run a process end to end for many organisations.",
      },
    ],
    fitHeading: "When to build a SaaS product",
    fit: [
      "You have solved a problem for your own business and other companies have the same problem.",
      "You sell a service that could be delivered as a subscription product.",
      "You are a startup with a product idea and need a first version in front of customers.",
      "Your current product was built for one customer and now has to serve many.",
    ],
    cost: `${QUOTE_SENTENCE} Most first versions take 6 to 16 weeks, depending on scope. We usually recommend launching the smallest version customers will pay for, then growing it with what you learn.`,
    proof:
      "We build SaaS for clients and we run SaaS of our own. Anril, our AI-powered revenue acceleration platform, is a multi-tenant SaaS product where each customer connects and manages their own communication channels and business data. The decisions that keep a SaaS product stable as it grows are ones we live with every day.",
    faqs: [
      {
        question: "What does a SaaS development company build?",
        answer:
          "Multi-tenant software that many customers subscribe to and use online, including the logins, roles, billing and dashboards around the core product.",
      },
      {
        question: "How long does it take to build a SaaS product?",
        answer:
          "Most projects take 6 to 16 weeks, depending on scope. We share a timeline after the free discovery call.",
      },
      {
        question: "How much does SaaS development cost?",
        answer:
          "Each project is quoted after the discovery call, based on scope and timeline. We share a clear written quote before any work starts.",
      },
      {
        question: "Does Bloom Matrix have its own SaaS product?",
        answer:
          "Yes. Anril is Bloom Matrix's multi-tenant SaaS platform for AI-powered revenue acceleration. Each customer manages their own channels and data independently.",
      },
      OWNERSHIP_FAQ,
    ],
    related: ["custom-software-development", "ai-development", "data-analytics"],
  },
  {
    slug: "business-automation",
    name: "Business Automation",
    serviceType: "Business process automation",
    title: "Business Process Automation Services | Bloom Matrix",
    metaDescription:
      "Business automation from Bloom Matrix: connect your tools and remove manual work in sales, operations and reporting using AI, APIs, WhatsApp and CRM automation.",
    eyebrow: "Business automation",
    h1: "Business automation that removes the manual work.",
    intro:
      "Bloom Matrix automates the workflows that quietly take the most hours. We connect your tools and remove manual work in sales, operations and reporting using AI, API integrations, messaging platforms and CRM automation.",
    definitionQuestion: "What is business process automation?",
    definition:
      "Business process automation means using software to carry out repeated steps that people currently do by hand, such as copying data between systems, sending follow-up messages, assigning leads or preparing reports. The goal is that your team spends its time on judgment calls, not data entry.",
    buildHeading: "What we automate",
    build: [
      {
        title: "Sales and lead follow-up",
        body: "capture every enquiry, reply at once, qualify it and route it to the right person.",
      },
      {
        title: "Messaging workflows",
        body: "automated conversations and updates on channels such as WhatsApp.",
      },
      {
        title: "CRM automation",
        body: "records that update themselves, with reminders and next steps created for your team.",
      },
      {
        title: "Tool-to-tool integration",
        body: "APIs that pass data between the systems you already use, so nobody retypes it.",
      },
      {
        title: "Internal processes and reporting",
        body: "approvals, hand-offs and reports that run without someone chasing them.",
      },
    ],
    fitHeading: "Signs a process should be automated",
    fit: [
      "Staff copy the same data between two or more systems.",
      "Follow-ups depend on someone remembering to send them.",
      "Reports are built by hand every week or month.",
      "Mistakes creep in at the points where work is handed from one person or tool to another.",
    ],
    cost: `${QUOTE_SENTENCE} Automation projects are often smaller than a full build, because they work with the tools you already have. We usually start with the one process that costs the most time.`,
    proof:
      "Workflow automation is a core part of Anril, the AI revenue platform we built and run ourselves, where enquiries are answered, qualified, routed and logged without manual steps. We bring that same practice to automating our clients' processes.",
    faqs: [
      {
        question: "Which business processes can be automated?",
        answer:
          "Most repeated, rule-based work: lead follow-up, messaging, CRM updates, data transfer between tools, approvals and reporting in sales and operations.",
      },
      {
        question: "Do we have to replace our existing tools?",
        answer:
          "No. We connect the tools you already use and remove the manual work between them.",
      },
      {
        question: "Can automation use AI?",
        answer:
          "Yes. We combine AI with APIs, messaging platforms and CRM automation, so steps that need understanding a message can be automated too.",
      },
      {
        question: "How is pricing decided?",
        answer: "Each project is quoted after the discovery call, based on scope and timeline.",
      },
      START_FAQ,
    ],
    related: ["ai-development", "data-analytics", "custom-software-development"],
  },
  {
    slug: "data-analytics",
    name: "Data & Analytics",
    serviceType: "Data analytics and business intelligence",
    title: "Data Analytics & Dashboard Development | Bloom Matrix",
    metaDescription:
      "Data analytics and dashboard development from Bloom Matrix: business intelligence, executive dashboards and reporting that bring your numbers into one place.",
    eyebrow: "Data and analytics",
    h1: "Dashboards that show your numbers in one place.",
    intro:
      "Bloom Matrix builds business intelligence and analytics systems that go beyond static reports: executive dashboards and decision tools that show what your business needs to act on, when it needs to act on it.",
    definitionQuestion: "What is a business intelligence dashboard?",
    definition:
      "A business intelligence dashboard is a screen that brings a company's key numbers together from its different systems, such as sales, operations and finance, and keeps them up to date. Instead of asking for a report and waiting, the people who run the business can see what is happening and decide.",
    buildHeading: "What we build",
    build: [
      {
        title: "Executive dashboards",
        body: "the handful of numbers leadership needs, current and in one place.",
      },
      {
        title: "Business intelligence and reporting",
        body: "reports that build themselves from your live data instead of from spreadsheets.",
      },
      {
        title: "Performance analytics",
        body: "how sales, teams, channels and campaigns are actually performing.",
      },
      {
        title: "Decision intelligence",
        body: "tools that surface what needs attention, not only what happened.",
      },
      {
        title: "Analytics inside your product",
        body: "dashboards built into the software and SaaS platforms we develop.",
      },
    ],
    fitHeading: "When you need a dashboard",
    fit: [
      "Your numbers live in several systems and nobody sees them together.",
      "Reports arrive too late to change a decision.",
      "Different people quote different figures for the same thing.",
      "Preparing the weekly or monthly report takes someone hours.",
    ],
    cost: `${QUOTE_SENTENCE} A dashboard on top of systems you already have is usually a contained project, and we scope it around the decisions it has to support.`,
    proof:
      "Analytics is built into the products we run. Anril, our AI revenue platform, includes analytics on enquiries, leads and team performance, so we build dashboards as part of working software, not as a separate reporting exercise.",
    faqs: [
      {
        question: "What data can a dashboard bring together?",
        answer:
          "Data from the systems you already use, such as sales, CRM, operations and finance tools, shown in one place.",
      },
      {
        question: "Can you add dashboards to software we already use?",
        answer:
          "Yes. We can add data dashboards, AI assistants and automation to the systems you already use.",
      },
      {
        question: "How is pricing decided?",
        answer: "Each project is quoted after the discovery call, based on scope and timeline.",
      },
      START_FAQ,
    ],
    related: ["business-automation", "saas-development", "ai-development"],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
