import type { FAQItem } from "@/lib/schema";

/** Asked on the homepage and on every country page (Nov 2026 brief). */
export const COMMON_PROJECT_FAQS: FAQItem[] = [
  {
    question: "How long does it take to build an app?",
    answer:
      "Most projects take 6 to 16 weeks, depending on scope. We share a timeline after the free discovery call.",
  },
  {
    question: "How much does custom software or app development cost?",
    answer:
      "Each project is quoted after the discovery call, based on scope and timeline. We share a clear written quote before any work starts.",
  },
  {
    question: "Can you add AI to our existing software?",
    answer:
      "Yes. We can add AI assistants, automation and data dashboards to the systems you already use.",
  },
];

export const HOME_FAQS: FAQItem[] = [
  {
    question: "Is Bloom Matrix a software development agency or a product company?",
    answer:
      "Bloom Matrix is an AI-first software and app development company. We build custom software, mobile apps and AI products for clients, and we also build and run our own products, such as Anril.",
  },
  {
    question: "What does Bloom Matrix actually build?",
    answer:
      "Bloom Matrix builds AI systems, enterprise applications, multi-tenant SaaS platforms, business automation, and data & analytics tooling, plus consumer technology products such as a live consumer marketplace app that we designed, built and run.",
  },
  {
    question: "What is Anril?",
    answer:
      "Anril is Bloom Matrix's flagship AI-powered Revenue Acceleration Platform — a multi-tenant SaaS product combining conversational AI, AI and manual telecalling, CRM, lead management, and workflow automation to turn enquiries into revenue activity.",
  },
  {
    question: "What industries does Bloom Matrix work with?",
    answer:
      "Bloom Matrix works across healthcare, education, finance, retail, manufacturing, logistics, hospitality, real estate, professional services, and consumer technology — the business problem, not the industry label, drives the engagement.",
  },
  {
    question: "Where is Bloom Matrix based?",
    answer:
      "Bloom Matrix originates from Coimbatore, Tamil Nadu, India, and operates as a globally-oriented AI-first technology company.",
  },
  ...COMMON_PROJECT_FAQS,
];

export const SERVICES_FAQS: FAQItem[] = [
  {
    question: "What services does Bloom Matrix offer?",
    answer:
      "Bloom Matrix offers six core service areas: Artificial Intelligence, Product Engineering, SaaS Platforms, Business Automation, Data & Analytics, and Consumer Technology — delivered as an integrated practice, not siloed offerings.",
  },
  {
    question: "Does Bloom Matrix only build custom software, or also its own products?",
    answer:
      "Both. Bloom Matrix operates across services and products simultaneously — custom engineering for customers, plus proprietary SaaS products like Anril, built and owned by Bloom Matrix.",
  },
  {
    question: "Can Bloom Matrix integrate AI into an existing system rather than building from scratch?",
    answer:
      "Yes. AI Automation and LLM Integration are part of Bloom Matrix's AI service area — adding AI assistants, agents, or automation into an existing platform is a common engagement shape.",
  },
];

export const ABOUT_FAQS: FAQItem[] = [
  {
    question: "What is Bloom Matrix's founding philosophy?",
    answer:
      "Bloom Matrix was founded on the idea that technology should not merely digitize processes — it should create entirely new possibilities. Rather than businesses juggling separate vendors for software, AI, websites, and infrastructure, Bloom Matrix acts as a single long-term technology partner across the full lifecycle.",
  },
  {
    question: "What is Bloom Matrix's mission?",
    answer:
      "To combine artificial intelligence, engineering excellence, and product innovation to create scalable digital ecosystems that deliver meaningful business impact.",
  },
  {
    question: "What does Bloom Matrix value most in how it works with customers?",
    answer:
      "Customer success driving every technical and business decision, dependable long-term reliability, and building long-term partnerships rather than completing isolated projects.",
  },
];

export const ANRIL_FAQS: FAQItem[] = [
  {
    question: "What is Anril used for?",
    answer:
      "Anril is used to turn inbound enquiries into qualified, routed, and logged revenue activity — combining AI assistants, AI and manual telecalling, CRM, lead management, and workflow automation in one multi-tenant SaaS platform.",
  },
  {
    question: "Is Anril a CRM, a telecalling tool, or an AI assistant?",
    answer:
      "Anril is all three at once — it combines CRM and lead management capabilities, AI and manual telecalling, omnichannel communication, and workflow automation, rather than requiring separate tools stitched together.",
  },
  {
    question: "Does each Anril customer manage their own data and channels?",
    answer:
      "Yes. Anril is built on multi-tenant SaaS architecture — each customer connects and manages their own communication channels and business data independently.",
  },
];
