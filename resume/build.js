const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, ExternalHyperlink, AlignmentType,
  LevelFormat, BorderStyle, TabStopType,
} = require("docx");

const FONT = "EB Garamond";
const BODY = 20; // 10 pt, as in the original
const RIGHT = 12240 - 2 * 576; // text width in DXA for the right tab

// Inline markup: **bold** segments.
const runs = (text, base = {}) =>
  text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((t) =>
    t.startsWith("**")
      ? new TextRun({ text: t.slice(2, -2), bold: true, font: FONT, size: BODY, ...base })
      : new TextRun({ text: t, font: FONT, size: BODY, ...base }));

const link = (text, href) =>
  new ExternalHyperlink({ link: href, children: [new TextRun({ text, style: "Hyperlink", font: FONT, size: BODY })] });

const section = (title) =>
  new Paragraph({
    spacing: { before: 100, after: 40 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 1 } },
    children: [new TextRun({ text: title, bold: true, smallCaps: true, font: FONT, size: 24 })],
  });

const para = (text, opts = {}) =>
  new Paragraph({ spacing: { after: 30 }, children: runs(text), ...opts });

const bullet = (text) =>
  new Paragraph({ numbering: { reference: "dots", level: 0 }, spacing: { after: 20 }, children: runs(text) });

// Two-line role header: Company .... Place / Title .... Dates
const role = (company, place, title, dates) => [
  new Paragraph({
    spacing: { before: 70, after: 0 },
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
    children: [
      new TextRun({ text: company, bold: true, smallCaps: true, font: FONT, size: 22 }),
      new TextRun({ text: `\t${place}`, bold: true, font: FONT, size: 22 }),
    ],
  }),
  new Paragraph({
    spacing: { after: 20 },
    keepNext: true,
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
    children: [
      new TextRun({ text: title, bold: true, italics: true, font: FONT, size: BODY }),
      new TextRun({ text: `\t${dates}`, bold: true, font: FONT, size: BODY }),
    ],
  }),
];

const project = (name, href, text) =>
  new Paragraph({
    numbering: { reference: "dots", level: 0 },
    spacing: { after: 20 },
    children: [
      href
        ? new ExternalHyperlink({ link: href, children: [new TextRun({ text: name, bold: true, style: "Hyperlink", font: FONT, size: BODY })] })
        : new TextRun({ text: name, bold: true, font: FONT, size: BODY }),
      ...runs(` – ${text}`),
    ],
  });

const children = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 0 },
    children: [new TextRun({ text: "Chaitanya Sai Chandu Yendru", bold: true, font: FONT, size: 32 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [
      ...runs("Atlanta, GA • yendruc@gmail.com • (716) 986-2081 • "),
      link("LinkedIn", "https://www.linkedin.com/in/chaitanyayendru/"),
      ...runs(" • "),
      link("Portfolio", "https://chaitanyayendru.github.io/Portfolio/"),
      ...runs(" • "),
      link("GitHub", "https://github.com/chaitanyayendru"),
    ],
  }),

  section("Profile"),
  para("AI/ML engineer with 6+ years of software experience and a master’s in computer science. I build agentic and generative AI for consumer credit: voice servicing agents, governed natural-language-to-SQL, real-time decisioning and PCI-safe document AI, taking each from architecture and security review through deployment on AWS or local GPU hardware."),

  section("Technical Skills"),
  bullet("**AI and agents:** LLM agents, RAG, MCP servers, LangChain, LangGraph, Strands, Amazon Bedrock and Guardrails, vLLM, Ollama, Qwen-VL, NVIDIA NIM, prompt caching and evaluation, FAISS, Qdrant, ChromaDB."),
  bullet("**Languages and frameworks:** Java, Python, TypeScript, Kotlin, C#, Go, SQL; Spring Boot (MVC, Data, Security), FastAPI, React, Node.js, .NET, Kafka Streams, Drools."),
  bullet("**Data:** Spice.ai, Apache Doris, DuckDB, Oracle, Redshift, PostgreSQL, SQL Server, MySQL, MongoDB, Redis, PySpark."),
  bullet("**Cloud and operations:** AWS (Lambda, ECS, EKS, S3, DynamoDB, Bedrock), Docker, Kubernetes, Terraform, Helm, GitHub Actions, Jenkins, Prometheus, Grafana, Cedar policy, OIDC and JWT."),

  section("Professional Experience"),
  ...role("Atlanticus", "Atlanta, GA", "AI/ML Engineer (joined as ACH Software Developer)", "2025 Feb–Present"),
  bullet("Built a **full-duplex voice servicing agent**: a speech model owns the conversation and turn-taking while a **Claude planner on Bedrock** calls account tools exposed as **MCP servers**, each enforcing **default-deny Cedar policy**. Callers are verified by one-time code before any account detail is spoken; guardrails screen both sides and recordings are PCI-redacted. Deployed with Terraform on EKS."),
  bullet("Built a **private document-AI pipeline** that extracts text and account fields from scanned images and PDFs with a **self-hosted Qwen vision model on vLLM** plus OCR, then detects and masks card numbers and SSNs. Runs on AWS or on-premises NVIDIA GPUs (RHEL, Docker, NVIDIA container runtime). Added **Redaction Assist**, an offline desktop tool that opens flagged files at the failing page, with an audit trail and 52 automated checks."),
  bullet("Designed a **governed semantic data layer on Spice.ai** with certified views, metrics, validation and lineage, and built a **vendor analytics portal** on it: plain-English questions become SQL from a local GPU model, and every generated statement is **AST-validated with the caller’s tenant scope injected**."),
  bullet("Built a **Bedrock bridge for DBHawk’s HawkAI** text-to-SQL that serves the Ollama API from **Claude and Titan embeddings on Bedrock**, with a validating **Qdrant gateway** for schema embeddings, so the team needs no GPU or self-hosted model."),
  bullet("Designed a **promotion decisioning system** that can decline to show an offer and explain why; the decision path answers in **under 100 ms** by reading only scores the offline learner has published."),
  bullet("Developed an **agentic correspondence classifier** (FAISS, similarity indices, LangChain) that sorts **1.2 million files/yr with 94% accuracy**, with a feedback loop for continuous learning."),
  bullet("Developed the **NACHA file generator**, **streamlining the process by 47%** and **eliminating Treasury Software licensing**; redesigned 10+ SSIS control flows on **AWS serverless**."),
  bullet("Redesigned customer communication, payment returns and account center microservices for **~28% less code** and **~19% lower gateway latency**; migrated services from **JDK 11 to 17 to 21**; built a reactive rules-engine wrapper and React UI for **Drools processing 0.8 million rules/week**."),

  ...role("Redprint", "Buffalo, NY", "Senior Software Developer [Internship]", "2024 June–2024 August"),
  bullet("Developed a payment CRM and migrated Firebase data, **reducing costs by 11%**; integrated Stripe, **reducing capital costs by 28%**."),
  bullet("Resolved Firebase–MySQL dual writes, **cutting the read-write cycle by 13%**; rebuilt the equipment usage dashboard, **decreasing server usage by 8%**; built the migrations project, **improving fetch and update by 36%**."),
  bullet("**Led a team of 3** to build a gateway and API for the RedprintFit client suite."),

  ...role("Department of Engineering Education, University at Buffalo", "Buffalo, NY", "Product Manager and Senior Developer", "2024 May–2024 August"),
  bullet("**Led a team of 4** building a mobile time-tracking app (React Native, Apache, MariaDB, PHP REST API); **cut setup time 20%**, **improved database performance 35%** and **API response time 40%**."),

  ...role("DeltaX", "Bangalore, India", "Software Product Engineer", "2020 Jan–2023 July"),
  bullet("Boosted data retrieval **24%** with .NET Core and built Docker-scaled summary microservices with a **2.3% error rate**."),
  bullet("Optimized **32 REST endpoints**, improving data integration **30%**; designed a campaign comparison tool with **137 metrics** and Grafana/Prometheus insights."),
  bullet("Built ad-hoc reporting across **37 categories** and a parent-child **Google Ads API** integration with **49 metric evaluation patterns**."),

  section("Selected Projects"),
  project("Monsoon", "https://chaitanyayendru.github.io/monsoon/", "Online trade-and-bluffing board game (TypeScript, React, WebSockets, Postgres). Deterministic engine with seed-based replays; a bot balance gate plays **2,000 games on every change**."),
  project("PDF Dark", "https://github.com/chaitanyayendru/pdf-dark", "Edge/Chrome extension for dark-mode PDF reading on a pinned PDF.js: highlights and notes, Markdown export, read-aloud, command palette. CI and CodeQL on every release."),
  project("Marmoot", "https://github.com/chaitanyayendru/marmoot", "Shared bill splitter with receipt scanning (Gemini), per-person WhatsApp links and a fewest-transfers solver; integer-cent money and SQL–TypeScript parity tests (React, Supabase)."),
  project("ContextForge", null, "Local PromptOps framework: compiles prompts from cacheable blocks, replays past traces to measure cost and output drift, and serves packs to Claude Code over MCP."),
  project("OctoNerve", null, "Design for an adaptive, tool-aware agent orchestration runtime that compiles recurring decisions into fast reflex paths."),
  project("ClinicalTrials query-to-visualization agent", "https://github.com/chaitanyayendru/cherion-asmt", "The LLM plans and DuckDB computes every number from ClinicalTrials.gov records, each cited to its source trial."),
  project("Earlier", null, "FinCache (Redis-compatible cache in Go), ShockDart (Kafka notification hub in Go), RazorVine (causal-inference targeting), SageOrb (liquidity analytics), AgentBreach (multi-agent finance), ShopYourWish (event-driven microservices)."),

  section("Education"),
  ...role("University at Buffalo", "Buffalo, NY", "Master of Science in Computer Science and Engineering", "2023–2024"),
  para("CGPA 3.97. Coursework: Concurrent Computing, Advanced Algorithms, Data Computing, Operating Systems."),
  ...role("International Institute of Information Technology", "Raipur, India", "Bachelor of Technology, Electronics and Communication Engineering", "2016–2020"),
  para("CGPA 3.65. Coursework: Probability and Statistics, Machine Learning, VLSI System Design, Financial Systems, Advanced Algorithms."),

  section("Publications and Additional Information"),
  new Paragraph({
    numbering: { reference: "dots", level: 0 }, spacing: { after: 20 },
    children: [
      ...runs("Co-author, "),
      new ExternalHyperlink({ link: "https://doi.org/10.1109/PIMRC54779.2022.9978113", children: [new TextRun({ text: "Joint Sparse Channel and Clipping Level Estimation in OFDM-based IoT Networks: A Bayesian Learning Approach", italics: true, style: "Hyperlink", font: FONT, size: BODY })] }),
      ...runs(" (IEEE PIMRC 2022), and "),
      new TextRun({ text: "Multimodal Conversational Emotion Analysis with Robustness to Incomplete Modality Details", italics: true, font: FONT, size: BODY }),
      ...runs(" (IEEE ICME 2025)."),
    ],
  }),
  bullet("AWS Certified Solutions Architect. Mentored two interns at DeltaX."),
  bullet("Pioneered NGO Mukti’s substance abuse prevention modules, reaching **5,000+ people** and raising awareness **40%** in six months."),
];

const doc = new Document({
  creator: "Chaitanya Yendru",
  title: "Chaitanya Yendru – Resume",
  styles: {
    default: { document: { run: { font: FONT, size: BODY } } },
    characterStyles: [{ id: "Hyperlink", name: "Hyperlink", run: { color: "1155CC", underline: {} } }],
  },
  numbering: {
    config: [{
      reference: "dots",
      levels: [{ level: 0, format: LevelFormat.BULLET, text: "●", alignment: AlignmentType.LEFT,
        style: { run: { size: 14 }, paragraph: { indent: { left: 360, hanging: 240 } } } }],
    }],
  },
  sections: [{
    properties: {
      page: { size: { width: 12240, height: 15840 }, margin: { top: 432, bottom: 432, left: 576, right: 576 } },
    },
    children,
  }],
});

Packer.toBuffer(doc).then((b) => fs.writeFileSync(process.argv[2] || "resume.docx", b));
