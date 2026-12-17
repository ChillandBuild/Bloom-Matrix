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
  {
    slug: "how-to-choose-mobile-app-development-company-dubai",
    title: "How to Choose a Mobile App Development Company in Dubai: 10 Questions to Ask",
    description:
      "A plain checklist for Dubai and UAE businesses choosing a mobile app development company: what to ask about cost, ownership, timelines, AI and support after launch.",
    date: "2026-12-01",
    author: AUTHOR,
    body: [
      {
        type: "p",
        text: "Dubai has hundreds of app development companies, from large agencies to freelancers and offshore teams. Most quotes look similar on paper. The differences show up later: in who owns the code, how changes are priced, and whether the app keeps working a year after launch. These questions help you see those differences before you sign.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Choose a mobile app development company in Dubai by checking five things: whether they have shipped and still run live apps, who owns the code, how they price and plan the work, what happens after launch, and how they work across time zones. The ten questions below cover all five.",
      },
      { type: "h2", text: "10 questions to ask" },
      { type: "h3", text: "1. Can you show me an app you built that is still live?" },
      {
        type: "p",
        text: "Screenshots and design files are not enough. Ask to download an app they built and still run. A team that runs its own live apps understands app store updates, crashes, payments and real users. **A good answer:** a live app on the Play Store or App Store, plus what they changed after launch and why.",
      },
      { type: "h3", text: "2. Who will own the source code?" },
      {
        type: "p",
        text: 'Some companies keep the code, or license it to you, which makes switching vendors expensive. **A good answer:** "You own the code. We agree that in writing before work starts."',
      },
      { type: "h3", text: "3. Native, Flutter or a web app: which do you recommend, and why?" },
      {
        type: "p",
        text: "There is no single right answer. Native Android and iOS apps give the best performance. Cross-platform tools like Flutter build both from one codebase and usually cost less. A web app can be enough when users don't need to install anything. **A good answer:** a recommendation tied to your users, budget and features, not to what the team happens to know.",
      },
      { type: "h3", text: "4. How do you price the project?" },
      {
        type: "p",
        text: `Fixed price suits a clear, small scope. Time and materials suits products that will change as you learn. Ask what happens when the scope changes. **A good answer:** a written scope, a price per phase, and a clear process for change requests. For what drives the price, see our guide to [app development cost in Dubai](${SITE_URL}/insights/app-development-cost-dubai).`,
      },
      { type: "h3", text: "5. What will the first version include?" },
      {
        type: "p",
        text: `A good partner helps you cut the first release to what users need most, then grows it. See [how to build an MVP](${SITE_URL}/insights/how-to-build-an-mvp). **A good answer:** a short list of must-have features for launch and a list for later.`,
      },
      { type: "h3", text: "6. How long will it take, and what are the milestones?" },
      {
        type: "p",
        text: "Most business apps take 6 to 16 weeks for a first release, depending on scope. **A good answer:** dated milestones you can test yourself, such as a clickable design, a first working build and a store release.",
      },
      { type: "h3", text: "7. Can the app use AI in a way that actually helps?" },
      {
        type: "p",
        text: `AI is useful when it saves your team or your customers time: answering common questions, qualifying leads, or reading documents. It is not useful as a label. **A good answer:** one or two specific uses of AI in your app, with the cost of running them. See [AI chatbots for WhatsApp](${SITE_URL}/insights/whatsapp-ai-chatbot-for-business) for an example.`,
      },
      { type: "h3", text: "8. Who handles hosting, app store releases and updates after launch?" },
      {
        type: "p",
        text: "Android and iOS change every year. An app nobody maintains starts breaking within months. **A good answer:** a monthly support plan that covers updates, monitoring, bug fixes and store releases.",
      },
      { type: "h3", text: "9. How do you work with a team in Dubai if you are remote?" },
      {
        type: "p",
        text: "Many good teams work remotely from India and elsewhere. India is only 1.5 hours ahead of the UAE, so the working days overlap fully. What matters is a clear way to reach the team. **A good answer:** set call times in UAE working hours, a shared progress board, and a WhatsApp or chat channel.",
      },
      { type: "h3", text: "10. What do you need from us?" },
      {
        type: "p",
        text: "The best projects have one decision-maker on the client side who can answer questions quickly. **A good answer:** a short list: a point of contact, access to existing systems, brand assets and time for weekly reviews.",
      },
      { type: "h2", text: "Quick checklist" },
      {
        type: "ul",
        items: [
          "A live app you can download",
          "Code ownership in writing",
          "Platform choice explained",
          "Written scope and price per phase",
          "Milestones you can test",
          "AI only where it helps",
          "Support plan after launch",
          "Calls in UAE working hours",
        ],
      },
      { type: "h2", text: "How Bloom Matrix works with UAE businesses" },
      {
        type: "p",
        text: "Bloom Matrix is an AI-first software and app development company in Coimbatore, India. We design, build and run mobile apps, custom software and AI products, including a live consumer marketplace app on Android and the web. We work with UAE businesses remotely, with calls and WhatsApp during UAE business hours.",
      },
      {
        type: "p",
        text: "Every project starts with a free discovery call. After it, we send a written quote based on scope and timeline, and code ownership is agreed in writing before any work begins.",
      },
      { type: "p", text: CTA("Planning an app?") },
    ],
    faqs: [
      {
        question: "How much does it cost to build an app in Dubai?",
        answer:
          "It depends on features, platforms and whether you need AI or payments. Our app development cost in Dubai guide explains what drives the price.",
      },
      {
        question: "How long does it take to build a mobile app?",
        answer: "Most business apps take 6 to 16 weeks for a first release, depending on scope.",
      },
      {
        question: "Should I hire a local Dubai company or a remote team?",
        answer:
          "Either can work. Check live apps, code ownership and working-hour overlap rather than location alone.",
      },
      {
        question: "Do I own the code if I hire an app development company?",
        answer: "You should. Agree it in writing before work starts.",
      },
    ],
    related: [
      { label: "Mobile app development", href: "/services/mobile-app-development" },
      { label: "App development for UAE businesses", href: "/uae" },
      { label: "AI development: assistants and agents", href: "/services/ai-development" },
    ],
  },
  {
    slug: "custom-software-development-cost-uk",
    title: "How Much Does Custom Software Development Cost in the UK? A Plain Guide",
    description:
      "What drives the cost of bespoke software for UK businesses: scope, integrations, AI, hosting and support, plus how to get an accurate quote and keep costs under control.",
    date: "2026-12-01",
    author: AUTHOR,
    body: [
      {
        type: "p",
        text: "UK businesses often get quotes for the same project that differ by five or ten times. That is usually because each company has assumed a different scope. This guide explains what actually drives the price, so you can compare quotes fairly.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "The cost of custom software in the UK depends mostly on five things: how many features and user types it has, how many systems it connects to, whether it uses AI, how it is hosted, and how much support it needs after launch. A small internal tool costs far less than a multi-tenant SaaS platform. The fastest way to get an accurate number is a short discovery call followed by a written quote.",
      },
      { type: "h2", text: "What drives the cost" },
      { type: "h3", text: "1. Features and user types" },
      {
        type: "p",
        text: "Every screen, workflow and user role adds design, build and testing time. A tool used by one internal team is simpler than a platform with customers, staff and admins who each see different things.",
      },
      { type: "h3", text: "2. Integrations" },
      {
        type: "p",
        text: "Connecting to accounting software, CRMs, payment providers or legacy databases is often the hardest part. Each integration needs mapping, error handling and testing.",
      },
      { type: "h3", text: "3. AI features" },
      {
        type: "p",
        text: "AI assistants, document reading or lead qualification add build time and a running cost per use. They are worth it when they save hours of manual work every week.",
      },
      { type: "h3", text: "4. Hosting, security and compliance" },
      {
        type: "p",
        text: "UK businesses handling personal data must meet UK GDPR. Logins, permissions, audit logs, backups and secure hosting all add work, and they should never be skipped.",
      },
      { type: "h3", text: "5. Support after launch" },
      {
        type: "p",
        text: "Software needs updates, monitoring and fixes. Budget for a monthly support plan from the start, not as a surprise later.",
      },
      { type: "h2", text: "Bespoke vs off-the-shelf: when custom is worth it" },
      {
        type: "p",
        text: `Off-the-shelf tools are cheaper to start with. Custom software pays off when your process is what makes your business different, when you are paying for several tools that don't talk to each other, or when per-user licence fees keep growing. See our full guide: [bespoke software vs off-the-shelf](${SITE_URL}/insights/bespoke-vs-off-the-shelf-software).`,
      },
      { type: "h2", text: "How to keep the cost under control" },
      {
        type: "ul",
        items: [
          `**Start with a first version.** Build the smallest version that solves the main problem, then grow it. See [how to build an MVP](${SITE_URL}/insights/how-to-build-an-mvp).`,
          "**Get a phased quote.** A price per phase lets you stop, change direction or pause between phases.",
          "**Agree code ownership in writing.** Owning the code means you can switch vendors without starting again.",
          "**Ask about running costs.** Hosting, AI usage and support are ongoing. Get them in writing alongside the build price.",
          "**Consider a remote team.** Working with a team outside the UK can lower the build cost. Check their working-hour overlap, communication and live products before you decide.",
        ],
      },
      { type: "h2", text: "Questions to ask before you sign" },
      {
        type: "ol",
        items: [
          "Can you show me software you built that is still running?",
          "Who owns the code?",
          "What is included in each phase, and what is not?",
          "How are change requests priced?",
          "What does support cost per month after launch?",
          "How do you handle UK GDPR and data security?",
        ],
      },
      { type: "h2", text: "How Bloom Matrix works with UK businesses" },
      {
        type: "p",
        text: "Bloom Matrix is an AI-first software and app development company in Coimbatore, India. We design, build and run bespoke software, SaaS platforms and AI assistants. Our team works India hours, which overlap with UK mornings and early afternoons, and we schedule calls at UK-friendly times.",
      },
      {
        type: "p",
        text: "Every project starts with a free discovery call. After it, we send a written quote based on scope and timeline, and code ownership is agreed in writing before any work begins.",
      },
      { type: "p", text: CTA("Planning bespoke software?") },
    ],
    faqs: [
      {
        question: "How much does bespoke software cost in the UK?",
        answer:
          "It depends on features, integrations, AI, hosting and support. A short discovery call and a written, phased quote is the most reliable way to get an accurate number.",
      },
      {
        question: "How long does custom software take to build?",
        answer: "Most projects take 6 to 16 weeks for a first version, depending on scope.",
      },
      {
        question: "Is custom software cheaper than off-the-shelf in the long run?",
        answer:
          "Sometimes. It often is when licence fees grow with your team, or when you need several tools to work together.",
      },
      {
        question: "Can a remote team build software for a UK business?",
        answer:
          "Yes. Check working-hour overlap, data security and code ownership, and ask to see live software they run.",
      },
    ],
    related: [
      { label: "Custom software development", href: "/services/custom-software-development" },
      { label: "Bespoke software for UK businesses", href: "/uk" },
      { label: "SaaS development", href: "/services/saas-development" },
    ],
  },
];
