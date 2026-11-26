import type { InsightPost } from "@/lib/content/insights";
import { SITE_URL, WHATSAPP_URL } from "@/lib/site";

/**
 * Educational posts written for buyer questions (Nov 2026 SEO work). They
 * teach first and mention Bloom Matrix only at the end, and every statement
 * about the company comes from the approved brand facts. They contain no
 * prices, statistics or client names. Edit freely, but keep that rule.
 */

const AUTHOR = "Bloom Matrix Team";

const CTA = (lead: string) =>
  `**${lead}** [Chat with us on WhatsApp](${WHATSAPP_URL}) or [send an enquiry](${SITE_URL}/contact).`;

export const MORE_POSTS: InsightPost[] = [
  {
    slug: "how-to-choose-a-saas-development-company",
    title: "How to Choose a SaaS Development Company: 8 Questions to Ask",
    description:
      "Choosing a SaaS development company? Eight plain questions on multi-tenancy, billing, ownership, launch scope and after-launch support, and what a good answer sounds like.",
    date: "2026-11-26",
    author: AUTHOR,
    body: [
      {
        type: "p",
        text: "A SaaS product is not a website with a login. It is one platform that has to serve many paying customers at once, keep their data apart, bill them correctly and stay online while it grows. The company you choose to build it decides how much of that you get right the first time.",
      },
      {
        type: "p",
        text: "This guide gives you eight questions to ask any SaaS development company before you sign, and tells you what a good answer sounds like.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Choose a SaaS development company that has built multi-tenant software before, can show a SaaS product running in production, puts scope, price and code ownership in writing, and will stay on to run the product after launch. Everything below is a way of checking those four things.",
      },
      { type: "h2", text: "8 questions to ask" },
      { type: "h3", text: "1. Have you built multi-tenant software before?" },
      {
        type: "p",
        text: "Multi-tenancy means one platform serving many customer accounts, with each customer's data and settings kept separate. It is the hardest part to add later. Ask how they separate one customer's data from another's, and listen for a specific answer, not a general one.",
      },
      { type: "h3", text: "2. Can you show me a SaaS product you run yourselves?" },
      {
        type: "p",
        text: "A team that only hands products over never sees what happens in month six. A team that runs its own SaaS product has lived with its own decisions: the upgrades, the support requests, the customer who signs up at 2 am.",
      },
      { type: "h3", text: "3. What goes into the first version, and what waits?" },
      {
        type: "p",
        text: "A good partner will push you to launch the smallest version customers will pay for. Be careful with anyone who agrees to build everything on your list without asking which parts matter on day one.",
      },
      { type: "h3", text: "4. How will sign-up, roles and billing work?" },
      {
        type: "p",
        text: "Every SaaS product needs accounts, user roles, plans and payments before its first paying customer. These are not extras. Ask to see how they will work in the design, before development starts.",
      },
      { type: "h3", text: "5. Who owns the code and the accounts?" },
      {
        type: "p",
        text: "Ownership of the code, the cloud account, the domain and the app store accounts should be agreed in writing before work starts. If the answer is vague now, it will not get clearer later.",
      },
      { type: "h3", text: "6. Is the scope and price written down?" },
      {
        type: "p",
        text: "You should receive a written quote that says what is included, what is not, and how changes during the project are handled.",
      },
      { type: "h3", text: "7. What happens after launch?" },
      {
        type: "p",
        text: "A SaaS product is never finished. It needs hosting, security updates, support and new features for as long as customers use it. Ask who does that work, and how it is charged.",
      },
      { type: "h3", text: "8. Where does AI fit?" },
      {
        type: "p",
        text: "Many SaaS products now include an AI assistant, automation or smart reporting. Ask whether the team has built AI into a product before, and which business result it was meant to improve. AI should solve a real problem in the product, not decorate it.",
      },
      { type: "h2", text: "Good answers and warning signs" },
      {
        type: "table",
        head: ["Topic", "Good sign", "Warning sign"],
        rows: [
          [
            "Multi-tenancy",
            "Explains how customer data is separated",
            "Says it can be added later",
          ],
          ["Track record", "Runs a SaaS product of its own", "Only shows designs or demos"],
          ["First version", "Helps you cut the list", "Agrees to build everything at once"],
          ["Ownership", "In writing before work starts", "Left for later"],
          ["After launch", "Stays on to run and improve it", "Hands over and leaves"],
        ],
      },
      { type: "h2", text: "How Bloom Matrix builds SaaS" },
      {
        type: "p",
        text: "Bloom Matrix is an AI-first software development company that builds SaaS platforms for clients and runs a SaaS product of its own. Anril, our AI-powered revenue acceleration platform, is a multi-tenant product where each customer connects and manages their own communication channels and business data.",
      },
      {
        type: "p",
        text: "Every project starts with a free discovery call. After it, we send a written quote based on scope and timeline, and code ownership is agreed in writing before any work begins.",
      },
      { type: "p", text: CTA("Planning a SaaS product?") },
    ],
    faqs: [
      {
        question: "What is a SaaS development company?",
        answer:
          "A SaaS development company builds software that customers subscribe to and use over the internet. Its core skill is multi-tenant architecture: one platform that serves many customer accounts and keeps each customer's data separate.",
      },
      {
        question: "What is multi-tenant architecture?",
        answer:
          "Multi-tenant architecture means a single running platform serves many customers, called tenants, at the same time, while keeping each tenant's data and settings separate from the others.",
      },
      {
        question: "What should the first version of a SaaS product include?",
        answer:
          "The core feature customers will pay for, plus the basics every SaaS product needs: sign-up, user roles, billing and an admin view. Everything else can wait until you see how customers use it.",
      },
      {
        question: "Who should own the code of a SaaS product?",
        answer:
          "That is agreed in the contract. Make sure ownership of the code and the accounts is written down before work starts.",
      },
    ],
    related: [
      { label: "SaaS development", href: "/services/saas-development" },
      { label: "Custom software development", href: "/services/custom-software-development" },
      { label: "Anril, our own SaaS product", href: "/products/anril" },
    ],
  },
  {
    slug: "whatsapp-ai-chatbot-for-business",
    title: "AI Chatbot for WhatsApp: How Businesses Use It to Answer and Qualify Leads",
    description:
      "What a WhatsApp AI chatbot is, what it can and cannot do, how it qualifies leads before your team calls, and what to prepare before you set one up.",
    date: "2026-11-26",
    author: AUTHOR,
    body: [
      {
        type: "p",
        text: "For many businesses, most new enquiries now start as a message. A customer sees an ad or a post, taps the WhatsApp button and asks a question. If the answer comes hours later, the customer has often moved on.",
      },
      {
        type: "p",
        text: "An AI chatbot on WhatsApp is built for exactly that gap. This guide explains what it is, what it does well, where a person still has to step in, and what to prepare before you set one up.",
      },
      { type: "h2", text: "What is a WhatsApp AI chatbot?" },
      {
        type: "p",
        text: "A WhatsApp AI chatbot is software connected to your business's WhatsApp number that reads a customer's message, understands it in plain language and replies using your own business information, at any hour. Unlike older menu-based bots that only offer fixed options, an AI chatbot can handle questions written the way people actually write.",
      },
      { type: "h2", text: "What it does well" },
      {
        type: "ul",
        items: [
          "**Answers at once, at any hour.** The first reply does not depend on someone being at a desk.",
          "**Answers the common questions.** Prices, timings, locations, how the service works, what to bring.",
          "**Qualifies leads.** It asks the questions your team would ask first, such as what the customer needs, when and where.",
          "**Hands over to a person.** When a conversation needs judgment, it passes the chat to your team with the details already collected.",
          "**Keeps a record.** Each enquiry and its answers can be saved to a CRM, so nothing depends on memory.",
        ],
      },
      { type: "h2", text: "Where a person still matters" },
      {
        type: "p",
        text: "An AI chatbot should not pretend to be the whole business. Complaints, negotiation, unusual requests and anything sensitive should go to a person. A well-built assistant knows when to hand over, and makes the hand-over easy.",
      },
      { type: "h2", text: "Chatbot, assistant or agent?" },
      {
        type: "table",
        head: ["", "What it does", "Example"],
        rows: [
          [
            "Menu bot",
            "Offers fixed options to choose from",
            "Press 1 for timings, 2 for location",
          ],
          [
            "AI assistant",
            "Understands free text and answers from your information",
            "Answers a question about a service in the customer's own words",
          ],
          [
            "AI agent",
            "Answers and also takes actions in your systems",
            "Qualifies the lead, saves it to the CRM and assigns it to a salesperson",
          ],
        ],
      },
      { type: "h2", text: "What to prepare before you start" },
      {
        type: "ol",
        items: [
          "**Your information.** The answers to the questions customers ask most, written down and current.",
          "**Your qualifying questions.** The three to five things your team needs to know before calling a lead.",
          "**Your hand-over rule.** When the chat should go to a person, and to whom.",
          "**Your WhatsApp Business setup.** A chatbot works through WhatsApp's business platform, so the number has to be set up for it.",
          "**Where leads should land.** A CRM or sheet that the assistant writes to, so follow-up is tracked.",
        ],
      },
      { type: "h2", text: "The same idea on other channels" },
      {
        type: "p",
        text: "The same assistant can answer on Instagram and on your website chat, so a customer gets the same answer wherever they ask. Some businesses add AI telecalling, where AI speaks with callers, to cover phone enquiries too.",
      },
      { type: "h2", text: "How Bloom Matrix does this" },
      {
        type: "p",
        text: "Bloom Matrix builds AI assistants and agents that answer enquiries on WhatsApp, Instagram and websites 24/7 and qualify leads before your team calls. We also built and run Anril, our own AI-powered revenue acceleration platform, which combines conversational AI on WhatsApp, Instagram and web chat with AI telecalling, CRM, lead management and workflow automation.",
      },
      { type: "p", text: CTA("Want an AI assistant on your WhatsApp?") },
    ],
    faqs: [
      {
        question: "What is a WhatsApp AI chatbot?",
        answer:
          "It is software connected to a business's WhatsApp number that understands customer messages in plain language and replies using the business's own information, at any hour.",
      },
      {
        question: "Can an AI chatbot qualify leads?",
        answer:
          "Yes. It can ask the questions your team would ask first, record the answers and pass qualified leads to a person or a CRM.",
      },
      {
        question: "Does an AI chatbot replace my sales team?",
        answer:
          "No. It handles first replies, common questions and qualifying, and hands conversations that need judgment to your team.",
      },
      {
        question: "Can the same assistant work on Instagram and my website?",
        answer:
          "Yes. One AI assistant can answer enquiries on WhatsApp, Instagram and website chat, so customers get the same answer on every channel.",
      },
    ],
    related: [
      { label: "AI development: assistants and agents", href: "/services/ai-development" },
      { label: "Business automation", href: "/services/business-automation" },
      { label: "Anril, our AI revenue platform", href: "/products/anril" },
    ],
  },
  {
    slug: "how-to-build-an-mvp",
    title: "How to Build an MVP: A Plain Guide for Founders",
    description:
      "What an MVP is, what to put in it and what to leave out, the five steps from idea to launch, and the mistakes that make first versions slow and expensive.",
    date: "2026-11-26",
    author: AUTHOR,
    body: [
      {
        type: "p",
        text: "Most first products fail for a simple reason: too much was built before anyone used it. An MVP is the discipline of building less, launching sooner and letting real users tell you what to build next.",
      },
      { type: "h2", text: "What is an MVP?" },
      {
        type: "p",
        text: "An MVP, or minimum viable product, is the smallest version of a product that real users can use to solve one real problem. It is not a demo and it is not a rough draft. It works properly, but it does only the essential thing.",
      },
      { type: "h2", text: "What goes in, and what stays out" },
      {
        type: "table",
        head: ["Put in the MVP", "Leave for later"],
        rows: [
          ["The one job users come for", "Every extra feature on the wish list"],
          ["Sign-up and login", "Complex roles and permissions"],
          ["Payment, if you charge from day one", "Multiple plans and discount rules"],
          ["A simple admin view for your team", "Advanced reports and exports"],
          ["Clean, simple design", "Custom animation and illustration"],
        ],
      },
      {
        type: "p",
        text: "A useful test for each feature: would a user refuse to use the product without it? If not, it can wait.",
      },
      { type: "h2", text: "Five steps from idea to launch" },
      {
        type: "ol",
        items: [
          "**Discover.** Write down the problem, who has it and what they do about it today. Decide what success looks like.",
          "**Design.** Draw the screens and the flow before any code is written. Changes are cheap on paper.",
          "**Build.** Build against the agreed scope. Resist adding features halfway.",
          "**Deploy.** Launch to real users, on the web and on the app stores if there is a mobile app.",
          "**Evolve.** Watch how people use it, then decide what to build next from what you see, not from what you guessed.",
        ],
      },
      { type: "h2", text: "How long does an MVP take?" },
      {
        type: "p",
        text: "It depends on scope, which is the whole point of keeping the scope small. Most app and software projects take 6 to 16 weeks from final scope to launch. If an MVP is planned to take much longer than that, it is probably not minimal.",
      },
      { type: "h2", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "**Building for everyone.** Pick one kind of user and solve their problem well.",
          "**Skipping design.** Starting to code without agreed screens leads to rework.",
          "**Treating the MVP as throwaway.** A first version should be small, but built on a base that can grow.",
          "**No plan for after launch.** The learning starts at launch, so someone has to stay on to act on it.",
          "**Unclear ownership.** Agree in writing who owns the code before work starts.",
        ],
      },
      { type: "h2", text: "Build it yourself or with a partner?" },
      {
        type: "p",
        text: "If you have a technical co-founder with time, build it in-house. If you do not, a development partner can get a first version in front of users sooner. Choose one that will scope the MVP with you, put the price in writing and stay on after launch.",
      },
      { type: "h2", text: "How Bloom Matrix works with founders" },
      {
        type: "p",
        text: "Bloom Matrix is an AI-first software and app development company. We treat software as a product, not a one-off project, and we work as one partner across the whole lifecycle: Discover, Design, Build, Deploy, Evolve. We also build and run our own products, including Anril, our AI revenue platform, and a live consumer marketplace app.",
      },
      {
        type: "p",
        text: "Every project starts with a free discovery call, followed by a written quote based on scope and timeline.",
      },
      { type: "p", text: CTA("Have an idea you want to launch?") },
    ],
    faqs: [
      {
        question: "What does MVP stand for?",
        answer:
          "MVP stands for minimum viable product: the smallest version of a product that real users can use to solve one real problem.",
      },
      {
        question: "How long does it take to build an MVP?",
        answer:
          "It depends on scope. Most app and software projects take 6 to 16 weeks from final scope to launch, and an MVP should sit at the shorter end because its scope is deliberately small.",
      },
      {
        question: "What features should an MVP have?",
        answer:
          "Only the features a user could not do without: the one core job, sign-up, payment if you charge from day one, and a simple admin view.",
      },
      {
        question: "What happens after the MVP launches?",
        answer:
          "You watch how real users use it and decide what to build next from that. The product then grows in steps.",
      },
    ],
    related: [
      { label: "Mobile app development", href: "/services/mobile-app-development" },
      { label: "SaaS development", href: "/services/saas-development" },
      { label: "Custom software development", href: "/services/custom-software-development" },
    ],
  },
];
