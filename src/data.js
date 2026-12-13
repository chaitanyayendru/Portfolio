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
      "A full-duplex phone and web agent for card servicing. A speech model holds the conversation and owns turn-taking; a Claude planner on Bedrock decides and calls tools. Every account API is an MCP server with Cedar policy that denies by default, and nobody hears account details until a one-time code has verified them.",
    stack: ["LiveKit", "Bedrock", "MCP", "Cedar", "Terraform"],
  },
  {
    name: "Private document AI",
    body:
      "Reads scanned letters, images and PDFs with a self-hosted Qwen vision model on vLLM plus OCR, pulls out account fields, and masks card numbers and SSNs. It runs on AWS or on local NVIDIA hardware, and an offline desktop tool lets operators finish any page the pipeline flags.",
    stack: ["Qwen-VL", "vLLM", "Tesseract", "RHEL", "Docker"],
  },
  {
    name: "Governed semantic layer",
    body:
      "Certified views, metrics, validation and lineage on Spice.ai, with a vendor portal on top where people ask questions in words. A local GPU model writes the SQL, and every statement is parsed and given the caller's tenant scope before it runs.",
    stack: ["Spice.ai", "FastAPI", "DuckDB", "Ollama"],
  },
  {
    name: "HawkAI to Bedrock bridge",
    body:
      "DBHawk's text-to-SQL only speaks to Ollama. This service answers the Ollama API from Claude and Titan embeddings on Bedrock, with a gateway in front of Qdrant that validates every schema-embedding write. No GPU, no self-hosted model.",
    stack: ["Bedrock", "Qdrant", "FastAPI", "Docker"],
  },
  {
    name: "Promotion decisioning",
    body:
      "Replaced a priority-sorted list of every eligible offer with a system that can return nothing, and say why. The decide path answers in under 100 ms because it only reads scores the slower learning loop has already published.",
    stack: ["Python", "Redis", "React"],
  },
  {
    name: "Payments and classification",
    body:
      "Wrote the NACHA file generator that retired a licensed treasury product, moved SSIS control flows to AWS serverless, cut gateway latency about 19%, and built an agentic classifier that sorts 1.2 million incoming files a year at 94% accuracy.",
    stack: ["Spring Boot", "AWS Lambda", "LangChain", "FAISS"],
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
    name: "OctoNerve",
    kind: "Agent runtime design",
    year: "2026",
    body:
      "A design for an adaptive, tool-aware agent runtime that notices decisions it keeps making and compiles them into fast reflex paths, so the model is only consulted when something is new.",
    stack: ["Architecture", "Agents"],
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
  { when: "2025 to now", what: "AI/ML engineer, joined as ACH software developer", where: "Atlanticus, Atlanta" },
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

// What Moss says in the hero, one line per tap.
export const heroLines = [
  "Oh! A visitor. Pull up a stone, the wall's comfy.",
  "This is Chai's place. He builds AI that talks to credit card customers, and makes it ask permission before it touches anything.",
  "Nights, he writes stories and designs games where bluffing is a rule.",
  "Psst. Tap me five times, fast. I've been practising a trick.",
  "Scroll down. I'll walk with you and tell you what's what. Scroll fast and I'll run.",
];

// What Moss says while strolling alongside each chapter.
export const tourLines = {
  work: "Chapter one, the day job. Real people's money is on the line here, so every tool has a policy check behind it.",
  built: "Side quests! Monsoon is the one where lying is allowed. Each project gets a card from his hand.",
  path: "The road so far: circuits, then products, then AI. Every turn was a story.",
  contact: "That's the tour. Write to him. He answers faster than he folds.",
};

// One card per side project, dealt from the top of the deck.
export const hand = ["A♠", "K♥", "Q♦", "J♣", "10♠", "9♥", "8♦", "7♣", "6♠", "5♥", "4♦", "3♣"];
