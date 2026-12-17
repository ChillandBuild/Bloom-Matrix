import type { FAQItem } from "@/lib/schema";
import { SITE_URL, WHATSAPP_URL } from "@/lib/site";
import { MORE_POSTS } from "@/lib/content/insightsMore";

/**
 * Insights (blog) posts. Each post gets its own page at /insights/<slug>, is
 * listed on /insights (newest first) and is added to the sitemap with its own
 * date automatically.
 *
 * To publish a post, add an entry below. `date` is ISO (YYYY-MM-DD); `updated`
 * is optional and only needed when a post is edited after publishing. The
 * body is a list of blocks (paragraphs, subheadings, lists, tables), which
 * keeps posts plain data with no markup to break. Text may use two inline
 * marks: **bold** and [link text](https://…). `faqs` is the FAQ at the end of
 * the post; it is rendered as an accordion and emitted as FAQPage schema.
 */

export type InsightBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type InsightPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  body: InsightBlock[];
  faqs?: FAQItem[];
  /** Service or country pages this post should link to at the end. */
  related?: { label: string; href: string }[];
};

export const INSIGHTS_AUTHOR = "Bloom Matrix Team";

const FIRST_POSTS: InsightPost[] = [
  {
    slug: "app-development-cost-dubai",
    title: "How Much Does App Development Cost in Dubai? A Plain Guide for 2026",
    description:
      "What drives app development cost in Dubai and the UAE: features, platforms, AI, design and running costs. A plain guide from Bloom Matrix, with questions to ask before you get a quote.",
    date: "2026-11-26",
    author: INSIGHTS_AUTHOR,
    body: [
      {
        type: "p",
        text: 'If you run a business in Dubai or anywhere in the UAE, you\'ve probably asked a few app development companies for a price and got very different answers. One says AED 20,000. Another says AED 300,000. Both can be honest, because "an app" can mean very different things.',
      },
      {
        type: "p",
        text: "This guide explains what actually drives the cost of a mobile or web app, gives rough ranges you can plan with, and lists the questions to ask before you sign anything.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "For most UAE businesses, app development cost falls into one of three bands:",
      },
      {
        type: "table",
        head: ["Type of app", "What it usually includes", "Typical range"],
        rows: [
          [
            "Simple app or MVP",
            "A few screens, login, a form or booking flow, basic admin",
            "AED 25,000 to 70,000",
          ],
          [
            "Business app",
            "Payments, user accounts, dashboards, notifications, integrations with your existing tools",
            "AED 70,000 to 200,000",
          ],
          [
            "Platform or SaaS",
            "Many user roles, subscriptions and billing, AI features, reports, high traffic",
            "AED 200,000 and above",
          ],
        ],
      },
      {
        type: "p",
        text: "These are planning ranges, not quotes. The real number depends on the five things below.",
      },
      { type: "h2", text: "What drives the cost" },
      { type: "h3", text: "1. Features and screens" },
      {
        type: "p",
        text: "Every screen and every action (book, pay, upload, chat) has to be designed, built and tested. The fastest way to control cost is to launch with the features customers need on day one, then add the rest after you see how people use the app.",
      },
      { type: "h3", text: "2. Platforms: Android, iOS, web" },
      {
        type: "p",
        text: "Building separate native apps for Android and iOS costs more than one cross-platform app. For most business apps, a single cross-platform codebase plus a web admin panel is enough and keeps running costs lower.",
      },
      { type: "h3", text: "3. Design" },
      {
        type: "p",
        text: "A clean, simple design is not expensive. Custom animations, illustrations and many brand-specific screens are. Ask to see the screens before development starts, so changes happen on paper and not in code.",
      },
      { type: "h3", text: "4. Integrations and AI" },
      {
        type: "p",
        text: "Connecting to payment gateways, WhatsApp, your CRM, ERP or accounting software adds work. So do AI features such as an assistant that answers customer questions or a chatbot that qualifies leads. They often pay for themselves, but they should be scoped clearly.",
      },
      { type: "h3", text: "5. After launch: hosting, updates and support" },
      {
        type: "p",
        text: 'An app is never "finished". Budget for hosting, app store fees, security updates and small improvements. A common rule of thumb is 15 to 20 percent of the build cost per year. Ask every company what happens after launch, and who keeps the app running.',
      },
      { type: "h2", text: "Does building with an offshore team save money?" },
      {
        type: "p",
        text: "Often, yes, as long as the team works your hours and owns the result. India is only 1.5 hours ahead of the UAE, so an Indian development team's working day overlaps fully with Dubai's. What matters more than location is whether the team:",
      },
      {
        type: "ul",
        items: [
          "writes down the scope and price before work starts",
          "shows you progress every week or two",
          "agrees in writing who owns the code",
          "stays on to run and improve the app after launch",
        ],
      },
      { type: "h2", text: "Questions to ask before you get a quote" },
      {
        type: "ol",
        items: [
          "What exactly is included in this price, and what is not?",
          "Will I see the designs before development starts?",
          "Who owns the code and the app store accounts?",
          "How do you handle changes during the project?",
          "What does it cost to host, maintain and update the app each year?",
          "Have you built and run apps of your own?",
        ],
      },
      { type: "h2", text: "How Bloom Matrix prices a project" },
      {
        type: "p",
        text: "Bloom Matrix is an AI-first app and software development company. We start every project with a free discovery call to understand what you need. After that call we send a written quote based on scope and timeline, and code ownership is agreed in writing before any work begins.",
      },
      {
        type: "p",
        text: "We also build and run our own products, including Anril, our AI sales platform, and a live consumer marketplace app. So we know what it takes to keep software working after launch, not just to ship it.",
      },
      {
        type: "p",
        text: `**Want a realistic number for your app?** [Chat with us on WhatsApp](${WHATSAPP_URL}) or [send an enquiry](${SITE_URL}/contact). See also: [App and software development for Dubai and UAE businesses](${SITE_URL}/uae).`,
      },
    ],
    faqs: [
      {
        question: "How much does a simple app cost in Dubai?",
        answer:
          "A simple app or MVP with a few screens, login and a basic admin panel usually costs between AED 25,000 and 70,000, depending on design and integrations.",
      },
      {
        question: "How long does it take to build an app?",
        answer:
          "Most business apps take 6 to 16 weeks from final scope to launch. Larger platforms take longer and are usually released in phases.",
      },
      {
        question: "Is it cheaper to build one app for both Android and iOS?",
        answer:
          "Usually, yes. A single cross-platform app costs less to build and maintain than two separate native apps, and works well for most business use cases.",
      },
      {
        question: "What are the yearly costs after launch?",
        answer:
          "Plan for hosting, app store fees, security updates and small improvements, often around 15 to 20 percent of the build cost per year.",
      },
    ],
    related: [
      { label: "Mobile app development", href: "/services/mobile-app-development" },
      { label: "App and software development for UAE businesses", href: "/uae" },
      { label: "AI development", href: "/services/ai-development" },
    ],
  },
  {
    slug: "bespoke-vs-off-the-shelf-software",
    title: "Bespoke Software vs Off-the-Shelf Software: Pros, Cons and How to Choose",
    description:
      "Should you build bespoke software or buy an off-the-shelf tool? A plain guide for UK businesses on cost, fit, ownership and when custom software development is worth it.",
    date: "2026-11-26",
    updated: "2026-12-04",
    author: INSIGHTS_AUTHOR,
    body: [
      {
        type: "p",
        text: 'Most growing businesses reach the same point. The spreadsheets and the five different subscription tools are no longer enough, and someone asks: "Should we just build our own system?"',
      },
      {
        type: "p",
        text: 'Sometimes the answer is yes. Often it is "not yet". This guide helps you decide, in plain terms.',
      },
      { type: "h2", text: "What's the difference?" },
      {
        type: "p",
        text: "**Off-the-shelf software** is a ready-made product you subscribe to: a CRM, an accounting tool, a booking system. Thousands of companies use the same product.",
      },
      {
        type: "p",
        text: "**Bespoke (custom) software** is built for your business alone, around your own processes, data and customers. You decide what it does, and you own it.",
      },
      { type: "h2", text: "When off-the-shelf is the right choice" },
      { type: "p", text: "Buy, don't build, when:" },
      {
        type: "ul",
        items: [
          "your process is standard (payroll, accounting, email marketing)",
          "a well-known tool already does 80 percent of what you need",
          "you need something working this week",
          "the yearly subscription is small compared to the cost of building",
        ],
      },
      {
        type: "p",
        text: "There is no prize for building something that already exists and works.",
      },
      { type: "h2", text: "When bespoke software is worth it" },
      { type: "p", text: "Building your own system makes sense when:" },
      {
        type: "ol",
        items: [
          "**Your process is your advantage.** If the way you quote, schedule, deliver or serve customers is what makes you different, forcing it into a generic tool weakens it.",
          "**You're paying for many tools that don't talk to each other.** Staff copy data between systems by hand, and mistakes creep in.",
          "**Per-user subscription costs keep climbing.** As the team grows, a one-time build plus running costs can cost less over three to five years.",
          "**You need to own the data and the roadmap.** You don't want a supplier's price rise or product change to decide how your business runs.",
          "**You want AI built into the way you work**, such as an assistant that answers customer questions using your own information, or automation that qualifies leads before your team calls.",
        ],
      },
      { type: "h2", text: "A middle path: extend what you have" },
      {
        type: "p",
        text: 'Bespoke doesn\'t have to mean "replace everything". Many businesses keep their accounting or CRM tool and add custom pieces around it: a customer portal, an internal dashboard, an AI assistant on WhatsApp or the website, or automation that connects the tools they already use. This is often the fastest and cheapest way to get the benefits of custom software.',
      },
      { type: "h2", text: "Comparing the true cost" },
      {
        type: "table",
        head: ["", "Off-the-shelf", "Bespoke"],
        rows: [
          ["Upfront cost", "Low", "Higher"],
          [
            "Ongoing cost",
            "Subscription per user, rises as you grow",
            "Hosting, support and improvements",
          ],
          ["Fit to your process", "You adapt to the tool", "The tool adapts to you"],
          [
            "Ownership",
            "Supplier owns the product",
            "You own what is built (agree this in writing)",
          ],
          ["Time to start", "Days", "Weeks to months"],
        ],
      },
      { type: "p", text: "Look at a three-year total, not just the first invoice." },
      { type: "h2", text: "How to start a bespoke project without the risk" },
      {
        type: "ul",
        items: [
          "**Start small.** Build the one part that hurts most, launch it, then grow it.",
          "**Get the scope and price in writing** before any code is written.",
          "**Agree code ownership up front.**",
          "**Choose a partner who will run the software after launch**, not just hand it over.",
        ],
      },
      { type: "h2", text: "Working with Bloom Matrix from the UK" },
      {
        type: "p",
        text: "Bloom Matrix is an AI-first software development company. We design, build and run bespoke software, mobile apps and AI products for businesses, as one long-term technology partner from first idea to launch and beyond. We also build and run our own products, including Anril, our AI sales platform, so we know what keeping software running in the real world takes.",
      },
      {
        type: "p",
        text: "Our team works India hours, which overlap with UK mornings and early afternoons, and we schedule calls at UK-friendly times. Every project starts with a free discovery call, and each project is quoted after that call based on scope and timeline.",
      },
      {
        type: "p",
        text: `**Not sure whether to build or buy?** [Chat with us on WhatsApp](${WHATSAPP_URL}) or [send an enquiry](${SITE_URL}/contact), and we'll give you an honest answer, even if it's "buy". See also: [Bespoke software and app development for UK businesses](${SITE_URL}/uk).`,
      },
    ],
    faqs: [
      {
        question: "What is bespoke software development?",
        answer:
          "Bespoke software development means designing and building software for one business's exact needs, rather than buying a ready-made product used by many companies.",
      },
      {
        question: "Is bespoke software more expensive than off-the-shelf?",
        answer:
          "It usually costs more upfront, but it can cost less over three to five years when it replaces several per-user subscriptions or removes a lot of manual work.",
      },
      {
        question: "Who owns bespoke software?",
        answer:
          "Ownership is agreed in the contract. Make sure the agreement says clearly that you own the code and data before work starts.",
      },
      {
        question: "Can I add custom features to software I already use?",
        answer:
          "Yes. Many businesses keep their existing tools and add custom pieces such as portals, dashboards, AI assistants or automation that connects their systems.",
      },
    ],
    related: [
      { label: "Custom software development", href: "/services/custom-software-development" },
      { label: "Bespoke software development for UK businesses", href: "/uk" },
      { label: "Business automation", href: "/services/business-automation" },
    ],
  },
];

export const INSIGHT_POSTS: InsightPost[] = [...FIRST_POSTS, ...MORE_POSTS];

export function getSortedPosts(): InsightPost[] {
  return [...INSIGHT_POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): InsightPost | undefined {
  return INSIGHT_POSTS.find((post) => post.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
