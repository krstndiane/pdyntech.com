/**
 * Long-form copy for each project's page (/projects/<slug>).
 * Owner: lead. Source: "PDYN Projects Brief" (2026-12-19), plus the hero
 * text on the Segue and imy landing pages. Anything the brief marks as
 * not found is left out, not guessed.
 */

export type ProjectDetail = {
  /** Short status label, plus an optional line of context. */
  status: { label: string; note?: string };
  /** False when the product site isn't reachable yet: hides the "Visit" button. */
  siteLive?: boolean;
  /** Event the project was built for, if any. */
  builtFor?: string;
  /** The problem it answers, in one or two sentences. */
  problem?: string;
  /** Overview paragraphs. */
  overview: string[];
  /** Who uses it, and what they get. */
  audience?: { who: string; what: string }[];
  /** A numbered flow. */
  steps?: { title: string; items: { name: string; text: string }[] };
  /** Bulleted lists (features, trust rules, privacy, ...). */
  lists?: { title: string; items: string[] }[];
  /** Headline numbers, with a required caveat when they are illustrative. */
  figures?: { items: { value: string; label: string }[]; note?: string };
  /** A plain-language limit the project states about itself. */
  limit?: string;
  stack?: string[];
  /** Extra links beyond the site and the demo. */
  links?: { label: string; href: string }[];
};

export const projectDetails: Record<string, ProjectDetail> = {
  sinag: {
    status: {
      label: "Pilot",
      note: "The SK ng Gumaca is testing it before deciding whether to adopt it. The signed copies posted in the barangay and the books kept for COA remain the official records.",
    },
    problem: "SK decisions and spending should be visible to every kabataan, not only to the council.",
    overview: [
      "Sinag is a public transparency platform for the Sangguniang Kabataan of Gumaca. It publishes the council's projects and schedule, meeting minutes, the fund ledger with receipts, and financial reports.",
      "It helps councils meet the transparency duties in Republic Act 10742. It starts in one barangay, and it is built to be used, not kept as a portfolio piece.",
    ],
    audience: [
      { who: "Everyone", what: "Read the bulletin, project pages with budget against actual spending, the calendar, and the full fund ledger. No account needed." },
      { who: "SK Chairperson", what: "Reviews ideas, runs polls, and approves budgets, schedules, and everything before it is published." },
      { who: "SK Secretary", what: "Turns raw notes or photos of handwritten pages into structured minutes." },
      { who: "SK Treasurer", what: "Keeps the ledger, attaches receipts, and generates reports." },
      { who: "SK Kagawad", what: "Posts updates on the projects they lead." },
    ],
    steps: {
      title: "Decide, fund, schedule, spend, report",
      items: [
        { name: "Decide", text: "Council decisions are recorded." },
        { name: "Fund", text: "The Chairperson approves budgets against available funds." },
        { name: "Schedule", text: "Projects get dates and appear on the calendar." },
        { name: "Spend", text: "Spending is logged with receipts." },
        { name: "Report", text: "Reports are published." },
      ],
    },
    lists: [
      {
        title: "Built to be trusted",
        items: [
          "Minutes and reports move from draft to submitted to published, and each one shows its author and approver.",
          "Ledger entries can't be deleted. A voided entry stays visible with its reason.",
          "Totals are computed from the entries, never typed in.",
          "AI only drafts. People decide.",
          "Important actions are written to an audit log.",
          "Only elected officials can sign in, and each account is checked against the list of officials.",
        ],
      },
    ],
    limit: "Sinag can't prove that officials recorded everything. Readers who know of missing spending or decisions are asked to tell the SK.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Postgres", "Gemini (via an OpenAI-compatible API)", "Vercel"],
    links: [
      { label: "Source code", href: "https://github.com/diadonquixote/sinag" },
      { label: "Privacy notice", href: "https://sinag.pdyntech.com/privacy" },
    ],
  },

  segue: {
    status: { label: "Live", note: "Free, and it works without an account." },
    overview: [
      "Segue is a route-aware daily planner. Plan your stops and commitments in one place. When something changes, Segue suggests another way, and you decide.",
      "On the sample day on its site, rain hits an outdoor workout, and Segue offers options that still leave time for the next class. It runs as a mobile web app.",
    ],
    lists: [
      {
        title: "What it does",
        items: [
          "Keeps the day's stops and commitments in one plan.",
          "Notices when a plan stops working and suggests another way.",
          "Leaves the final choice to you.",
          "Works in the browser, on your phone, with no account.",
        ],
      },
    ],
  },

  imy: {
    status: { label: "In development", note: "The site at imy.pdyntech.com isn't public yet." },
    siteLive: false,
    overview: [
      "imy is a safer place for the message you almost sent. Teach the app how someone writes, then chat with that style again.",
      "Use imy to talk to them while still keeping your self-respect.",
    ],
    lists: [
      {
        title: "Made with care",
        items: [
          "Private to your account.",
          "Never messages them.",
          "Free to use.",
          "The chat can look like Messenger, Instagram DMs, or iMessage.",
        ],
      },
    ],
  },

  sailo: {
    status: {
      label: "Live demo",
      note: "A simulation on the Stellar testnet. SEC licensing is on the roadmap.",
    },
    problem: "Shipowners pay for fuel, port charges, and crew before they get paid for the voyage.",
    overview: [
      "Sailo is a freight-advance platform for island shipping lines in the Philippines, focused on Visayas and Mindanao routes. It advances 85% of a freight invoice's value when the vessel departs.",
      "Investors fund the advances, and the cargo owner's later payment repays them. An AI agent runs the checks, but code decides what money moves.",
    ],
    audience: [
      { who: "Shipowners", what: "Get cash at departure." },
      { who: "Investors", what: "Earn a return from real freight." },
      { who: "Cargo owners", what: "Pay like a standard checkout." },
    ],
    steps: {
      title: "How it works",
      items: [
        { name: "Tokenize", text: "The e-Waybill is tokenized on-chain." },
        { name: "Fund", text: "Investors fund the invoice." },
        { name: "Advance", text: "85% is advanced when the vessel departs." },
        { name: "Confirm", text: "Berthing is confirmed from the vessel's AIS signals." },
        { name: "Pay", text: "The cargo owner pays." },
        { name: "Settle", text: "Everyone is settled, and escrow returns to zero." },
      ],
    },
    lists: [
      {
        title: "Guardrails",
        items: [
          "Payments are capped and enforced on-chain.",
          "The AI agent checks; code decides what moves.",
          "Access is role-based, not wallet-based.",
          "Arrival is confirmed from AIS signals.",
          "Shippers pay no network fees.",
        ],
      },
      { title: "Routes", items: ["Manila to Cebu", "Cebu to Cagayan de Oro", "Manila to Davao"] },
    ],
    figures: {
      items: [
        { value: "85%", label: "advanced at departure" },
        { value: "0 XLM", label: "network fees for shippers" },
        { value: "3.53%", label: "investor return over 60 days" },
        { value: "0.5%", label: "protocol fee" },
      ],
      note: "Illustrative figures from the Sailo site, not guarantees.",
    },
    stack: ["Stellar", "Noir", "Velo"],
    links: [{ label: "Open the demo dashboard", href: "https://sailo.pdyntech.com/app" }],
  },

  tulongai: {
    status: { label: "Live beta", note: "A team hackathon build. It says who may qualify, then points people to the official agencies to verify." },
    builtFor: "USAII Global AI Hackathon 2026, Undergraduate Track (team project)",
    problem: "Public assistance programs are hard to navigate, so families miss help they may qualify for.",
    overview: [
      "TulongAI is an AI-powered benefits navigator. It helps Filipino families find out which of four major government assistance programs they may qualify for, with plain-language guidance and practical next steps.",
      "Answer a few questions about your age, income, and household, or ask its chat assistant. It explains programs like 4Ps, PhilHealth, TUPAD, and SSS, and walks you through how to apply.",
    ],
    steps: {
      title: "How it works",
      items: [
        { name: "Answer", text: "A few guided questions: age, monthly income, and household." },
        { name: "Check", text: "Your answers are screened against four major programs." },
        { name: "Explain", text: "It shows why each program may or may not match your household." },
        { name: "Next step", text: "The documents you need and how to apply, to verify with the agency. When nothing matches, it suggests NGO or community help instead." },
      ],
    },
    lists: [
      {
        title: "Programs it checks",
        items: [
          "4Ps: Pantawid Pamilyang Pilipino Program",
          "PhilHealth: health insurance",
          "TUPAD: emergency employment",
          "SSS: social security",
        ],
      },
      {
        title: "Built with care",
        items: [
          "No final decisions. It says \u201cmay qualify\u201d and sends people to the official agency to verify.",
          "Visible reasoning. People can see why a program does or doesn't match.",
          "Human in the loop. A caseworker or agency officer still checks documents and current policy.",
          "No dead ends. When no program matches, there's still a next step.",
          "Free, with no signup.",
        ],
      },
    ],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/tulongai" },
      { label: "USAII announcement", href: "https://www.linkedin.com/posts/usaii-globalaihackathon-globalaihackathon2026-share-7478168171397414912-dv5y/" },
    ],
  },

  "bantay-ilog": {
    status: { label: "Hackathon build", note: "Runs locally with a built-in demo. No public deployment yet." },
    builtFor: "Nebius x NVIDIA Global AI Hackathon, Physical AI track",
    problem: "Neighbors need a warning before the river reaches the evacuation level, not after.",
    overview: [
      "Bantay Ilog is community river-gauge monitoring for flood early warning. Volunteers photograph the river's staff gauge with their phones, and an AI model reads the water level from the photo and checks it against the volunteer's own reading.",
      "The system tracks how fast the river is rising, and an alert agent warns residents on Telegram, in Tagalog and English, before the river reaches the evacuation level.",
    ],
    steps: {
      title: "How a reading becomes an alert",
      items: [
        { name: "Capture", text: "A guide box frames the gauge, and the photo is checked for darkness, blur, and glare. With no signal, it waits on the phone and sends later." },
        { name: "Read", text: "The AI reads the level. A photo it calls unclear goes to a person." },
        { name: "Agree", text: "A reading is accepted only when the AI and the volunteer agree within the station's margin. Otherwise a second team member confirms, and nobody can confirm their own reading." },
        { name: "Trend", text: "It measures how fast the river rose over the last two hours and projects when it reaches the next alarm." },
        { name: "Alert", text: "Rules handle routine cases and the agent handles judgment calls. A safety net sends the stage alert if nothing else went out." },
        { name: "Remind", text: "At higher stages the team is reminded to take readings every 60, 30, then 15 minutes, and the PAGASA advisory is checked." },
      ],
    },
    lists: [
      {
        title: "What residents receive",
        items: [
          "Stage: the river reached a new flood stage.",
          "Early: it's rising and will likely cross the next alarm within about two hours.",
          "Provisional: two readings disagree, but even the lower one is above a stage residents haven't heard about yet.",
          "De-escalation: the river fell, but it's still dangerous. Don't go home yet.",
          "All-clear: normal again, confirmed by two readings.",
        ],
      },
      {
        title: "Privacy",
        items: [
          "The agent decides whether and when to warn people, but never writes the words. Every message comes from a reviewed template in Tagalog and English.",
          "Gauge photos and volunteer names are for the observer team only. The public sees levels, stages, alerts, and an initial.",
          "Photos are deleted after 30 days by default.",
          "A resident's Telegram chat ID is the only thing stored about them, and /stop removes it.",
        ],
      },
    ],
    stack: ["TypeScript", "Supabase", "Telegram", "Docker"],
  },
};
