export interface Profile {
  name: string;
  title: string;
  location: string;
  locationFa?: string;
  phone: string;
  email: string;
  telegram: string;
  github: string;
  summary: string;
  availability: string;
  languages: { language: string; level: string }[];
}

export interface Skill {
  category: string;
  categoryFa: string;
  items: { name: string; level?: "Expert" | "Advanced" | "Proficient" }[];
}

export interface Achievement {
  label: string;
  value: string;
}

export interface Experience {
  title: string;
  titleFa?: string;
  company: string;
  role: string;
  roleFa?: string;
  period: string;
  periodFa?: string;
  bullets: string[];
  bulletsFa?: string[];
  tech: string[];
  metrics?: string[];
}

export interface ArchitectureNodeInfo {
  id: string;
  label: string;
  role: string;
  roleFa: string;
}

export interface ArchitectureData {
  mermaid: string;
  summary: string;
  summaryFa?: string;
  nodes?: ArchitectureNodeInfo[];
}

export interface TerminalPreviewData {
  command: string;
  output: string[];
}

/** Editorial engineering notes with inspectable source links, not benchmark claims. */
export interface ProjectCaseStudy {
  problem: string;
  problemFa: string;
  approach: string;
  approachFa: string;
  evidence: { label: string; url: string }[];
}

export interface Project {
  name: string;
  description: string;
  descriptionFa?: string;
  tech: string[];
  architecture?: ArchitectureData;
  repoUrl?: string;
  demoUrl?: string;
  startUrl?: string;
  packageUrl?: string;
  packageName?: string;
  focus?: string[];
  featured?: boolean;
  highlights?: string[];
  highlightsFa?: string[];
  terminalPreview?: TerminalPreviewData;
  caseStudy?: ProjectCaseStudy;
}

export interface Education {
  degree: string;
  degreeFa?: string;
  institution: string;
  institutionFa?: string;
  period: string;
  periodFa?: string;
  focus?: string;
  focusFa?: string;
}

export const profile: Profile = {
  name: "ALI KHALILI",
  title: "Python Backend & Systems Automation Engineer",
  location: "Gorgan, Iran",
  locationFa: "گرگان، ایران",
  phone: "",
  email: "ali0.0kh1380@gmail.com",
  telegram: "t.me/dibbed",
  github: "github.com/dibbed",
  summary:
    "Python backend and automation developer building local-first AI tools, tenant-scoped retrieval, Telegram services and educational software. My psychology studies also inform reproducible computational research on reaction-time measurement.",
  availability: "Open to collaboration and technical conversations",
  languages: [
    {
      language: "Persian",
      level: "Native",
    },
    {
      language: "English",
      level: "Technical documentation and communication",
    },
  ],
};



export const skills: Skill[] = [
  {
    category: "Languages",
    categoryFa: "زبان‌های برنامه‌نویسی",
    items: [
      { name: "Python" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "Bash" },
    ],
  },
  {
    category: "Frameworks",
    categoryFa: "فریمورک‌ها",
    items: [
      { name: "FastAPI" },
      { name: "Django / DRF" },
      { name: "Next.js" },
      { name: "React" },
      { name: "Express" },
      { name: "asyncio" },
    ],
  },
  {
    category: "Automation & Telegram",
    categoryFa: "اتوماسیون و تلگرام",
    items: [
      { name: "Model Context Protocol" },
      { name: "Playwright" },
      { name: "Pyrogram" },
      { name: "Telethon" },
      { name: "Aiogram" },
      { name: "FFmpeg" },
    ],
  },
  {
    category: "RAG & Language Tools",
    categoryFa: "بازیابی و ابزارهای زبانی",
    items: [
      { name: "RAG" },
      { name: "Embeddings" },
      { name: "LLM Integration" },
      { name: "Vector Search" },
      { name: "TTS" },
      { name: "Document Processing" },
    ],
  },
  {
    category: "Databases",
    categoryFa: "پایگاه داده",
    items: [
      { name: "PostgreSQL" },
      { name: "Redis" },
      { name: "SQLite" },
      { name: "MongoDB" },
    ],
  },
  {
    category: "Infrastructure",
    categoryFa: "زیرساخت",
    items: [
      { name: "Linux" },
      { name: "Windows" },
      { name: "Docker" },
      { name: "Nginx" },
      { name: "GitHub Actions" },
      { name: "Git" },
    ],
  },
  {
    category: "Security",
    categoryFa: "امنیت",
    items: [
      { name: "Tenant Isolation" },
      { name: "API Key Hashing" },
      { name: "SSRF Protection" },
      { name: "Rate Limiting" },
      { name: "Access Control" },
      { name: "Input Validation" },
    ],
  },
  {
    category: "Research & Product",
    categoryFa: "پژوهش و محصول",
    items: [
      { name: "Knowledge Graphs" },
      { name: "Scientific Provenance" },
      { name: "Psychology Education" },
      { name: "Persian RTL UI" },
      { name: "Browser QA" },
    ],
  },
];

export const experiences: Experience[] = [
  {
    title: "Backend & Automation Engineering",
    titleFa: "توسعه بک‌اند و اتوماسیون",
    company: "Independent / Freelance",
    role: "Python Developer",
    roleFa: "توسعه‌دهنده پایتون",
    period: "Ongoing",
    periodFa: "در حال انجام",
    bullets: [
      "Build asynchronous Python services and Telegram automation workflows.",
      "Work with relational databases, Redis-backed state, task scheduling, and external API integrations.",
      "Design maintainable tools for browser automation, process management, and operational tasks.",
    ],
    bulletsFa: [
      "توسعه سرویس‌های ناهمزمان پایتون و ابزارهای اتوماسیون تلگرام.",
      "کار با پایگاه داده، مدیریت وضعیت با Redis، زمان‌بندی وظایف و اتصال به APIها.",
      "ساخت ابزارهای قابل نگهداری برای اتوماسیون مرورگر و مدیریت پردازه‌ها.",
    ],
    tech: ["Python", "asyncio", "Telegram MTProto", "Redis", "SQL"],
  },
  {
    title: "ComputerPilot MCP",
    titleFa: "پروژه ComputerPilot MCP",
    company: "Public GitHub Repository",
    role: "Developer & Maintainer",
    roleFa: "توسعه‌دهنده و نگهدارنده",
    period: "2026",
    periodFa: "۲۰۲۶",
    bullets: [
      "Develop a local-first MCP runtime for computer use: files, terminal, Git, code, browser, documents and native Windows desktop tasks.",
      "Implement durable jobs and workflows with restart recovery and mutation safeguards.",
      "Validate Windows and Linux release targets; native Windows desktop tools are platform-gated and macOS source execution is experimental.",
    ],
    bulletsFa: [
      "توسعه محیط MCP محلی برای فایل، ترمینال، Git، تحلیل کد، مرورگر، اسناد و دسکتاپ بومی ویندوز.",
      "پیاده‌سازی کارهای ماندگار و گردش‌کارهای قابل بازیابی با محافظت از تغییرات.",
      "اعتبارسنجی نسخه‌های ویندوز و لینوکس؛ ابزارهای بومی دسکتاپ مختص ویندوز و اجرای سورس در مک آزمایشی است.",
    ],
    tech: ["Python", "MCP", "SQLite", "Playwright", "GitHub Actions"],
  },
  {
    title: "Multi-Tenant Retrieval Systems",
    titleFa: "سیستم‌های بازیابی چندمستاجری",
    company: "TenantRAG (Public Repository)",
    role: "Backend Developer",
    roleFa: "توسعه‌دهنده بک‌اند",
    period: "2026",
    periodFa: "۲۰۲۶",
    bullets: [
      "Build a FastAPI-based RAG framework with authenticated tenant-scoped retrieval.",
      "Separate vector storage and semantic caching per tenant; use hashed API keys and request validation.",
      "Document security boundaries and verify isolation through automated tests.",
    ],
    bulletsFa: [
      "ساخت فریمورک RAG با FastAPI و بازیابی اطلاعات محدود به هر مستاجر.",
      "جداسازی فضای برداری و کش معنایی هر مستاجر همراه با کلیدهای API هش‌شده.",
      "مستندسازی مرزهای امنیتی و آزمون خودکار جداسازی داده‌ها.",
    ],
    tech: ["FastAPI", "Python", "Vector Search", "API Security", "pytest"],
  },
  {
    title: "Psychology Learning Tools",
    titleFa: "ابزارهای یادگیری روانشناسی",
    company: "Psychology Atlas (Public Repository)",
    role: "Full-Stack Developer",
    roleFa: "توسعه‌دهنده فول‌استک",
    period: "2026",
    periodFa: "۲۰۲۶",
    bullets: [
      "Develop a Persian-first psychology learning application with Django and Next.js.",
      "Build educational knowledge graphs and source-aware Brain and Assessment reference sections.",
      "Keep scientific source attribution, content rights, and non-diagnostic boundaries explicit.",
    ],
    bulletsFa: [
      "توسعه وب‌اپ آموزشی فارسی‌محور روانشناسی با Django و Next.js.",
      "ساخت گراف دانش و بخش‌های مرجع اطلس مغز و ابزارهای سنجش بر اساس منابع.",
      "رعایت ارجاع علمی، حقوق محتوا و مرز روشن بین آموزش و تشخیص بالینی.",
    ],
    tech: ["Python", "Django", "Next.js", "PostgreSQL", "Scientific Sources"],
  },
];

export const projects: Project[] = [
  {
    name: "ComputerPilot MCP",
    description:
      "Local-first MCP runtime for computer use, development and automation: files, code, terminal, browsers, Windows desktop interfaces, document operations, durable jobs and recovery.",
    descriptionFa:
      "محیط MCP محلی برای کنترل رایانه، توسعه و اتوماسیون: فایل، کد، ترمینال، مرورگر، دسکتاپ ویندوز، اسناد، کارهای ماندگار و بازیابی.",
    tech: ["Python", "MCP", "SQLite", "Playwright", "LSP", "GitHub Actions"],
    repoUrl: "https://github.com/dibbed/computerpilot-mcp",
    startUrl: "https://github.com/dibbed/computerpilot-mcp/blob/main/docs/START_HERE.md",
    focus: ["Backend", "DevOps", "Automation"],
    featured: true,
    caseStudy: {
      problem: "Automation tools must survive interruptions without silently repeating state-changing work, while supporting different operating systems.",
      problemFa: "ابزارهای اتوماسیون باید در برابر قطع شدن مقاوم باشند، بدون اینکه عملیات تغییردهنده را ناخواسته تکرار کنند؛ در عین حال روی چند سیستم‌عامل کار کنند.",
      approach: "Typed MCP operations, OS capability gates, cooperative resource claims and durable local state separate execution, coordination and recovery. The full catalog is not a security sandbox.",
      approachFa: "ابزارهای نوع‌دار MCP، قابلیت‌های وابسته به سیستم‌عامل، هماهنگی منابع و وضعیت ماندگار، اجرا و بازیابی را از هم جدا می‌کنند. کاتالوگ کامل محیط ایزوله امنیتی نیست.",
      evidence: [
        { label: "Architecture documentation", url: "https://github.com/dibbed/computerpilot-mcp/blob/main/docs/architecture.md" },
        { label: "Platform capability tests", url: "https://github.com/dibbed/computerpilot-mcp/blob/main/tests/test_platform_capabilities.py" },
        { label: "Cross-platform CI configuration", url: "https://github.com/dibbed/computerpilot-mcp/blob/main/.github/workflows/platform-validation.yml" },
        { label: "Real read-only HTTP workflow and fixture", url: "https://github.com/dibbed/computerpilot-mcp/blob/main/docs/examples/read-only-demo.md" },
        { label: "Technical comparison", url: "https://github.com/dibbed/computerpilot-mcp/blob/main/docs/COMPARISON.md" },
      ],
    },
    highlights: [
      "Typed MCP tools with capability gating per OS target",
      "Durable SQLite-backed jobs with restart recovery & mutation safeguards",
      "Windows and Linux CI; native Windows UIA; experimental macOS source execution",
      "Python 3.11+ wheel candidate: clean Windows and Ubuntu WSL2 stdio and durable-job acceptance; PyPI upload pending",
    ],
    highlightsFa: [
      "ابزارهای MCP نوع‌دار با فعال‌سازی مبتنی بر قابلیت هر سیستم‌عامل",
      "کارهای ماندگار با SQLite، بازیابی پس از راه‌اندازی مجدد و محافظت از تغییرات",
      "CI ویندوز و لینوکس؛ UIA بومی ویندوز؛ اجرای آزمایشی سورس در مک",
      "بسته آزمایشی Python 3.11+؛ نصب تمیز و اجرای Job واقعی روی ویندوز و Ubuntu WSL2 تأیید شده؛ انتشار PyPI هنوز انجام نشده",
    ],
    terminalPreview: {
      command: "python -m scripts.read_only_demo",
      output: [
        "# Demonstration only; this is not an actual diagnostic log.",
        "# Start the local HTTP observer instance first.",
        "# Reads a bounded window of the public synthetic fixture.",
      ],
    },
    architecture: {
      mermaid:
        "flowchart LR\n Agent[Agent] --> MCP[MCP Runtime]\n MCP --> Tools[Typed Tools]\n Tools --> FS[Files and Git]\n Tools --> Browser[Browser and Desktop]\n Tools --> Docs[Document Operations]\n MCP --> Jobs[Durable Jobs]\n Jobs --> Store[(SQLite State)]",
      summary:
        "MCP runtime exposes typed tools. Long-running jobs and workflows use persistent state and recovery safeguards. Platform-specific features are capability-gated.",
      summaryFa:
        "محیط MCP ابزارهای نوع‌دار ارائه می‌کند. کارهای طولانی و گردش‌کارها دارای وضعیت ماندگار و محافظت در بازیابی هستند. امکانات وابسته به سیستم‌عامل جداگانه فعال می‌شوند.",
      nodes: [
        {
          id: "MCP",
          label: "MCP Runtime",
          role: "Validates incoming tool calls, enforces mutation safeguards, and routes requests according to OS capability gates.",
          roleFa: "درخواست‌های ابزار را اعتبارسنجی می‌کند، محافظت‌های تغییر را اعمال می‌کند و بر اساس قابلیت‌های سیستم‌عامل مسیریابی انجام می‌دهد.",
        },
        {
          id: "Tools",
          label: "Typed Tools",
          role: "Structured interfaces for filesystem, Git, terminal, Playwright, Windows UIA, document operations and LSP code intelligence.",
          roleFa: "رابط‌های نوع‌دار برای فایل، Git، ترمینال، مرورگر، UIA ویندوز، اسناد و تحلیل کد LSP.",
        },
        {
          id: "Jobs",
          label: "Durable Jobs",
          role: "Executes long-running workflows asynchronously with checkpoints and recovery after restarts.",
          roleFa: "گردش‌کارهای طولانی را به صورت ناهمزمان با نقاط ذخیره و قابلیت بازیابی پس از خطا اجرا می‌کند.",
        },
        {
          id: "Store",
          label: "SQLite State",
          role: "Local persistent store tracking job lifecycles, workflow steps, and recovery metadata.",
          roleFa: "ذخیره‌ساز ماندگار محلی برای ثبت چرخه عمر کارها، مراحل گردش‌کار و داده‌های بازیابی.",
        },
      ],
    },
  },
  {
    name: "TenantRAG",
    description:
      "Multi-tenant FastAPI retrieval framework with PostgreSQL 17 forced RLS, tenant-scoped vector stores and caches, salted scrypt API keys, bilingual English/Persian hybrid retrieval, reproducible offline evaluation, and packaging hardening.",
    descriptionFa:
      "فریمورک بازیابی چندمستاجری با FastAPI، RLS اجباری PostgreSQL 17، فضای برداری و کش مجزا، کلید API هش‌شده با scrypt، بازیابی ترکیبی فارسی و انگلیسی، ارزیابی آفلاین بازتولیدپذیر و سخت‌سازی انتشار.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Alembic", "RAG", "Vector Search", "API Security"],
    repoUrl: "https://github.com/dibbed/tenant-rag",
    packageUrl: "https://pypi.org/project/tenant-rag/1.0.0/",
    startUrl: "https://github.com/dibbed/tenant-rag/blob/main/docs/ONBOARDING.md",
    focus: ["Backend", "AI/ML"],
    featured: true,
    caseStudy: {
      problem: "A multi-tenant retrieval service must not return or cache one tenant\u0027s documents for another tenant.",
      problemFa: "در سرویس بازیابی چندمستاجری، داده و پاسخ‌های کش‌شده یک مستاجر نباید به مستاجر دیگری برسد.",
      approach: "Authentication resolves tenant scope via scrypt keys and PostgreSQL 17 forced RLS before retrieval. BM25 and dense retrieval fusion, reranking and synchronous mutation-aware cache invalidation complement tenant isolation. A versioned corpus contains 100 development and 60 held-out queries; scoring uses an offline deterministic judge, not a live LLM. Phases 4.3–4.5 add lazy imports, bounded tenant-store LRU caches, tenant-indexed semantic-cache lookups, a reproducible two-tenant HTTP demo, RLS case study, and honest comparison.",
      approachFa: "درخواست پیش از بازیابی از طریق کلیدهای scrypt و RLS اجباری PostgreSQL 17 به مستاجر مشخص متصل می‌شود. ترکیب BM25 و بازیابی برداری، بازرتبه‌بندی و ابطال هم‌زمان کش پس از تغییر داده، جداسازی را تکمیل می‌کنند. مجموعه ارزیابی شامل ۱۰۰ پرسش توسعه و ۶۰ پرسش کنارگذاشته‌شده است؛ داوری قطعی آفلاین جایگزین ارزیابی مدل زبانی زنده نیست. فازهای ۴.۳ تا ۴.۵ بارگذاری تنبل، کش LRU محدود، شاخص مستاجر در کش معنایی، دموی اجرایی دومستاجری و مقایسه شفاف را اضافه می‌کنند.",
      evidence: [
        { label: "End-to-end onboarding (EN)", url: "https://github.com/dibbed/tenant-rag/blob/main/docs/ONBOARDING.md" },
        { label: "Executable two-tenant demo", url: "https://github.com/dibbed/tenant-rag/blob/main/examples/two_tenant_demo.py" },
        { label: "Tenant partitioning & RLS case study", url: "https://github.com/dibbed/tenant-rag/blob/main/docs/architecture/tenant-partitioning-rls-case-study.md" },
        { label: "Architecture documentation", url: "https://github.com/dibbed/tenant-rag/blob/main/docs/ARCHITECTURE.md" },
        { label: "Multi-tenant isolation tests", url: "https://github.com/dibbed/tenant-rag/blob/main/tests/integration/test_multi_tenant_isolation.py" },
        { label: "Bilingual offline evaluation report", url: "https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/rag-evaluation-report.md" },
        { label: "Phase 4.3 performance report", url: "https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/performance-report.md" },
        { label: "Hardening & readiness report", url: "https://github.com/dibbed/tenant-rag/blob/main/docs/reviews/tenant-rag-hardening/final-report.md" },
        { label: "Architectural comparison", url: "https://github.com/dibbed/tenant-rag/blob/main/docs/COMPARISON.md" },
        { label: "CI workflow", url: "https://github.com/dibbed/tenant-rag/blob/main/.github/workflows/ci.yml" },
      ],
    },
    highlights: [
      "PostgreSQL 17 forced RLS, non-owner NOBYPASSRLS role & salted scrypt API keys",
      "LRU-bounded per-tenant vector stores and indexed SemanticCache invalidation",
      "CI security regression suite & executable two-tenant walkthrough",
      "Bilingual EN/FA hybrid retrieval and a 160-query offline evaluation corpus",
    ],
    highlightsFa: [
      "RLS اجباری PostgreSQL 17، نقش غیرمالک NOBYPASSRLS و کلیدهای scrypt نمک‌دار",
      "فضای برداری محدودشده با LRU و ابطال هم‌زمان کش معنایی هر مستاجر",
      "مجموعه تست رگرسیون امنیتی CI و دموی اجرایی دومستاجری",
      "بازیابی ترکیبی دوزبانه فارسی/انگلیسی و مجموعه ارزیابی آفلاین ۱۶۰ پرسشی",
    ],
    terminalPreview: {
      command: "pytest tests/integration/test_multi_tenant_isolation.py -q",
      output: [
        "# Demonstration only: run the real test module above for actual results.",
        "# Coverage includes API authorization and tenant-scoped retrieval.",
        "# Test counts and pass/fail status depend on the checked-out revision.",
      ],
    },
    architecture: {
      mermaid:
        "flowchart LR\n Client[API Client] --> Auth[Authentication]\n Auth --> Tenant[Tenant Scope]\n Tenant --> Vector[(Tenant Vector Store)]\n Tenant --> Cache[(Tenant Cache)]\n Vector --> Answer[Retrieval Result]\n Cache --> Answer",
      summary:
        "The request boundary authenticates a principal and restricts retrieval and caching to its tenant namespace; this does not imply encryption at rest.",
      summaryFa:
        "هر درخواست احراز هویت می‌شود و بازیابی و کش فقط در محدوده همان مستاجر انجام می‌شود. این جداسازی به معنی رمزنگاری داده‌ها در حالت ذخیره‌شده نیست.",
      nodes: [
        {
          id: "Auth",
          label: "Authentication",
          role: "Verifies incoming requests using hashed API keys and resolves an authenticated tenant principal before business logic runs.",
          roleFa: "درخواست‌های ورودی را با کلید API هش‌شده احراز هویت می‌کند و شناسه مستاجر را قبل از اجرای منطق اصلی استخراج می‌کند.",
        },
        {
          id: "Tenant",
          label: "Tenant Scope",
          role: "Enforces strict namespace scoping so queries can only address indices and cache entries owned by the caller.",
          roleFa: "محدوده نام هر مستاجر را اعمال می‌کند تا کوئری‌ها صرفاً به ایندکس و کش همان مستاجر دسترسی داشته باشند.",
        },
        {
          id: "Vector",
          label: "Tenant Vector Store",
          role: "Stores document embeddings partitioned by tenant to prevent cross-tenant retrieval leakage.",
          roleFa: "بردارهای اسناد را به تفکیک هر مستاجر ذخیره می‌کند تا هیچ نشتی بازیابی بین مستاجرها رخ ندهد.",
        },
        {
          id: "Cache",
          label: "Tenant Cache",
          role: "Semantic response cache scoped strictly per tenant so similar queries never share answers across accounts.",
          roleFa: "کش معنایی پاسخ‌ها به صورت مجزا برای هر مستاجر تا پرسش‌های مشابه بین حساب‌ها به اشتراک گذاشته نشوند.",
        },
      ],
    },
  },
  {
    name: "Psychology Atlas",
    description:
      "Persian-first educational web app with Django/DRF and Next.js. Organizes psychology concepts, sourced knowledge graphs, Brain Atlas and assessment references. Educational, not diagnostic.",
    descriptionFa:
      "وب‌اپ آموزشی فارسی‌محور با Django/DRF و Next.js برای مفاهیم روانشناسی، گراف دانش مستند، اطلس مغز و اطلاعات مرجع سنجش. ابزار تشخیص بالینی نیست.",
    tech: ["Python", "Django", "Next.js", "PostgreSQL", "Knowledge Graph"],
    repoUrl: "https://github.com/dibbed/psychology-atlas",
    startUrl: "https://github.com/dibbed/psychology-atlas#visual-tour",
    focus: ["Backend", "Frontend", "Psychology"],
    featured: true,
    caseStudy: {
      problem: "Persian-language learners need psychology references that distinguish sourced educational material from diagnosis and speculation.",
      problemFa: "یادگیرنده فارسی‌زبان به منابع روانشناسی نیاز دارد که محتوای آموزشی مستند را از تشخیص بالینی و ادعاهای بدون پشتوانه جدا کند.",
      approach: "A Persian-first Next.js interface and Django API organize linked concepts, brain references and assessment metadata with attribution.",
      approachFa: "رابط فارسی‌محور Next.js و API جنگو، مفاهیم مرتبط، مراجع اطلس مغز و داده‌های سنجش را همراه با ارجاع منظم می‌کنند.",
      evidence: [
        { label: "Repository overview", url: "https://github.com/dibbed/psychology-atlas/blob/main/README.md" },
        { label: "Brain atlas API implementation", url: "https://github.com/dibbed/psychology-atlas/blob/main/backend/atlas/brain_views.py" },
        { label: "CI workflow", url: "https://github.com/dibbed/psychology-atlas/blob/main/.github/workflows/ci.yml" },
      ],
    },
    highlights: [
      "Persian-first RTL architecture with Django REST API & Next.js frontend",
      "Source-attributed knowledge graphs, Brain Atlas & assessment references",
      "Explicit scientific provenance, content rights & non-diagnostic scope",
    ],
    highlightsFa: [
      "معماری فارسی‌محور و راست‌چین با بک‌اند Django REST و فرانت‌اند Next.js",
      "گراف دانش مستند، اطلس مغز و مرجع ابزارهای سنجش روانشناختی",
      "شفافیت در ارجاع علمی، حقوق محتوا و تفکیک آموزش از تشخیص بالینی",
    ],
    terminalPreview: {
      command: "curl -s /api/v1/atlas/concepts/?lang=fa | jq '.results[0]'",
      output: [
        "{",
        '  "domain": "psychopathology",',
        '  "provenance": "peer-reviewed-source",',
        '  "disclaimer": "educational-reference-only",',
        '  "graph_relations": ["brain_regions", "assessments"]',
        "}",
      ],
    },
    architecture: {
      mermaid:
        "flowchart LR\n UI[Next.js UI] --> API[Django REST API]\n API --> DB[(PostgreSQL)]\n API --> Graph[Knowledge Graph]\n Graph --> Sources[Reviewed Sources]",
      summary:
        "A bilingual learning interface reads reviewed educational records and relationships through Django APIs. The repository documents licensing and scientific provenance.",
      summaryFa:
        "رابط آموزشی دوزبانه، داده‌ها و روابط بازبینی‌شده را از APIهای Django می‌خواند. منبع داده علمی و محدودیت مجوزهای محتوا مستند است.",
      nodes: [
        {
          id: "UI",
          label: "Next.js UI",
          role: "Persian-first RTL educational frontend rendering concept explorers, Brain Atlas views, and assessment guides.",
          roleFa: "رابط کاربری آموزشی راست‌چین برای مرور مفاهیم، نمای اطلس مغز و راهنمای ابزارهای سنجش.",
        },
        {
          id: "API",
          label: "Django REST API",
          role: "Serves structured educational entities, relationship queries, and provenance metadata.",
          roleFa: "موجودیت‌های آموزشی ساختاریافته، روابط گراف و متادیتای منابع علمی را از طریق API ارائه می‌دهد.",
        },
        {
          id: "Graph",
          label: "Knowledge Graph",
          role: "Connects psychological constructs, neuroanatomy regions, and assessment references without clinical diagnosis claims.",
          roleFa: "مفاهیم روانشناسی، نواحی مغزی و ابزارهای سنجش را به هم پیوند می‌دهد بدون آنکه ادعای تشخیص بالینی داشته باشد.",
        },
        {
          id: "Sources",
          label: "Reviewed Sources",
          role: "Tracks scientific attribution and licensing boundaries for educational content integrity.",
          roleFa: "ارجاع‌های علمی و محدودیت‌های مجوز محتوا را برای حفظ دقت و اعتبار آموزشی ثبت می‌کند.",
        },
      ],
    },
  },
  {
    name: "Telegram Voice Streamer",
    description:
      "Self-hosted Telegram audio and video streaming bot with MTProto helper pools, playback recovery, group administration and subscription-credit management. Available as an initial alpha package on PyPI.",
    descriptionFa:
      "ربات خودمیزبان پخش صوت و تصویر در تماس‌های گروهی تلگرام با استخر حساب‌های کمکی MTProto، بازیابی پخش، مدیریت گروه و اعتبار اشتراک. نسخه آلفای اولیه در PyPI منتشر شده است.",
    tech: ["Python", "Kurigram", "PyTgCalls", "FFmpeg", "Redis", "PostgreSQL"],
    repoUrl: "https://github.com/dibbed/telegram-voice-streamer",
    startUrl: "https://github.com/dibbed/telegram-voice-streamer/blob/main/docs/START_HERE.md",
      packageName: "telegram-voice-streamer",
      packageUrl: "https://pypi.org/project/telegram-voice-streamer/",
    focus: ["Backend", "DevOps", "Automation"],
    architecture: {
      mermaid:
        "flowchart LR\n Telegram[Telegram Group] --> Pool[Helper Pool]\n Pool --> Media[FFmpeg Pipeline]\n Pool --> Redis[(Redis Coordination)]\n Pool --> DB[(PostgreSQL State)]\n Media --> Call[Voice Stream]",
      summary:
        "Coordinates helper sessions, media processing and transactional playback queues with instance-scoped databases and locks. CI verifies PostgreSQL/Redis isolation, worker restart and database backup/restore; live Telegram capacity is not independently benchmarked.",
      summaryFa:
        "هماهنگی نشست‌های کمکی، پردازش رسانه و صف پخش تراکنشی با دیتابیس و قفل‌های مستقل هر نمونه انجام می‌شود. CI جداسازی PostgreSQL و Redis، راه‌اندازی مجدد Worker و پشتیبان‌گیری و بازیابی دیتابیس را آزمایش می‌کند؛ ظرفیت پخش زنده تلگرام هنوز اندازه‌گیری نشده است.",
    },
  },
  {
    name: "Smart Periodic Table",
    description:
      "Persian-first educational periodic table with 118 element records, schematic 3D shell models, comparisons, practice quizzes and simplified phase estimates. The same React UI runs statically on GitHub Pages or with an Express/SQLite API.",
    descriptionFa:
      "جدول تناوبی آموزشی فارسی‌محور با ۱۱۸ رکورد عنصر، مدل شماتیک سه‌بعدی لایه‌ها، مقایسه، آزمون تمرینی و تخمین ساده فاز. رابط React مشترک به‌صورت ایستا در GitHub Pages یا با API و SQLite اجرا می‌شود.",
    tech: ["React", "Three.js", "Vite", "Express", "SQLite", "Playwright"],
    repoUrl: "https://github.com/dibbed/smart-periodic-table-fullstack",
    startUrl: "https://github.com/dibbed/smart-periodic-table-fullstack/blob/main/docs/START_HERE.md",
    focus: ["Backend", "Frontend"],
    architecture: {
      mermaid:
        "flowchart LR\n Data[Canonical element snapshot] --> Static[Bundled JSON]\n Data --> Seed[SQLite seed]\n Seed --> DB[(SQLite)]\n DB --> API[Express API]\n Static --> UI[React and Three.js UI]\n API --> UI",
      summary:
        "One canonical element dataset feeds the static bundle and the default SQLite seed. Both runtimes use the same React UI; GitHub Pages does not host the API. Phase estimates are conservative educational approximations, not a phase diagram.",
      summaryFa:
        "یک مجموعه داده مرجع، داده بسته ایستا و Seed پیش‌فرض SQLite را تأمین می‌کند. هر دو حالت از رابط React مشترک استفاده می‌کنند؛ GitHub Pages میزبان API نیست. تخمین فاز صرفاً یک تقریب آموزشی است، نه نمودار تعادل فازی.",
    },
    caseStudy: {
      problem: "Duplicate data, diverging client/server phase estimates, and a mobile inspector that could block element selection.",
      problemFa: "داده‌های تکراری، اختلاف تخمین فاز در کلاینت و سرور و پنل جزئیات موبایل که می‌توانست مانع انتخاب عنصر شود.",
      approach: "Consolidated the runtime snapshot, aligned phase logic and clarified scientific limitations. Added regression checks for all element records and Playwright coverage of the built full-stack, static and mobile Chromium views. Independent scientific review remains open.",
      approachFa: "یکپارچه‌سازی داده مرجع، هماهنگ‌سازی منطق فاز و توضیح محدودیت‌های علمی. افزودن تست رگرسیون برای همه رکوردها و آزمون Playwright روی نسخه Full-stack، ایستا و نمای موبایل Chromium. بازبینی مستقل علمی همچنان باقی است.",
      evidence: [
        { label: "Data provenance and scientific limits", url: "https://github.com/dibbed/smart-periodic-table-fullstack/blob/main/docs/DATA_AND_SCIENCE.md" },
        { label: "Phase regression tests", url: "https://github.com/dibbed/smart-periodic-table-fullstack/blob/main/tests/phase-contract.test.js" },
        { label: "Browser tests and CI", url: "https://github.com/dibbed/smart-periodic-table-fullstack/actions/workflows/ci.yml" },
        { label: "Live static demo", url: "https://dibbed.github.io/smart-periodic-table-fullstack/" },
      ],
    },
    demoUrl: "https://dibbed.github.io/smart-periodic-table-fullstack/",
  },
  {
    name: "TTSKit",
    description:
      "Published Python speech SDK and CLI on PyPI, focused on Persian. Supports Edge TTS, gTTS and offline Piper with verified model downloads, optional FastAPI and Telegram adapters, and process-safe disk caching.",
    descriptionFa:
      "کتابخانه و ابزار خط فرمان تبدیل متن به گفتار منتشرشده در PyPI با تمرکز بر فارسی. پشتیبانی از Edge TTS، gTTS و Piper آفلاین، دانلود مدل با اعتبارسنجی، FastAPI و تلگرام اختیاری و کش ایمن در چند پردازش.",
    tech: ["Python", "FastAPI", "Edge TTS", "Piper", "FFmpeg", "PyPI"],
    repoUrl: "https://github.com/dibbed/TTSKit-multi-engine-tts",
    startUrl: "https://github.com/dibbed/TTSKit-multi-engine-tts/blob/main/docs/START_HERE.md",
    packageUrl: "https://pypi.org/project/ttskit-multi-engine/",
    packageName: "ttskit-multi-engine",
    focus: ["Backend", "AI/ML"],
    terminalPreview: {
      command: "pip install ttskit-multi-engine",
      output: [
        "Successfully installed ttskit-multi-engine",
        "ttskit --help",
      ],
    },
    architecture: {
      mermaid:
        "flowchart LR\n SDK[Python SDK and CLI] --> Router[Engine Router]\n API[Optional FastAPI] --> Router\n Telegram[Optional Telegram] --> Router\n Router --> Engines[TTS Engines]\n Router --> Cache[Disk and Redis Cache]\n Models[Verified local voice models] --> Engines\n Engines --> Audio[Audio Output]",
      summary:
        "Lightweight SDK with optional runtime extras, checksum-verified Piper models, explicit offline routing, API authentication and atomic disk-cache transactions. The published package is tested in a clean environment.",
      summaryFa:
        "کتابخانه سبک با وابستگی‌های اختیاری، مدل‌های Piper دارای اعتبارسنجی SHA-256، مسیریابی آفلاین، احراز هویت API و تراکنش اتمیک کش دیسکی. نصب بسته منتشرشده در محیط تازه آزمایش شده است.",
    },
    caseStudy: {
      problem: "Bundled voice weights and tightly coupled dependencies made installs heavy; caching and fallback needed stronger behavioral guarantees.",
      problemFa: "وزن مدل‌های صوتی و وابستگی‌های یکپارچه نصب را سنگین می‌کردند؛ کش و fallback نیز نیاز به تضمین‌های رفتاری دقیق‌تر داشتند.",
      approach: "Separate optional runtimes, verify pinned voice artifacts, test cache concurrency and publish through GitHub Actions Trusted Publishing. The Persian CPU benchmark is hardware-specific, not a production capacity estimate.",
      approachFa: "جداسازی وابستگی‌های اختیاری، اعتبارسنجی مدل‌های نسخه‌ثابت، آزمون هم‌زمانی کش و انتشار با Trusted Publishing. بنچمارک CPU فارسی وابسته به سخت‌افزار است و ظرفیت سرویس واقعی را تخمین نمی‌زند.",
      evidence: [
        { label: "PyPI package", url: "https://pypi.org/project/ttskit-multi-engine/" },
        { label: "Persian benchmark and audio", url: "https://github.com/dibbed/TTSKit-multi-engine-tts/blob/main/docs/benchmark-persian.md" },
        { label: "Regression tests and CI", url: "https://github.com/dibbed/TTSKit-multi-engine-tts/actions" },
        { label: "GitHub releases", url: "https://github.com/dibbed/TTSKit-multi-engine-tts/releases" },
      ],
    },
  },
  {
    name: "CLI Orchestrator",
    description:
      "Python command-line harness for a separate orchestrator and worker process, with structured JSON contracts, bounded output capture, timeout handling and offline mock workflows.",
    descriptionFa:
      "چارچوب خط فرمان پایتونی با عامل هماهنگ‌کننده و پردازه اجرایی مجزا، قرارداد JSON، محدودیت حجم خروجی، مدیریت زمان‌پایان و اجرای آزمایشی آفلاین.",
    tech: ["Python", "CLI", "Subprocess", "Agent Workflow"],
    repoUrl: "https://github.com/dibbed/cli-orchestrator",
    startUrl: "https://github.com/dibbed/cli-orchestrator/blob/main/docs/START_HERE.md",
    focus: ["Automation", "AI/ML"],
    architecture: {
      mermaid:
        "flowchart LR\n Task[Task] --> Planner[Orchestrator]\n Planner --> Worker[Worker Subprocess]\n Worker --> Capture[Bounded Output]\n Capture --> Planner",
      summary:
        "Captures CLI output within configured limits, rejects nonzero exits and attempts bounded process-tree cleanup. Worker separation is not an OS sandbox.",
      summaryFa:
        "خروجی خط فرمان را با سقف مشخص دریافت می‌کند، خروج ناموفق را رد می‌کند و برای توقف پردازه‌ها تلاش محدود انجام می‌دهد. جداسازی پردازه به معنای محیط ایزوله امنیتی نیست.",
    },
  },
  {
    name: "JobVision Auto-Apply",
    description:
      "Playwright listing filters with optional Gemini matching, atomic local application records and preview-only default. Explicit live attempts require manual pending-state review.",
    descriptionFa:
      "فیلتر آگهی‌های شغلی با Playwright، تطبیق اختیاری Gemini، ذخیره اتمیک سوابق و پیش‌نمایش به‌صورت پیش‌فرض. ارسال واقعی به اقدام صریح و بررسی دستی وضعیت نیاز دارد.",
    tech: ["Python", "Playwright", "Browser Automation", "CSV"],
    repoUrl: "https://github.com/dibbed/jobvision-auto-apply",
    startUrl: "https://github.com/dibbed/jobvision-auto-apply/blob/main/docs/START_HERE.md",
    focus: ["Automation"],
    architecture: {
      mermaid:
        "flowchart LR\n Filters[Job Filters] --> Browser[Playwright]\n Browser --> Jobs[Matching Listings]\n Jobs --> Preview[Preview]\n Preview --> Review[Explicit Review]\n Review --> State[Atomic Pending State]",
      summary:
        "Dry runs do not write application records; uncertain submissions are recorded as pending and blocked from automatic repetition. Live website behavior is not verified by offline tests.",
      summaryFa:
        "پیش‌نمایش سوابق ارسال را تغییر نمی‌دهد. ارسال نامطمئن در وضعیت انتظار ثبت می‌شود و تکرار خودکار آن مسدود است. تست آفلاین رفتار زنده سایت را تأیید نمی‌کند.",
    },
  },
  {
    name: "Nginx SSL Auto",
    description:
      "CLI for Nginx reverse proxies and Certbot TLS provisioning, with staged configuration writes, validation and restoration of previous configuration on failure.",
    descriptionFa:
      "ابزار خط فرمان پیکربندی پروکسی معکوس Nginx و گواهی Certbot، همراه با نوشتن مرحله‌ای، اعتبارسنجی و بازیابی تنظیمات قبلی در صورت خطا.",
    tech: ["Python", "Nginx", "Certbot", "TLS", "CLI"],
    repoUrl: "https://github.com/dibbed/nginx-ssl-auto",
    startUrl: "https://github.com/dibbed/nginx-ssl-auto/blob/main/docs/START_HERE.md",
    focus: ["DevOps", "Automation"],
    architecture: {
      mermaid:
        "flowchart LR\n CLI[CLI] --> Backup[Previous Config]\n CLI --> Stage[Staged Config]\n Stage --> Validate[Validation]\n Validate --> Reload[Nginx Reload]\n Validate --> Rollback[Rollback on Failure]\n Backup --> Rollback\n CLI --> Certbot[Certbot]",
      summary:
        "Checks configuration before activation and restores saved configuration on failure. Privileged live server and Certbot changes are not covered by offline tests.",
      summaryFa:
        "تنظیمات پیش از فعال‌سازی بررسی و در صورت شکست بازیابی می‌شوند. تست آفلاین تغییرات واقعی سرور و Certbot را پوشش نمی‌دهد.",
    },
  },
  {
    name: "IranConcert Scanner",
    description:
      "Playwright seating-map inspection with local configuration validation, browser resource cleanup, duplicate-action protection and manual order submission by default.",
    descriptionFa:
      "بررسی نقشه صندلی‌ها با Playwright، اعتبارسنجی تنظیمات محلی، آزادسازی منابع مرورگر، جلوگیری از اقدام تکراری و ثبت دستی سفارش به‌صورت پیش‌فرض.",
    tech: ["Python", "Playwright", "Browser Automation"],
    repoUrl: "https://github.com/dibbed/iranconcert_scanner",
    startUrl: "https://github.com/dibbed/iranconcert_scanner/blob/main/docs/START_HERE.md",
    focus: ["Automation"],
    architecture: {
      mermaid:
        "flowchart LR\n Config[Validated Config] --> Browser[Browser Lifecycle]\n Browser --> Map[Seat Map]\n Map --> Review[Bounded Selection]\n Review --> Manual[Manual Order Review]",
      summary:
        "Offline browser fixtures verify guarded selection, duplicate-action prevention and cancellation. The current live website and ticket purchases are not verified.",
      summaryFa:
        "تست‌های مرورگر محلی کنترل انتخاب، جلوگیری از اقدام تکراری و لغو را بررسی می‌کنند. عملکرد زنده سایت و خرید بلیت تأیید نشده است.",
    },
  },
  {
    name: "Redis & Mongo Backup Tool",
    description:
      "Python CLI with streaming binary-safe Redis backups, checksum validation and absolute expiry preservation; staged MongoDB archives and explicit legacy restore support.",
    descriptionFa:
      "ابزار خط فرمان پایتون با پشتیبان‌گیری جریانی و باینری Redis، بررسی یکپارچگی و حفظ زمان انقضا، آرشیو مرحله‌ای MongoDB و بازیابی صریح فرمت قدیمی.",
    tech: ["Python", "Redis", "MongoDB", "CLI"],
    repoUrl: "https://github.com/dibbed/redis-mongo-backup-tool",
    startUrl: "https://github.com/dibbed/redis-mongo-backup-tool/blob/main/docs/START_HERE.md",
    focus: ["Backend", "DevOps"],
    architecture: {
      mermaid:
        "flowchart LR\n CLI[CLI] --> Redis[Redis Stream]\n Redis --> Check[Integrity Check]\n Check --> Files[Backup Files]\n CLI --> Mongo[MongoDB Tools]\n Mongo --> Stage[Staged Archive]\n Stage --> Files",
      summary:
        "Streams Redis records without loading the complete dataset and validates backups before restoring. MongoDB archives are staged before replacement; restores are not transactional.",
      summaryFa:
        "رکوردهای Redis بدون بارگذاری کل داده‌ها به‌صورت جریانی ذخیره و پیش از بازیابی بررسی می‌شوند. آرشیو MongoDB قبل از جایگزینی آماده می‌شود؛ بازیابی تراکنشی نیست.",
    },
  },
  {
    "name": "Rahvane",
    "description": "Alpha routing and travel-time evaluation backend using Valhalla, with Persian web and Android planners, route comparison and opt-in trip timing. External-provider clearance and comparative accuracy are not established.",
    "descriptionFa": "بک‌اند آزمایشی مسیریابی و ارزیابی زمان سفر با Valhalla، برنامه‌ریز فارسی وب و اندروید، مقایسه مسیر و ثبت زمان سفر با رضایت کاربر. مجوز ارائه‌دهندگان بیرونی و برتری دقت هنوز تأیید نشده‌اند.",
    "tech": [
      "Python",
      "FastAPI",
      "Valhalla",
      "Android",
      "Geospatial"
    ],
    "repoUrl": "https://github.com/dibbed/rahvane",
    "startUrl": "https://github.com/dibbed/rahvane#readme",
    "focus": [
      "Backend",
      "Frontend"
    ],
    "architecture": {
      "mermaid": "flowchart LR\n Web[Persian Web] --> API[Routing API]\n Android[Android Planner] --> API\n API --> V[Valhalla]\n V --> API\n API --> Routes[Route Candidates]",
      "summary": "Operator-managed Valhalla is the active routing provider. Neshan adapter is implemented and contract-tested but unregistered; Balad is unimplemented. Local benchmarks are not production or on-device accuracy evidence.",
      "summaryFa": "Valhalla با مدیریت اپراتور ارائه‌دهنده فعال است. آداپتور نشان پیاده‌سازی و تست قراردادی شده اما ثبت نشده؛ بلد پیاده‌سازی نشده است. بنچمارک محلی تأیید دقت یا عملکرد واقعی نیست."
    }
  },
  {
    "name": "RT Retest Transfer",
    "description": "Exploratory paired Stroop and Flanker analysis of reaction-time trimming and test-retest agreement. Public aggregate results, reproducibility checks and methods; not peer reviewed.",
    "descriptionFa": "تحلیل اکتشافی زوجی استروپ و فلنکر درباره حذف دنباله‌های زمان واکنش و توافق بازآزمایی. نتایج تجمیعی، روش و بررسی بازتولیدپذیری عمومی؛ بدون داوری علمی.",
    "tech": [
      "Python",
      "Psychometrics",
      "ICC",
      "Secondary Analysis",
      "Reproducibility"
    ],
    "repoUrl": "https://github.com/dibbed/rt-retest-transfer-research",
    "startUrl": "https://github.com/dibbed/rt-retest-transfer-research#readme",
    "focus": [
      "Psychology",
      "Research"
    ],
    "architecture": {
      "mermaid": "flowchart LR\n S[Paired sessions] --> C[Condition scores]\n C --> M[Mean]\n C --> T[10 percent trim]\n M --> I[ICC agreement]\n T --> I\n I --> R[Paired contrasts]",
      "summary": "Compares mean-based and trimmed interference scores using ICC(A,1). All four original within-cohort simultaneous contrast intervals include zero. Exploratory computational evidence, not proof of improved measurement or peer-reviewed science.",
      "summaryFa": "نمره تداخل مبتنی بر میانگین و میانگین برش‌خورده با ICC(A,1) مقایسه می‌شود. هر چهار فاصله همزمان درون‌گروهی اصلی شامل صفر هستند. این شواهد محاسباتی اکتشافی است، نه اثبات بهبود سنجش یا پژوهش داوری‌شده."
    }
  },
  {
    "name": "ADHD Reaction-Time Clustering",
    "description": "Exploratory reproducible secondary analysis of adjacency among relatively slow correct Go responses across two ADHD stop-signal cohorts. Aggregate findings only; not a diagnostic tool or peer-reviewed publication.",
    "descriptionFa": "تحلیل ثانویه اکتشافی و بازتولیدپذیر مجاورت پاسخ‌های صحیح Go نسبتاً کند در دو نمونه تکلیف توقف پاسخ ADHD. نتایج تجمیعی؛ نه ابزار تشخیص و نه مقاله داوری‌شده.",
    "tech": [
      "Python",
      "Reaction Time",
      "Stop-Signal Task",
      "Secondary Analysis",
      "Reproducibility"
    ],
    "repoUrl": "https://github.com/dibbed/adhd-rt-clustering-public",
    "startUrl": "https://github.com/dibbed/adhd-rt-clustering-public#readme",
    "focus": [
      "Psychology",
      "Research"
    ],
    "architecture": {
      "mermaid": "flowchart LR\n D[Public source datasets] --> V[Valid correct Go trials]\n V --> S[Context strata]\n S --> O[Observed adjacency]\n S --> N[Expected adjacency]\n O --> R[Residual and contrasts]\n N --> R",
      "summary": "Neither reported group contrast establishes greater clustering in ADHD. The UCLA analysis is cross-task transport, not same-protocol replication. No participant-level source data are bundled.",
      "summaryFa": "هیچ‌یک از دو مقایسه گروهی افزایش خوشه‌بندی در ADHD را اثبات نمی‌کند. تحلیل UCLA انتقال بین تکلیف‌هاست، نه تکرار دقیق پروتکل. داده خام افراد در مخزن قرار ندارد."
    }
  },
  {
    "name": "Reaction-Time Clustering Utility",
    "description": "MIT-licensed original Python research utility and synthetic examples for context-conditioned adjacency of slow correct responses. Software-only release, distinct from the exploratory analysis.",
    "descriptionFa": "ابزار پژوهشی پایتون با مجوز MIT و مثال‌های مصنوعی برای مجاورت پاسخ‌های صحیح کند با شرط‌گذاری بر بافت تکلیف. انتشار صرفاً نرم‌افزاری و جدا از تحلیل اکتشافی.",
    "tech": [
      "Python",
      "Statistics",
      "Sequence Analysis",
      "Research Software",
      "pytest"
    ],
    "repoUrl": "https://github.com/dibbed/adhd-rt-clustering-code",
    "startUrl": "https://github.com/dibbed/adhd-rt-clustering-code#readme",
    "focus": [
      "Psychology",
      "Research"
    ],
    "architecture": {
      "mermaid": "flowchart LR\n A[Valid observations] --> B[Within-stratum threshold]\n B --> C[Adjacent trial pairs]\n C --> D[Observed minus expected]\n D --> E[Descriptive statistic]",
      "summary": "Uses a within-stratum 75th-percentile threshold and truly adjacent valid positions; errors, missing responses and Stop trials are barriers. Tests address arithmetic and adapters, not individual clinical validity.",
      "summaryFa": "از صدک ۷۵ در هر لایه و موقعیت‌های معتبر واقعاً مجاور استفاده می‌کند؛ خطاها، داده‌های گمشده و آزمون‌های Stop مانع مجاورت هستند. تست‌ها محاسبات و آداپتورها را بررسی می‌کنند، نه اعتبار بالینی."
    }
  },
];

export const achievements: Achievement[] = [
  {
    label: "Project Showcases",
    value: String(projects.length),
  },
  {
    label: "Supported OS Targets",
    value: "2",
  },
  {
    label: "Chemistry Elements",
    value: "118",
  },
  {
    label: "Case Studies",
    value: "3",
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor's in Psychology (In Progress)",
    degreeFa: "کارشناسی روان‌شناسی (در حال تحصیل)",
    institution: "Islamic Azad University, Gorgan",
    institutionFa: "دانشگاه آزاد اسلامی، گرگان",
    period: "In progress",
    periodFa: "در حال تحصیل",
    focus: "Psychology, learning and research",
    focusFa: "روان‌شناسی، یادگیری و پژوهش",
  },
  {
    degree: "Associate Degree in Computer Studies",
    degreeFa: "کاردانی کامپیوتر",
    institution: "Islamic Azad University, Gorgan",
    institutionFa: "دانشگاه آزاد اسلامی، گرگان",
    period: "Completed",
    periodFa: "فارغ‌التحصیل",
    focus: "Computer studies",
    focusFa: "رشته کامپیوتر",
  },
];
