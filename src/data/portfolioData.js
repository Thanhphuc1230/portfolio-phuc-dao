export const profileData = {
  brandMark: "DT",
  displayName: "Dao T. (Dao Thanh Phuc)",
  shortName: "Dao T.",
  headline: "AI Automation & Laravel Engineer | RAG Chatbots, n8n & Migrations",
  location: "Ho Chi Minh City, Vietnam (UTC+7)",
  availability: "Available 40 hrs/week (08:00–22:00 UTC+7)",
  experience:
    "3+ years production experience in PHP/Laravel, RESTful APIs, MySQL/PostgreSQL (pgvector), Redis, Docker, Cloudflare, and LLM Integrations (OpenAI, Gemini, Claude).",
  bio: "I build production-grade AI automations (RAG chatbots, n8n workflows, Document OCR) and modernize legacy PHP/.NET applications to Laravel without losing data, SEO rankings, or uptime.",
  email: "phucdao.dev@gmail.com",
  phone: "0706405646",
  phoneHref: "tel:+84706405646",
  github: "https://github.com/Thanhphuc1230",
  linkedin: "https://www.linkedin.com/in/daothanhphuc/",
  upworkUrl: "https://www.upwork.com/freelancers/~01b0512e0a06bf8037",
  badges: ["Verified", "Rising Talent"],
  coreSkills: [
    "Laravel",
    "PHP",
    "REST API",
    "MySQL",
    "PostgreSQL",
    "Redis",
    "Database Optimization",
    "Docker",
    "CI/CD",
    "Git",
    "Cloudflare",
    "Website Migration",
    "CodeIgniter",
    "Data Migration",
    "Artificial Intelligence",
    "AI Chatbot",
    "OpenAI API",
    "n8n",
    "AI Agent Development",
    "API Integration",
  ],
};

export const keyImpacts = [
  {
    id: "visits",
    metric: "15M+",
    label: "Visits Migrated",
    detail: "Legacy .NET/MSSQL to Laravel/MySQL",
  },
  {
    id: "cost",
    metric: "75%",
    label: "Hosting Cost Cut",
    detail: "VPS + Cloudflare Edge CDN",
  },
  {
    id: "speed",
    metric: "2.5s → 400ms",
    label: "Speed Gain (84% Faster)",
    detail: "Redis caching & DB indexing",
  },
  {
    id: "exp",
    metric: "3+ yrs",
    label: "Production Experience",
    detail: "Laravel, AI Systems & DevOps",
  },
];

export const aiProjects = [
  {
    id: "laravel-ai-copilot",
    code: "AI-01",
    title: "Self-Hosted AI Support & Lead-Gen Copilot",
    subtitle: "Laravel 13 + PostgreSQL (pgvector) + Shadow DOM Widget",
    repoUrl: "https://github.com/Thanhphuc1230/laravel-ai-copilot",
    demoVideo: "./demos/01-laravel-ai-copilot-demo.mp4",
    thumbnail: "./demos/01-laravel-ai-copilot-thumb.png",
    secondaryThumbnail: null,
    testStatus: "9/9 PASSED (158 assertions)",
    roiMetric: "1-line Shadow DOM embed • Zero origin DB exposure",
    techStack: [
      "Laravel 13",
      "PHP 8.3",
      "PostgreSQL (pgvector)",
      "Redis Queue",
      "Shadow DOM JS",
      "PWA",
      "Docker Compose",
    ],
    highlights: [
      "Embeds on any site (Laravel, WordPress, Shopify, legacy PHP) via a single Shadow DOM <script> without CSS collisions or touching origin DBs.",
      "Multi-LLM adapter supporting OpenAI, Google Gemini, and Mock Demo Mode for zero-key testing.",
      "Async RAG Knowledge Base (PDF/TXT/FAQ via Redis Queue) returning grounded answers with Source Citations.",
      "Tracks Prompt/Completion tokens and USD cost per conversation.",
      "Built-in Lead Capture, Talk-to-Human handoff (Telegram + CRM Webhook), and installable PWA Admin Console.",
    ],
    workflows: null,
  },
  {
    id: "ai-invoice-extractor",
    code: "AI-02",
    title: "AI Document & Invoice Extraction Pipeline",
    subtitle: "OCR + Structured JSON + Human-in-the-Loop Validation",
    repoUrl: "https://github.com/Thanhphuc1230/ai-invoice-extractor",
    demoVideo: "./demos/02-ai-invoice-extractor-demo.mp4",
    thumbnail: "./demos/02-ai-invoice-extractor-thumb.png",
    secondaryThumbnail: "./demos/02-ai-invoice-extractor-dashboard.png",
    testStatus: "8/8 PASSED (37 assertions)",
    roiMetric: "~$0.0005/invoice • 100–400x cheaper than SaaS OCR",
    techStack: [
      "Laravel 13",
      "PHP 8.3",
      "PostgreSQL 16",
      "Redis Queue",
      "smalot/pdfparser",
      "OpenAI/Gemini Vision",
      "Docker Compose",
    ],
    highlights: [
      "Asynchronous batch processing for PDF/PNG/JPG/TXT invoices via Redis Queue Worker.",
      "Automated InvoiceValidator verifies sum(line_items) == subtotal, subtotal + tax == total (±$0.02), confidence >= 85%, and duplicate detection.",
      "Side-by-Side Human-in-the-Loop review UI: original document on left, editable line items + JSON on right, status tabs, auto-polling, CSV export.",
      "Auto-pushes clean records via signed ERP/n8n Webhook (X-Extractor-Secret) and REST API (POST /api/v1/documents/extract).",
    ],
    workflows: null,
  },
  {
    id: "n8n-ai-ops-hub",
    code: "AI-03",
    title: "Self-Hosted n8n AI Operations Hub",
    subtitle: "3 Production Workflows • Automated Triage, ERP Sync & Alerts",
    repoUrl: "https://github.com/Thanhphuc1230/n8n-ai-ops-hub",
    demoVideo: null,
    thumbnail: null,
    secondaryThumbnail: null,
    testStatus: "3/3 Workflows OK • 3/3 unittest PASSED",
    roiMetric: "85–90% cost cut ($6–$12/mo VPS vs $200–$500/mo Zapier)",
    techStack: [
      "Self-Hosted n8n",
      "PostgreSQL 16",
      "Docker Compose",
      "OpenAI JSON Classification",
      "Telegram & CRM Webhooks",
      "Python Validator",
    ],
    highlights: [
      "Replaces Zapier/Make ($200–$500/month) with a $6–$12/month VPS — unlimited executions and 100% self-hosted data privacy.",
    ],
    workflows: [
      {
        file: "01-ai-lead-triage-crm.json",
        summary:
          "Receives lead webhooks, classifies sales/support/spam with 0–100 scoring, routes hot leads (>= 70) to CRM/Sheets, and alerts Sales on Telegram with a reply draft.",
      },
      {
        file: "02-invoice-email-to-erp.json",
        summary:
          "Connects directly with ai-invoice-extractor: verified invoices push straight to ERP; needs_review items send an approval link to Accounting via Telegram.",
      },
      {
        file: "03-daily-digest-and-error-handler.json",
        summary:
          "18:00 daily operations digest plus Global Error Trigger for instant alerts whenever any workflow fails.",
      },
    ],
  },
];

export const migrationCaseStudies = [
  {
    id: "dotnet-to-laravel",
    code: "CS-01",
    title: "Legacy .NET/MSSQL Portal (15M+ Visits) → Laravel/MySQL",
    domain: "chuaadida.com",
    liveUrl: "https://chuaadida.com",
    image: "./project-img/chuaadida.com/home-page.png",
    metricBadge: "75% Hosting Cost Cut",
    metrics: [
      { label: "Total Scale", value: "15.3M+ visits" },
      { label: "Content Migrated", value: "10,000+ posts & books" },
      { label: "Infrastructure", value: "VPS + Cloudflare CDN" },
    ],
    summary:
      "Migrated 10,000+ multi-chapter articles, books, and media assets from legacy .NET 2008 & MSSQL to Laravel & MySQL via a custom queue-based ETL with zero data loss, cutting hosting costs by 75%.",
  },
  {
    id: "codeigniter-to-laravel12",
    code: "CS-02",
    title: "CodeIgniter (PHP 7.4) → Laravel 12 Zero-Downtime Migration",
    domain: "bocxep.vn",
    liveUrl: "https://bocxep.vn",
    image: "./project-img/bocxep-migrate/thumnail-migrate-bocxep.png",
    metricBadge: "100% SEO & Ads Preserved",
    metrics: [
      { label: "URL Preservation", value: "100% slugs kept" },
      { label: "Image Payload", value: "-75% (WebP)" },
      { label: "Target Stack", value: "Laravel 12 / PHP 8.2+" },
    ],
    summary:
      "Rebuilt a live logistics platform from CodeIgniter (PHP 7.4) to Laravel 12 while keeping 100% of SEO URLs and active Google Ads campaigns intact. Added automated WebP conversion and a custom Admin CMS.",
  },
  {
    id: "laravel-redis-performance",
    code: "CS-03",
    title: "EdTech Platform & Redis Optimization (perform.edu.vn)",
    domain: "perform.edu.vn",
    liveUrl: "https://perform.edu.vn",
    image: "./project-img/perform.edu.vn/preview-perform.edu.vn.png",
    metricBadge: "97/99 PageSpeed • 5.8x TTFB",
    metrics: [
      { label: "TTFB Cut", value: "820ms → 140ms" },
      { label: "PageSpeed", value: "97 Mob / 99 Desk" },
      { label: "WebP Adoption", value: "98% assets" },
    ],
    summary:
      "Sole full-stack developer for an interactive EdTech academy with course enrollment funnel, product cart, and custom RBAC admin CMS. Slashed TTFB by 5.8x (820ms to 140ms) via Redis Cache-Aside & MySQL indexing.",
  },
  {
    id: "greattravel-tourism-portal",
    code: "CS-04",
    title: "Tourism Portal & Itinerary Booking Engine (greattravel.vn)",
    domain: "greattravel.vn",
    liveUrl: "https://greattravel.vn",
    image: "./project-img/greattravel.vn/desktop-greattravel-1.png",
    metricBadge: "85% Query Reduction",
    metrics: [
      { label: "TTFB Speed", value: "2.5s → 280ms" },
      { label: "Queries Cut", value: "-85% redundant" },
      { label: "PageSpeed", value: "92+ Core Vitals" },
    ],
    summary:
      "Architected multi-tiered tour catalog (Domestic/Global/Custom), real-time pricing engine, and quote booking cart. Database composite indexing & Redis tuning eliminated 85% of redundant queries, dropping TTFB from 2.5s to 280ms.",
  },
  {
    id: "source-base-laravel",
    code: "CS-05",
    title: "AI-Accelerated Engineering Workflow (source_base_laravel)",
    domain: "Modular Laravel 12 Foundation",
    liveUrl: null,
    image: null,
    metricBadge: "434+ Commits in 5 Months",
    metrics: [
      { label: "Design Rules", value: "17 enforced rules" },
      { label: "Verification", value: "4-step loop" },
      { label: "RBAC Matrix", value: "118 permissions" },
    ],
    summary:
      "Enterprise-grade Laravel boilerplate enforcing 4-tier Clean Architecture (Controller → Service → Repository → Model), PHPUnit automated tests, and a 4-step self-testing loop (syntax, contract, runtime, cache).",
  },
];

export const techGroups = [
  {
    id: "backend-migration",
    title: "Backend & Legacy Migration",
    items: [
      "PHP 8.2 / 8.3",
      "Laravel 10 / 11 / 12 / 13",
      "CodeIgniter & .NET Migration",
      "RESTful APIs",
      "MySQL 8 & MSSQL",
      "Redis (Cache & Queues)",
      "Query Profiling & Indexing",
      "4-Tier Clean Architecture",
    ],
  },
  {
    id: "ai-rag-ocr",
    title: "AI Systems, RAG & Document OCR",
    items: [
      "OpenAI API & Vision",
      "Google Gemini API",
      "Claude Integrations",
      "PostgreSQL (pgvector)",
      "RAG Pipelines & Citations",
      "Structured JSON Extraction",
      "Human-in-the-Loop UI",
      "Shadow DOM Embeds",
    ],
  },
  {
    id: "automation-devops",
    title: "Automation & DevOps",
    items: [
      "Self-Hosted n8n",
      "Docker & Docker Compose",
      "GitHub Actions CI/CD",
      "PHPUnit & Python Tests",
      "Linux VPS (Ubuntu / Nginx)",
      "Cloudflare Edge CDN & HTTP/3",
      "Telegram & CRM Webhooks",
      "Git & Zero-Downtime Deploy",
    ],
  },
];

export const verifiedCredentials = [
  {
    title: "Meta Back-End Developer Professional Certificate",
    issuer: "Meta",
    detail: "API Design, Relational Databases, Cloud Hosting & CI/CD",
  },
  {
    title: "IBM DevOps and Software Engineering Professional Certificate",
    issuer: "IBM",
    detail: "Docker, Microservices, TDD/BDD & GitHub Actions",
  },
  {
    title: "IBM Front-End Developer Professional Certificate",
    issuer: "IBM",
    detail: "Modern JavaScript, React, Responsive UI & Accessibility",
  },
  {
    title: "Web Applications Specialization",
    issuer: "University of Michigan",
    detail: "Web Architecture, Database Design & SQL Optimization",
  },
  {
    title: "Bachelor of Computer Science (B.CompSc.)",
    issuer: "PTIT Vietnam (2021 – 2025)",
    detail: "Algorithms, Distributed Systems & Database Engineering",
  },
];
