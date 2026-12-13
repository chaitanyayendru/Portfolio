export const links = {
  email: "yendruc@gmail.com",
  github: "https://github.com/chaitanyayendru",
  linkedin: "https://www.linkedin.com/in/chaitanyayendru/",
  medium: "https://medium.com/@chaitanyayendru",
  resume: "./ChaitanyaYendru_Resume.pdf",
};

// Day job at Atlanticus. Described at the level of the public resume: no repo links,
// no internal system names.
export const work = [
  {
    name: "Voice servicing agent",
    body:
      "A full-duplex phone and web agent for card servicing. A speech model holds the conversation and owns turn-taking; a Claude agent on Bedrock decides and calls tools. Every account API is an MCP server with Cedar policy that denies by default, and nobody hears account details until a one-time code has verified them.",
    stack: ["LiveKit", "Bedrock", "MCP", "Cedar", "Terraform"],
  },
  {
    name: "Promotion decisioning",
    body:
      "Replaced a priority-sorted list of every eligible offer with a system that can return nothing, and say why. The decide path answers in under 100 ms because it only reads scores that the slower learning loop has already published.",
    stack: ["Python", "Redis", "React"],
  },
  {
    name: "Plain-English analytics",
    body:
      "A vendor analytics portal where people ask questions in words. Spice.ai federates and accelerates the warehouse, a local GPU model writes the SQL, and every statement is parsed and has the caller's tenant scope injected before it runs.",
    stack: ["Spice.ai", "FastAPI", "DuckDB", "Ollama"],
  },
  {
    name: "Correspondence classifier",
    body:
      "An agentic classifier that sorts 1.2 million incoming customer files a year at 94% accuracy, with a feedback loop from the people who correct it.",
    stack: ["LangChain", "FAISS", "LLMs"],
  },
  {
    name: "ACH and payments",
    body:
      "Wrote the NACHA file generator that retired a licensed treasury product, moved SSIS control flows to AWS serverless, and reworked payment microservices for about 19% lower gateway latency.",
    stack: ["Spring Boot", "AWS Lambda", "Java 21"],
  },
];

// Personal projects. `repo` only where the repository is public.
export const built = [
  {
    name: "Monsoon",
    kind: "Board game",
    year: "2026",
    body:
      "A 3–6 player trade game about sea lanes and lying. Every card is money, a lane, or a poker hand, never two. A bot balance gate plays 2,000 games on every change, and a deterministic engine makes each replay a seed and a list of moves.",
    stack: ["TypeScript", "React", "WebSockets", "Postgres"],
    live: "https://chaitanyayendru.github.io/monsoon/",
    liveLabel: "Play it",
  },
  {
    name: "PDF Dark",
    kind: "Browser extension",
    year: "2026",
    body:
      "Dark-mode PDF reading for Edge and Chrome on a pinned PDF.js, entirely in the browser. Highlights and notes with Markdown export, read-aloud, a reading ruler, a command palette and eight night themes.",
    stack: ["JavaScript", "PDF.js", "Manifest V3"],
    repo: "https://github.com/chaitanyayendru/pdf-dark",
    live: "https://github.com/chaitanyayendru/pdf-dark/releases/latest",
    liveLabel: "Download",
  },
  {
    name: "Marmoot",
    kind: "Bill splitter",
    year: "2026",
    body:
      "Split groceries, rent and game nights, then settle in the fewest payments. Scan a receipt, send each roommate a link, and they untick what they didn't share. Money is integer cents throughout, and the SQL splits are checked against the TypeScript core on hundreds of random cases.",
    stack: ["TypeScript", "React", "Supabase", "Gemini"],
    repo: "https://github.com/chaitanyayendru/marmoot",
    live: "https://chaitanyayendru.github.io/marmoot/",
    liveLabel: "Open the app",
  },
  {
    name: "ContextForge",
    kind: "PromptOps",
    year: "2026",
    body:
      "A local framework for token-efficient prompting. It compiles prompts from reusable blocks with a cache plan, replays past traces to show how a prompt change would have shifted cost and output, and serves packs to Claude Code over MCP.",
    stack: ["TypeScript", "MCP", "Anthropic API"],
  },
  {
    name: "Trials to charts",
    kind: "Agent",
    year: "2026",
    body:
      "Turns a question about clinical trials into a chart spec computed from ClinicalTrials.gov. The model only plans; DuckDB computes every number from records the API returned, each one cited back to its trial.",
    stack: ["Python", "FastAPI", "DuckDB"],
    repo: "https://github.com/chaitanyayendru/cherion-asmt",
  },
  {
    name: "FinCore Sentinel",
    kind: "RAG assistant",
    year: "2026",
    body:
      "Conversational answers on U.S. payment regulation, grounded in OCC handbooks, Fed policy, the UCC and Regulations E and Z, with history-aware retrieval and cross-encoder reranking.",
    stack: ["LangChain", "ChromaDB", "FlashRank", "Chainlit"],
  },
  {
    name: "HabitAI",
    kind: "Home design",
    year: "2026",
    body:
      "Upload a 2D floor plan as PDF, DWG or a photo and walk through it in 3D, with Vastu checks and a cost estimate at local material prices.",
    stack: ["Next.js", "Three.js", "FastAPI", "OpenCV"],
  },
  {
    name: "FinCache",
    kind: "Infrastructure",
    year: "2025",
    body:
      "An in-memory cache in Go that speaks both the Redis protocol and HTTP, with monitoring and finance-shaped features like market-data caching.",
    stack: ["Go", "Docker"],
    repo: "https://github.com/chaitanyayendru/FinCache",
  },
  {
    name: "RazorVine",
    kind: "Causal ML",
    year: "2025",
    body:
      "Customer targeting with causal inference: uplift models, three causal methods and multi-armed bandits behind a FastAPI service.",
    stack: ["Python", "FastAPI", "PyTorch"],
    repo: "https://github.com/chaitanyayendru/Razorvine",
  },
  {
    name: "ShockDart",
    kind: "Notifications",
    year: "2024",
    body:
      "A notification hub in Go with Kafka queueing, Firebase delivery, PostgreSQL persistence and OAuth.",
    stack: ["Go", "Kafka", "PostgreSQL"],
    repo: "https://github.com/chaitanyayendru/ShockDart",
  },
];

export const earlier = [
  { name: "SageOrb", note: "liquidity projection and optimization", repo: "https://github.com/chaitanyayendru/SageOrb" },
  { name: "AgentBreach", note: "multi-agent finance and fraud analysis", repo: "https://github.com/chaitanyayendru/AgentBreach" },
  { name: "TrackThemOut", note: "Windows system monitor", repo: "https://github.com/chaitanyayendru/TrackThemOut" },
  { name: "Pickleball scheduler", note: "court booking on Pages and Supabase", repo: "https://github.com/chaitanyayendru/PickleballSchedulerAvia" },
  { name: "ShopYourWish", note: "event-driven microservices with CQRS", repo: "https://github.com/chaitanyayendru/ShopYourWishPOC" },
  { name: "Car resale estimator", note: "price regression", repo: "https://github.com/chaitanyayendru/Car_Resale_Price_Estimator" },
  { name: "Adversarial attacks", note: "robustness experiments", repo: "https://github.com/chaitanyayendru/Adversarial-attack" },
  { name: "CORDIC", note: "where it started: hardware trig", repo: "https://github.com/chaitanyayendru/Cordic" },
];

export const path = [
  { when: "2025 to now", what: "Software developer, ACH and AI", where: "Atlanticus, Atlanta" },
  { when: "Summer 2024", what: "Senior software developer intern", where: "Redprint, Buffalo" },
  { when: "Summer 2024", what: "Product manager and senior developer", where: "Dept. of Engineering Education, University at Buffalo" },
  { when: "2023 to 2024", what: "MS, Computer Science and Engineering, 3.97", where: "University at Buffalo" },
  { when: "2020 to 2023", what: "Software product engineer", where: "DeltaX, Bangalore" },
  { when: "2016 to 2020", what: "BTech, Electronics and Communication, 3.65", where: "IIIT Raipur" },
];

export const papers = [
  {
    title: "Joint Sparse Channel and Clipping Level Estimation in OFDM-based IoT Networks: A Bayesian Learning Approach",
    venue: "IEEE PIMRC 2022",
    href: "https://doi.org/10.1109/PIMRC54779.2022.9978113",
  },
  {
    title: "Multimodal Conversational Emotion Analysis with Robustness to Incomplete Modality Details",
    venue: "IEEE ICME 2025",
  },
];

export const writing = [
  { title: "Navigating the data jungle: B+ trees, LSM trees and Bw-trees in payments", href: "https://medium.com/@chaitanyayendru/navigating-the-data-jungle-b-trees-lsm-trees-and-bw-trees-in-payments-and-financial-systems-e71a1bf79216" },
  { title: "The future of machine learning in product development", href: "https://medium.com/@chaitanyayendru/the-future-of-machine-learning-in-product-development-2020-2025-and-beyond-80dee1bf7e90" },
  { title: "Optimizing React performance", href: "https://medium.com/@chaitanyayendru/optimizing-react-performance-3a7159b6d44e" },
  { title: "Golden Repair", href: "https://medium.com/@chaitanyayendru/golden-repair-15c7fede91fd" },
  { title: "Vessels in the Void", href: "https://medium.com/@chaitanyayendru/vessels-in-the-void-8b3a51feaca9" },
];

export const words = [
  {
    quote:
      "His contributions have consistently surpassed expectations, unveiling a deep-seated passion for system design and applied machine learning.",
    who: "Akshay Surve",
    role: "CTO, DeltaX",
  },
  {
    quote:
      "His deep understanding of advanced statistical concepts, coupled with a meticulous approach to research and strong problem-solving skills, sets him apart.",
    who: "Amrita Mishra",
    role: "Assistant Professor, IIIT Bangalore",
  },
];
