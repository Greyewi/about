import type { ServiceId, ServicePageText } from '../types'
import { numberOfYears } from '../structure'

const devYears = numberOfYears('2015')
const frontendYears = numberOfYears('2016')
const backendYears = numberOfYears('2019')

export const services: Record<ServiceId, ServicePageText> = {
  mentoring: {
    name: 'Software developer mentoring',
    summary: 'Learning to code from scratch: JavaScript, TypeScript and Node.js, interview prep and code review.',
    h1: 'Software Developer Mentor: From First Code to Job Offer',
    lead: `One-on-one online lessons in web development: we start from scratch, prepare for interviews and work toward your first offer. I have been writing code for over ${devYears} years and mentoring since 2020. In that time I have taken more than 20 students through long-term training. They work at Yandex, Sber, T-Bank, Ozon, Wildberries, Uber and Disney.`,
    sections: [
      {
        title: 'What I help with',
        items: [
          'Web development from scratch: HTML and CSS, then JavaScript and TypeScript, React and Node.js.',
          'Choosing a direction (frontend, backend or full-stack) and a study plan built around your goal.',
          'Your first portfolio projects, from an idea to a working app.',
          'Code review: I show what is done well and what is worth rewriting.',
          'CV, applications and prep for your first interview: coding tasks, common questions, mock interviews.',
          'Support through the probation period once you have your first job.',
        ],
      },
      {
        title: 'Who it is for',
        items: [
          'People learning to code from scratch, one-on-one and at their own pace.',
          'Career changers who study alongside a job.',
          'Course and university graduates who have studied but have no offer yet.',
          'Working developers who want to grow or pick up a new stack: we build the plan around your task.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'We start by getting to know each other: what you did before, how many hours a week you can study and what job you want. The plan depends on that.',
          'Sessions are online, in English or Russian, from anywhere.',
          'In a session we write code together; between sessions you do homework and I review it.',
        ],
        formatLink: true,
      },
      {
        title: 'Examples from my practice',
        items: [
          'A musician: we worked together for a month, and he got a job at Wildberries.',
          'A project manager: she retrained as a programmer and now works at Sber.',
          'A recent graduate aiming for big tech: we prepared for a Google interview, and he ended up joining Uber.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I start from zero?',
        a: 'Yes. We start with the basics and move at your pace. I write a separate plan for each student, built around their goal.',
      },
      {
        q: 'How long until my first job?',
        a: 'My students used to reach an offer in 1 to 9 months. Today, because of the job market, it takes 6 to 18 months. The exact time depends on your starting level and how much time you can put in.',
      },
      {
        q: 'I already work as a developer. Is this for me?',
        a: 'Yes. I work with developers at any level, from juniors to seniors: there is always room to grow. We take your tasks: moving up a level, a new stack, interview prep.',
      },
      {
        q: 'Can I see your curriculum?',
        a: 'I have no ready-made curriculum. Every person is different, so I write each student a separate plan that fits their needs and goals. We will put yours together after the intro call, once I understand your level and goal.',
      },
    ],
    ctaTitle: "Let's talk about your goal",
    ctaText: 'Message me: we will get to know each other, review your level and make a plan.',
  },
  qa: {
    name: 'Test automation mentoring',
    summary: 'Playwright and TypeScript test automation, API testing, SQL and QA interview preparation.',
    h1: 'Test Automation Mentor: Playwright & TypeScript',
    lead: `One-on-one lessons for testers: web UI test automation, API testing and interview prep. I am a developer myself and look at tests from that side, so I teach you to write tests that catch bugs.`,
    sections: [
      {
        title: 'What I help with',
        items: [
          'Web UI test automation in TypeScript: Playwright, Puppeteer, WebdriverIO.',
          'Unit and integration tests: Jest, Chai.',
          'Testing APIs in Postman and with automated tests.',
          'SQL for testers, to check data in the database.',
          'Moving from manual testing to automation.',
          'QA interview prep with mock interviews and common questions.',
          'Review of your test suite: how stable and clear it is and what else to cover.',
        ],
      },
      {
        title: 'Who it is for',
        items: [
          'Manual testers who want to move into automation.',
          'QA engineers preparing for interviews or aiming for the next level.',
          'Developers who want to learn to write good tests.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'We start with what you test today and which jobs you are aiming for, and pick the tools to match.',
          'We practice on real applications and your own work tasks.',
        ],
        formatLink: true,
      },
    ],
    faq: [
      {
        q: 'Do I need to know how to code to write automated tests?',
        a: 'The basics are enough. We will cover the JavaScript or TypeScript you need along the way, using test examples.',
      },
      {
        q: 'Which tool should I pick: Playwright, Puppeteer or WebdriverIO?',
        a: 'It depends on your project and the jobs you are aiming for. We will choose in the first session.',
      },
      {
        q: 'Do you help with interviews?',
        a: 'Yes: I run QA mock interviews and go through testing theory, tasks and automation questions.',
      },
    ],
    ctaTitle: 'Start with your experience',
    ctaText: 'Message me: we will review your testing experience and make a plan.',
  },
  ai: {
    name: 'AI coding mentoring',
    summary: 'How to build AI agents, prompting, Claude Code, Codex and local models, with no coding background needed.',
    h1: 'AI Coding Mentor: AI Agents, Prompting, Claude Code & Codex',
    lead: 'One-on-one coaching on coding with AI: building your own AI agents, prompting, working in Claude Code and Codex, and running local models. No coding background needed.',
    sections: [
      {
        title: 'What you will learn',
        items: [
          'Build websites, bots and prototypes in Claude Code and Codex, even with no coding background.',
          'Write prompts that get predictable results from ChatGPT, Claude and Gemini.',
          'Build AI agents that get tasks done on their own.',
          'Run AI models on your own machine without sending data outside.',
        ],
      },
      {
        title: 'Who it is for',
        items: [
          'People who want to use AI in their everyday work.',
          'Founders who want to build prototypes and automations themselves.',
          'Developers who want to ship faster with AI tools.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need to know how to code?',
        a: 'No. Vibe coding and working with AI need no programming background. If you have one, we will go deeper.',
      },
      {
        q: 'How is this different from a course?',
        a: 'There is no ready-made program: I write a separate plan for each student, around their tasks and project.',
      },
      {
        q: 'Can I start with a single consultation?',
        a: 'Yes. Message me: we will discuss your task and decide on the best next steps.',
      },
    ],
    ctaTitle: 'Tell me about your task',
    ctaText: 'Message me: we will figure out what to learn or automate first.',
  },
  business: {
    name: 'AI adoption, code audits and development',
    summary: 'AI implementation in business processes, AI training for employees, code audits and custom development.',
    h1: 'AI Consulting, Code Audits & Custom Development',
    lead: `I help companies bring AI into real processes, review code quality and build web applications end to end. I have been writing code for over ${devYears} years and led development at a Web3 startup. Most often clients come to me for CRM automation, support automation for online stores and SEO.`,
    sections: [
      {
        title: 'AI implementation',
        items: [
          'I review your processes and find where AI saves time and money.',
          'AI agents, chatbots and assistants for customers and staff.',
          'Automating routine work: documents, reports, request handling.',
          'AI training for employees.',
        ],
      },
      {
        title: 'Code audit',
        items: [
          'Code and architecture review: bottlenecks, technical debt, risks.',
          'Test quality and coverage review, with an improvement plan.',
          'An outside look before scaling, acquiring a project or changing teams.',
        ],
      },
      {
        title: 'Custom development',
        items: [
          'Web applications in TypeScript, React, Next.js and Node.js.',
          'Web3: wallets, smart contracts and integrations with ETH and Solana.',
          'Improving and refactoring existing projects, test automation and CI.',
        ],
      },
    ],
    faq: [
      {
        q: 'Where do we start with AI adoption?',
        a: 'With a short call: we go through your processes and pick one or two tasks where AI pays off fastest.',
      },
      {
        q: 'What do I get after a code audit?',
        a: 'A report with the issues found, a risk assessment and a prioritized list of improvements.',
      },
      {
        q: 'Do you work with small businesses?',
        a: 'Yes, with businesses of any size, from startups and small companies to large teams.',
      },
    ],
    ctaTitle: 'Tell me about your task',
    ctaText: 'Message me: we will discuss your task, timeline and how we can work together.',
  },
  claudeCode: {
    name: 'Claude Code & vibe coding coaching',
    summary: 'Claude Code from scratch: setup, your own project and portfolio work.',
    h1: 'Learn Claude Code & Vibe Coding from Scratch, 1:1',
    lead: 'One-on-one Claude Code coaching: we install it, get comfortable in the terminal and take your project to production. I write code with Claude Code every day and teach you to understand what it did, so you can check it and fix it. My students have built games, apps and services in our sessions. We set goals, tasks and how often we meet around you.',
    sections: [
      {
        title: 'Who it is for',
        items: [
          'Graduates and anyone getting into tech. We learn to build software together with AI and put together portfolio projects.',
          'Job seekers. We figure out what is expected from a junior today and prepare projects you can talk about in interviews.',
          'Founders who want to build their own app or understand what software development is made of and where they still need a developer.',
          'Developers who want to set up Claude Code for their stack and workflow.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'On the first call we look at what you bring, whether it is an idea, a broken prototype or a working project, and set a goal.',
          'We install Claude Code on Windows or Mac, learn the terminal and git, practice giving AI tasks and write your first CLAUDE.md. If you know this already, we skip it.',
          'Then we work on your own task: clean up vibe-coded code, learn to read changes and add tests.',
          'Next come deployment, integrations, skills, hooks, subagents and MCP, until you ship features to production on your own.',
          'After that you can come for consultations: code review, architecture, new Claude Code features.',
        ],
      },
      {
        title: 'Format',
        items: [
          'Online, one-on-one, in English or Russian.',
          'You can book a single consultation or meet regularly; we match the pace to your task.',
          'For example, one student met for 3 hours a week and now comes for a consultation every couple of weeks.',
        ],
        formatLink: true,
      },
    ],
    faq: [
      {
        q: 'Do I need to know how to code?',
        a: 'No. We start with the basics, and if you have experience we go straight to your project.',
      },
      {
        q: 'How is Claude Code different from ChatGPT and Cursor?',
        a: 'ChatGPT answers in a chat, and you move the code into your project yourself. Cursor, now called Grok Build, is a code editor with AI built in. Claude Code runs in the terminal right inside your project: it reads the code, runs commands and makes changes.',
      },
      {
        q: 'Which Claude plan do I need?',
        a: 'The $20 a month plan is enough for learning. For comfortable day-to-day development you need a plan from $100 a month.',
      },
      {
        q: 'Will this help me get a job?',
        a: 'We will build portfolio projects and practice how to present them in interviews. If you need dedicated prep, I also run mock interviews.',
      },
      {
        q: 'How long does it take?',
        a: 'There is no fixed length. For some people one consultation is enough to set up Claude Code for their project. Others meet regularly until the project is launched.',
      },
    ],
    ctaTitle: 'Where do we start?',
    ctaText: 'Message me: we will figure out where to start and which format suits you.',
  },
  mockInterview: {
    name: 'Frontend & backend mock interview',
    summary: 'An interview just like the real one: theory, live coding and system design, followed by detailed feedback and a prep plan.',
    h1: 'Frontend & Backend Mock Interview with a Senior Engineer',
    lead: 'I run practice technical interviews that feel like the real thing, then go through the results in detail. I have been mentoring since 2020 and have run more than 50 mock interviews. My students have passed interviews at and now work for Yandex, Sber, T-Bank, Ozon, Wildberries, Uber and Disney.',
    sections: [
      {
        title: 'Who it is for',
        items: [
          'Juniors and graduates before their first offer.',
          'Middle and senior engineers before a job change or promotion.',
          'People who have had interviews, got rejected and do not know why.',
          'Anyone preparing for an interview at a specific company.',
        ],
      },
      {
        title: 'Frontend: what we cover',
        items: [
          'JavaScript: closures, this, the event loop, promises and async/await.',
          'TypeScript: types, generics, narrowing.',
          'React: rendering, hooks, state, performance.',
          'Browser and network: how a page loads, HTTP, caching, CORS.',
          'Live coding: algorithm tasks and component tasks.',
        ],
      },
      {
        title: 'Backend: what we cover',
        items: [
          'Node.js: the event loop, streams, error handling.',
          'Express and Nest.js: app architecture, REST APIs.',
          'SQL and PostgreSQL: queries, indexes, transactions.',
          'MongoDB and Redis: when and why to use them.',
          'System design for middle and senior roles: designing a service in an interview.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'Before the session we discuss your goal, the company, the level and the job posting.',
          'A full interview does not fit into one session, so each session covers one topic: for example JavaScript, React or system design.',
          'Questions and tasks are the same as in a real interview: theory, live coding and questions about your experience.',
          'You choose how feedback works: I explain each question and answer as we go, or give detailed feedback at the end, with your strengths and weak spots.',
          'If you want, we then run another mock interview or work on your weak spots.',
        ],
        formatLink: true,
      },
    ],
    faq: [
      {
        q: 'How should I prepare for a mock interview?',
        a: 'No special prep needed: come as you would to a real interview. That way the feedback shows your actual level.',
      },
      {
        q: 'Can you prepare me for a specific company?',
        a: 'Yes. We will go through how interviews usually run at that company and shape the mock interview around that format.',
      },
      {
        q: 'Can the interview be in Russian?',
        a: 'Yes, I run mock interviews in both English and Russian.',
      },
      {
        q: 'How many mock interviews do I need?',
        a: 'One session covers one topic, so the number of sessions depends on how many topics you want to check. Sometimes one is enough to see the gaps. More often we work on weak spots after the feedback and run the interview again.',
      },
    ],
    ctaTitle: 'Book a mock interview',
    ctaText: 'Message me: we will discuss your goal, level and the company you are preparing for.',
  },
  frontendMentoring: {
    name: 'Frontend mentoring',
    summary: 'Deep JavaScript, TypeScript and React for any level: review of your work code and growth to the next level, from junior to senior.',
    h1: 'React & JavaScript Mentor for Developers, 1:1',
    lead: `Frontend mentoring for any level, from junior to senior: we close gaps in the fundamentals, review your work code and grow to the next level. I have been doing frontend for more than ${frontendYears} years, building CRMs, user dashboards, a marketplace and dApps with React and TypeScript.`,
    sections: [
      {
        title: 'Who it is for',
        items: [
          'Course and university graduates who already write JavaScript and want solid React and TypeScript.',
          'Developers at any level, from junior to senior, who want to grow and understand their code more deeply.',
          'Developers moving to frontend from backend, HTML/CSS or another stack.',
          'Anyone who wants a second look at a pet project or a take-home assignment.',
        ],
      },
      {
        title: 'What I help with',
        items: [
          'We go deep into JavaScript: closures, this, the event loop, async code.',
          'We type components, APIs and state with TypeScript in a real project.',
          'React: hooks, rendering, performance; Next.js and SSR.',
          'State and data: Redux Toolkit, React Query, Context.',
          'Styling: CSS modules, SASS, MUI.',
          'Testing: Jest, React Testing Library, Vitest, Playwright.',
          'How to structure a frontend project: layout, patterns, monorepos.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'We start with your code: a work project, a pet project or a take-home assignment. It shows which topics need work.',
          'We meet online, as often as suits your pace and your work schedule.',
          'We work on your own tasks and projects, with code review between sessions.',
          'If you are looking for a job, we build portfolio projects, review take-home assignments and run a mock interview.',
        ],
        formatLink: true,
      },
    ],
    faq: [
      {
        q: 'I have not written code yet. Is this for me?',
        a: 'Yes, we can start from zero with the basics of JavaScript.',
      },
      {
        q: 'I already work as a developer. How can you help?',
        a: 'We will close gaps, look at your work code and make a plan to reach the next level: what to learn and how to show it at work and in interviews. I work with juniors and seniors alike.',
      },
      {
        q: 'Do you help with the job search?',
        a: 'Yes: we will build portfolio projects, review take-home assignments and run a mock interview.',
      },
      {
        q: 'How long does mentoring last?',
        a: 'It depends on your goal. A single topic or a project review takes a few sessions. To move up a level we meet regularly; how long it takes depends on your level and pace.',
      },
    ],
    ctaTitle: 'Tell me where you want to start',
    ctaText: 'We will review your level and make a plan.',
  },
  backendMentoring: {
    name: 'Backend mentoring',
    summary: 'Node.js and its ecosystem, SQL and PostgreSQL, Docker, CI/CD basics and working in the terminal.',
    h1: 'Backend Mentor: Node.js, PostgreSQL, Docker',
    lead: `Mentoring in server-side development with Node.js: from your first API to databases, containers and automated deployment. I have been doing full-stack development for ${backendYears} years: CRMs, client dashboards, integrations and chats.`,
    sections: [
      {
        title: 'Who it is for',
        items: [
          'People who know the basics of JavaScript and want to write server-side code.',
          'Frontend developers who want to go full-stack.',
          'Backend developers who want to go deeper into databases, Docker and deployment.',
          'Anyone preparing for a Node.js developer interview.',
        ],
      },
      {
        title: 'What we learn',
        items: [
          'Node.js: the event loop, async code, streams, error handling.',
          'The Node.js ecosystem: npm, Express and Nest.js, REST APIs, TypeScript on the server.',
          'SQL and PostgreSQL: table design, queries, indexes, transactions.',
          'Docker: packaging the app and its database into containers.',
          'CI/CD basics: automated checks and deployment.',
          'Working in the terminal: the command line, Git, running and debugging services.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'We start from your level: what you have already written and what you want to build.',
          'We build a service step by step: an API, a database, a container and automated checks.',
          'In a session we write code together; between sessions you do tasks and I review them.',
        ],
        formatLink: true,
      },
    ],
    faq: [
      {
        q: 'I have never written code. Is this for me?',
        a: 'Yes, we can start from zero: first the basics of JavaScript, then the server side.',
      },
      {
        q: 'I am a frontend developer. Where do we start?',
        a: 'You already know JavaScript, so we go straight to Node.js, the database and the API. How long it takes depends on how much time you can give it.',
      },
      {
        q: 'Do you help with backend interview prep?',
        a: 'Yes. For that there are mock interviews, where we cover Node.js, SQL and system design.',
      },
    ],
    ctaTitle: 'Tell me what you want to learn to build',
    ctaText: 'Message me: we will look at your level and make a plan.',
  },
  web3: {
    name: 'Web3 & Solidity mentoring',
    summary: 'dApps on Ethereum and EVM chains: Solidity smart contracts, wallets, transactions and Web3 interview prep.',
    h1: 'Web3 Mentor: Solidity Smart Contracts and dApps on Ethereum',
    lead: 'One-on-one Web3 development lessons on Ethereum and EVM chains: smart contracts, wallets, transactions and dApp frontends. I led development at a Web3 startup, where I built an NFT marketplace, WalletConnect sign-in and an Ethereum block parser.',
    sections: [
      {
        title: 'What I help with',
        items: [
          'How Ethereum works: accounts, transactions, gas, nodes and RPC.',
          'Solidity smart contracts: write, test, deploy to a testnet and call them from the UI.',
          'Connecting wallets: MetaMask and WalletConnect v2.',
          'dApp frontends in React and TypeScript: wagmi, viem and ethers.js.',
          'Tokens and NFTs: ERC-20 and ERC-721 standards.',
          'Reading chain data: contract events, block parsing, WebSocket subscriptions.',
          'Security: common mistakes in contracts and in handling keys.',
          'Prep for interviews at Web3 companies.',
        ],
      },
      {
        title: 'Who it is for',
        items: [
          'Frontend and full-stack developers who want to move into Web3.',
          'Developers who need to build a dApp or a blockchain integration at work.',
          'People preparing for an interview at a Web3 project.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'We start with what you already know about blockchain and JavaScript and what you want to build: a contract, a dApp or interview prep.',
          'We build your own small dApp, from contract to UI, and launch it on a testnet.',
          'We work through your project and work tasks.',
        ],
        formatLink: true,
      },
    ],
    faq: [
      {
        q: 'Do I need programming experience?',
        a: 'You need basic JavaScript or TypeScript. If you do not have it yet, we will start with the basics in programming lessons.',
      },
      {
        q: 'Which should I choose: Ethereum or Solana?',
        a: 'It depends on your goal. On Ethereum and EVM chains contracts are written in Solidity; Solana has faster, cheaper transactions and is popular for trading and bots. We will decide on the first call.',
      },
      {
        q: 'Do I need to buy crypto for the lessons?',
        a: 'No. We do everything on testnets, where coins are free.',
      },
      {
        q: 'Do you work with other chains?',
        a: 'Yes, for example TON. But my main focus is Ethereum, EVM-compatible chains and Solana.',
      },
    ],
    ctaTitle: 'Tell me what you want to build',
    ctaText: 'Message me: we will go over your experience and goal and make a plan.',
  },
  solana: {
    name: 'Solana development mentoring',
    summary: 'dApps and bots on Solana: accounts and transactions, Phantom and Wallet Adapter, SPL tokens, @solana/web3.js.',
    h1: 'Solana Mentor: dApps, Wallets and Trading Bots',
    lead: 'One-on-one Solana development lessons: how accounts and transactions work, connecting wallets, and building dApps and bots in TypeScript. At a Web3 startup I built a Solana trading bot system and took part in a Solana hackathon.',
    sections: [
      {
        title: 'What I help with',
        items: [
          'How Solana works: accounts, programs, transactions, fees and priority fees, RPC.',
          'Connecting wallets: Phantom and Solana Wallet Adapter.',
          'dApp frontends in React and TypeScript with @solana/web3.js.',
          'SPL tokens: minting, transfers, associated token accounts.',
          'Calling Solana programs from the client and reading their transactions.',
          'Trading bots and Node.js backends: sending transactions, account and log subscriptions over WebSockets.',
          'Why transactions fail: blockhash expiry, compute limits, retries.',
        ],
      },
      {
        title: 'Who it is for',
        items: [
          'JavaScript and TypeScript developers who want to build on Solana.',
          'People building trading bots or token tools.',
          'Web3 developers with Ethereum experience moving to Solana.',
        ],
      },
      {
        title: 'How it works',
        items: [
          'We start with your JavaScript experience and what you want to build on Solana: a dApp, a token or a bot.',
          'We build your own project on devnet: a wallet, a token, a dApp or a bot.',
          'We work through your code and work tasks.',
        ],
        formatLink: true,
      },
    ],
    faq: [
      {
        q: 'Do I need to know Rust?',
        a: 'No. TypeScript is enough for dApps, bots and token work: we use existing Solana programs from the client.',
      },
      {
        q: 'How is Solana different from Ethereum for a developer?',
        a: 'The data model differs: state lives in separate accounts, not inside the contract. Transactions are faster and cheaper but have their own limits. We cover this in the first lessons.',
      },
      {
        q: 'Do I need to buy SOL for the lessons?',
        a: 'No. We work on devnet, where test coins are free.',
      },
    ],
    ctaTitle: 'Tell me what you want to build on Solana',
    ctaText: 'Message me: we will go over your task and make a plan.',
  },
  seo: {
    name: "SEO audit and fixes",
    summary: "Site audit, a plan and implemented fixes, so customers find you in Google.",
    h1: "AI-Powered SEO Audit and Fixes: Get Found in Google",
    lead: "I audit your site, make a plan and implement the fixes: technical SEO, structured data, pages for real customer queries and lead analytics. AI speeds up the audit and the copy drafts, and I check every change myself. I did all of this on my own site.",
    sections: [
      {
        title: "Audit and technical SEO",
        items: [
          "Technical audit: indexing, speed, mobile, sitemap, robots.txt, duplicates and canonical tags.",
          "Content audit: which customer queries you have pages for and which you do not.",
          "Structured data: organization, services, prices, FAQ, reviews, breadcrumbs.",
          "Google Search Console and Bing Webmaster Tools setup, faster indexing with IndexNow.",
        ],
      },
      {
        title: "Analytics and content",
        items: [
          "GA4 with lead events, so you can see which queries and pages bring customers.",
          "A page plan for real queries and AI-assisted copy, reviewed by a human.",
          "Implementing fixes in React and Next.js code, or writing tasks for your developer.",
        ],
      },
      {
        title: "What you get",
        items: [
          "An audit report: what keeps your site from being found and what to fix first.",
          "Implemented fixes, or ready tasks for your team.",
          "Search Console and lead analytics set up.",
          "A plan for pages and copy for the coming months.",
          "A follow-up check after 4–6 weeks: impressions, positions, clicks and leads.",
        ],
      },
      {
        title: "Who it is for",
        items: [
          "Small and mid-sized businesses with a site but few leads from search.",
          "Experts and service companies whose clients look for them on Google.",
          "Teams who want an outside view before a redesign or a launch.",
        ],
      },
    ],
    faq: [
      {
        q: "How do you use AI in SEO?",
        a: "AI helps me check pages faster, collect customer queries and draft copy. I verify the audit findings and every change myself: without that check, AI gets facts wrong.",
      },
      {
        q: "When will I see results?",
        a: "The first changes in impressions usually show a few weeks after the fixes go live. Nobody can honestly guarantee rankings or a specific traffic increase, so I show before and after measurements.",
      },
      {
        q: "What platform does my site need to be on?",
        a: "Any. The audit and the plan do not depend on the platform. I implement code fixes myself in React and Next.js; for other platforms I write tasks for your developer.",
      },
      {
        q: "Can I order just the audit?",
        a: "Yes. You get a report with problems and a prioritized plan, and you can implement it yourself.",
      },
    ],
    ctaTitle: "Tell me about your site",
    ctaText: "Send me a link: I will look at what keeps people from finding you and suggest a plan.",
  },
  geo: {
    name: "GEO: AI answers",
    summary: "So that ChatGPT, Perplexity and Google AI know your business, describe it correctly and link to your site.",
    h1: "GEO: Get Your Business into ChatGPT, Perplexity and Google AI Answers",
    lead: "AI increasingly answers instead of search: Google shows AI answers right above the search results, and ChatGPT and Perplexity answer without a search at all. I help make sure AI models know your business, describe it correctly and link to your site. GEO is built on top of SEO, so we start by checking how your site does in regular search. That is what I did on my own site: my analytics already show visitors coming from ChatGPT.",
    sections: [
      {
        title: "What I do",
        items: [
          "Check what ChatGPT, Perplexity and Google AI answers say about you today, and who they name instead of you.",
          "Rewrite key pages so they are easy to quote: a direct answer first, facts, prices, terms.",
          "Add structured data: organization, services, prices, FAQ, reviews.",
          "Create llms.txt, a short description of your site and services for AI models.",
          "Help you appear on third-party sites AI models draw from: directories, profiles, reviews.",
          "Set up analytics for referrals from ChatGPT, Perplexity and other assistants.",
        ],
      },
      {
        title: "Why GEO starts with SEO",
        items: [
          "Google AI answers rely on pages that already rank well in search.",
          "AI models retell what is easy to find and quote: clear structure and markup help both search and AI.",
          "Mentions on third-party sites affect AI answers more than any trick on your own site.",
        ],
      },
      {
        title: "How we work",
        items: [
          "I collect the questions your customers ask and check the AI answers before we start.",
          "I make the changes on your site and help with third-party sites.",
          "After 4–6 weeks I check the answers to the same questions and show what changed.",
        ],
      },
    ],
    faq: [
      {
        q: "How is GEO different from SEO?",
        a: "SEO is about rankings in search results. GEO is about AI models such as ChatGPT and Perplexity knowing about you and naming you in answers. They overlap a lot: clear structure, markup and useful pages help both.",
      },
      {
        q: "Can you guarantee an AI model will name me?",
        a: "No. AI answers change, and nobody controls them directly. What we can do is make sure there is something to find and quote about you, and measure the result before and after.",
      },
      {
        q: "How much traffic do AI assistants send?",
        a: "Still much less than regular search. But an AI answer often replaces the search entirely: if you are not in it, a customer may never hear of you.",
      },
      {
        q: "Do I need to do something separately for each AI model?",
        a: "Mostly no: ChatGPT, Perplexity and Google AI rely on similar signals. What differs is their sources, so we check each one.",
      },
      {
        q: "What is llms.txt?",
        a: "A text file at the root of your site with a short description and links to the main pages. It helps AI models quickly understand what you do.",
      },
    ],
    ctaTitle: "Let's check what AI says about you",
    ctaText: "Send me your site and a couple of questions your customers ask: I will check the answers and suggest a plan.",
  },
  localLlm: {
    name: "Local LLM setup",
    summary: "We set up an AI model on your computer with Ollama: a model that fits your hardware, offline chat, and connecting it to Claude Code, Codex and your own programs.",
    h1: "A Local LLM on Your Computer: Ollama Setup and Configuration",
    lead: "I help you run an AI model right on your own computer: your data stays with you, no subscription is needed, and nothing depends on an account that can be blocked. We pick a model that fits your hardware, configure Ollama and connect it to coding agents, your code editor and your own programs. One-on-one online sessions with screen sharing.",
    sections: [
      {
        title: "What we set up",
        items: [
          "Assess your computer: how much RAM and VRAM you have, which models will run and how fast.",
          "Install Ollama on Mac, Windows or Linux and download suitable models.",
          "Tune context length and performance so the model is responsive and does not forget the start of a conversation.",
          "Connect the local model to Claude Code and Codex: a coding agent without a subscription.",
          "Connect the model to your code editor and a chat app, so you can use it instead of ChatGPT.",
          "Show you how to call the model from your own scripts and programs through the Ollama API.",
          "If your hardware is not enough, go over Ollama cloud models and other options.",
        ],
      },
      {
        title: "Who it is for",
        items: [
          "Developers who do not want to send their code to the cloud.",
          "People who work with confidential data: documents, correspondence, customer data.",
          "People who cannot access or pay for ChatGPT and Claude.",
          "Anyone who wants to understand how AI models work and experiment with open models.",
        ],
      },
      {
        title: "How it works",
        items: [
          "Before the call you send me your computer specs, and I estimate in advance which models will fit.",
          "In the session we set everything up together on your computer with screen sharing.",
          "Afterwards you have a working setup and a short cheat sheet of commands.",
        ],
      },
    ],
    faq: [
      {
        q: "What kind of computer do I need?",
        a: "Small models run even on an ordinary laptop. Coding agents need a long context, which means a lot of memory: a GPU with plenty of VRAM or a Mac with 32 GB or more. I can tell you more once I see your specs.",
      },
      {
        q: "Is a local model as good as ChatGPT or Claude?",
        a: "No, cloud models are stronger. But for many tasks — drafts, working through documents, simple code edits — a local one is enough, and your data stays with you.",
      },
      {
        q: "Do I need the internet?",
        a: "Only to download Ollama and the models. After that everything works offline.",
      },
      {
        q: "How much does the model itself cost?",
        a: "Ollama and open models are free. You only pay for Ollama cloud models if you decide to use them.",
      },
    ],
    ctaTitle: "Send me your computer specs",
    ctaText: "Message me: I will estimate which models will run for you, and we will schedule a session.",
  },
}
