import extraStudies from "./case-study-extensions.json";

/**
 * Editorial portfolio case studies, grounded in public repository files.
 * These explain design decisions and repository-documented validation;
 * they do not imply a deployed SaaS service or independently executed tests.
 */
export type Localized = { en: string; fa: string };

export interface CaseStudyEvidence {
  label: Localized;
  description: Localized;
  kind: "architecture" | "test" | "workflow" | "audit" | "rights";
  path: string;
}

export interface CaseStudyDecision {
  title: Localized;
  choice: Localized;
  tradeoff: Localized;
  source: string;
}

export interface CaseStudyNode {
  name: Localized;
  role: Localized;
}

export interface CaseStudy {
  slug: string;
  projectName: string;
  repo: string;
  /** Exact public source revision inspected for this story. */
  sourceCommit: string;
  category: Localized;
  headline: Localized;
  deck: Localized;
  challenge: Localized;
  implementation: Localized;
  outcome: Localized;
  honestLimit: Localized;
  stats: { value: string; label: Localized; detail: Localized }[];
  tech: string[];
  flow: CaseStudyNode[];
  decisions: CaseStudyDecision[];
  evidence: CaseStudyEvidence[];
  scopeNote: Localized;
}

const L = (en: string, fa: string): Localized => ({ en, fa });

export const caseStudies: CaseStudy[] = [
  {
    slug: "computerpilot-mcp",
    projectName: "ComputerPilot MCP",
    repo: "computerpilot-mcp",
    sourceCommit: "689c0a167fa13c191d9d04b291d080bcf8e6f69d",
    category: L("Developer infrastructure / automation", "زیرساخت توسعه و اتوماسیون"),
    headline: L(
      "Automation that knows when not to retry.",
      "اتوماسیونی که می‌داند چه زمانی نباید دوباره اجرا شود."
    ),
    deck: L(
      "ComputerPilot lets AI agents operate local files, code, browsers and Windows applications. Its persistent jobs and execution controls address a harder problem: recovering safely when the outcome of an operation is uncertain.",
      "ComputerPilot دستیارهای هوش مصنوعی را به فایل‌ها، کد، مرورگر و برنامه‌های ویندوز متصل می‌کند. کنترل اجرا و وظایف ماندگار آن برای حل مسئله‌ای مهم طراحی شده‌اند: بازیابی امن زمانی که نتیجه عملیات مشخص نیست."
    ),
    challenge: L(
      "Computer-use automation changes real systems. When a process crashes after a write, blindly replaying the step may repeat a commit, mutation or external action. The runtime also has to expose different capabilities on supported Windows and Linux release targets without pretending their desktop support is identical.",
      "اتوماسیون کنترل رایانه در سیستم واقعی تغییر ایجاد می‌کند. اگر پردازه بعد از یک عملیات نوشتن از کار بیفتد، تکرار کورکورانه ممکن است یک تغییر یا عمل خارجی را دوباره انجام دهد. امکانات ویندوز و لینوکس نیز یکسان نیست."
    ),
    implementation: L(
      "The project separates typed tool admission, operation execution, persisted job/workflow state and recovery. Durable checkpoints record progress; uncertain changes are inspected and reconciled rather than silently assumed successful or safe to repeat. Platform capability gates distinguish portable tools from Windows-only native desktop functions.",
      "سیستم اعتبارسنجی ابزار، اجرای عملیات، وضعیت ماندگار Job و Workflow و بازیابی را از هم جدا می‌کند. چک‌پوینت‌ها پیشرفت را ثبت می‌کنند و عملیات نامطمئن به‌جای تکرار خودکار، بررسی و تطبیق داده می‌شوند. محدودیت‌های هر سیستم‌عامل نیز در سطح قابلیت اعمال شده‌اند."
    ),
    outcome: L(
      "A public computer-use and automation runtime with recovery-oriented workflows, filesystem and process safeguards, and a documented platform matrix. The source includes portable browser tooling and Windows-specific native UI automation.",
      "یک محیط کنترل رایانه و اتوماسیون با گردش‌کارهای قابل بازیابی، محافظت از فایل و پردازه، و ماتریس مستند پلتفرم. اتوماسیون مرورگر قابل حمل است و امکانات بومی دسکتاپ به ویندوز محدود می‌شود."
    ),
    honestLimit: L(
      "Recovery cannot make arbitrary external side effects transactional. Windows and Linux are release targets; macOS source execution is experimental and unsupported. The full catalog is not a sandbox, and the project is not a publicly hosted control plane.",
      "بازیابی نمی‌تواند همه اثرات خارجی را تراکنشی کند. ویندوز و لینوکس هدف انتشار هستند؛ اجرای سورس در مک آزمایشی و بدون پشتیبانی رسمی است. کاتالوگ کامل محیط ایزوله امنیتی نیست و پروژه سرویس کنترل عمومی روی اینترنت محسوب نمی‌شود."
    ),
    stats: [
      { value: "2", label: L("Release OS targets", "سیستم‌عامل هدف انتشار"), detail: L("Windows and Linux; native coverage differs", "ویندوز و لینوکس با سطح قابلیت بومی متفاوت") },
      { value: "SQLite", label: L("Durable job state", "وضعیت ماندگار"), detail: L("Persisted workflows and checkpoints", "گردش‌کار و چک‌پوینت") },
      { value: "MCP", label: L("Typed tool interface", "رابط ابزار نوع‌دار"), detail: L("Capability-gated operations", "عملیات وابسته به قابلیت سیستم") },
    ],
    tech: ["Python", "MCP", "SQLite", "Playwright", "LSP", "GitHub Actions"],
    flow: [
      { name: L("Agent request", "درخواست ایجنت"), role: L("Typed MCP tool call", "فراخوانی ابزار نوع‌دار") },
      { name: L("Admission", "پذیرش"), role: L("Schema and capability checks", "اعتبارسنجی و کنترل قابلیت") },
      { name: L("Execution", "اجرا"), role: L("Files, browser, documents, desktop or processes", "کار روی فایل، مرورگر، اسناد، دسکتاپ یا پردازه") },
      { name: L("Checkpoint", "چک‌پوینت"), role: L("Persist operation and workflow state", "ذخیره وضعیت عملیات و گردش‌کار") },
      { name: L("Reconciliation", "تطبیق"), role: L("Investigate uncertain side effects", "بررسی اثرات نامطمئن") },
    ],
    decisions: [
      {
        title: L("Reconcile instead of replay", "تطبیق به جای اجرای مجدد"),
        choice: L("Mark uncertain mutations and require investigation before acknowledgement.", "عملیات تغییردهنده نامطمئن علامت‌گذاری می‌شود تا پیش از تأیید بررسی شود."),
        tradeoff: L("This adds an explicit recovery step, but avoids claiming an external write is safely repeatable.", "بازیابی مرحله بیشتری دارد، ولی از فرض اشتباه درباره امن بودن تکرار عملیات جلوگیری می‌کند."),
        source: "README.md",
      },
      {
        title: L("Durable local state", "وضعیت ماندگار محلی"),
        choice: L("Keep workflow and job checkpoints in SQLite.", "چک‌پوینت‌های کار و گردش‌کار در SQLite ذخیره می‌شوند."),
        tradeoff: L("Simplifies a local-first runtime, without pretending the journal can roll back external systems.", "برای یک ابزار محلی ساده‌تر است، اما ژورنال نمی‌تواند سیستم‌های خارجی را Rollback کند."),
        source: "docs/architecture.md",
      },
      {
        title: L("Capability-aware portability", "قابلیت‌محوری در چندسکویی"),
        choice: L("Expose portable operations across platforms and gate Windows-native desktop tools.", "عملیات قابل حمل ارائه می‌شوند و امکانات بومی ویندوز محدودسازی جداگانه دارند."),
        tradeoff: L("Platform support stays uneven but truthful; there is no false promise of desktop parity.", "پشتیبانی سیستم‌عامل‌ها کاملاً یکسان نیست، اما وعده غیرواقعی به کاربر داده نمی‌شود."),
        source: "tests/test_platform_capabilities.py",
      },
    ],
    evidence: [
      { kind: "architecture", label: L("Architecture and component boundaries", "معماری و مرز کامپوننت‌ها"), description: L("The runtime, orchestration and recovery model.", "ساختار اجرای ابزار، هماهنگی و بازیابی."), path: "docs/architecture.md" },
      { kind: "test", label: L("Platform capability regression", "تست قابلیت‌های سیستم‌عامل"), description: L("Actual source tests of supported and gated capabilities.", "فایل واقعی تست امکانات مجاز و محدودشده."), path: "tests/test_platform_capabilities.py" },
      { kind: "workflow", label: L("Platform validation workflow", "گردش‌کار اعتبارسنجی"), description: L("GitHub Actions configuration for cross-platform release checks.", "پیکربندی CI برای بررسی نسخه روی سیستم‌عامل‌های مختلف."), path: ".github/workflows/platform-validation.yml" },
      { kind: "test", label: L("Read-only HTTP onboarding", "آزمون اتصال HTTP اولیه"), description: L("Isolated loopback fixture verification.", "اعتبارسنجی نمونه در سرور محلی مجزا."), path: "tests/test_read_only_demo.py" },
      { kind: "audit", label: L("Testing standards", "استانداردهای تست"), description: L("Maintainer-defined quality and verification practices.", "چارچوب کنترل کیفیت و روش‌های اعتبارسنجی پروژه."), path: "docs/development/TESTING-STANDARDS.md" },
    ],
    scopeNote: L(
      "Source snapshot: 7 Dec 2026. Platform and test claims are scoped to the repository's documented capabilities and recorded tests, not independent certification or an assertion that all latest CI jobs passed.",
      "منبع: نسخه عمومی ۷ دسامبر ۲۰۲۶. ادعاهای تست و پلتفرم محدود به قابلیت‌های مستند و تست‌های ثبت‌شده است؛ نه تأیید مستقل یا ادعای موفقیت همه CIهای جدید."
    ),
  },
  {
    slug: "tenant-rag",
    projectName: "TenantRAG",
    repo: "tenant-rag",
    sourceCommit: "6ca0099601ba5cabd6c58e8a20a5bf781c0c2d84",
    category: L("Backend / multi-tenant retrieval", "بک‌اند و بازیابی چندمستاجری"),
    headline: L(
      "Retrieval boundaries matter more than a clever answer.",
      "مرز دسترسی به داده مهم‌تر از یک پاسخ هوشمندانه است."
    ),
    deck: L(
      "TenantRAG helps SaaS applications retrieve documents without crossing customer boundaries. Authentication, PostgreSQL row-level security, vector search and caches are designed around the same tenant identity.",
      "TenantRAG به سرویس‌های SaaS کمک می‌کند اسناد مشتریان را بدون عبور از مرز دسترسی آن‌ها بازیابی کنند. احراز هویت، کنترل دسترسی ردیفی PostgreSQL، جست‌وجوی برداری و کش همگی بر اساس هویت همان مشتری طراحی شده‌اند."
    ),
    challenge: L(
      "A shared retrieval engine is useful until one customer's document, cache entry or API key can influence another customer's result. The difficult part is keeping authorization consistent across storage, caching, ingestion, metadata and concurrent requests.",
      "موتور بازیابی مشترک تا وقتی مفید است که سند، کش یا کلید API یک مشتری وارد نتیجه مشتری دیگر نشود. چالش اصلی حفظ یک مرز امنیتی در ذخیره‌سازی، کش، ورود اسناد، متادیتا و درخواست‌های هم‌زمان است."
    ),
    implementation: L(
      "TenantRAG resolves caller identity through salted scrypt API keys and SHA-256 sessions, enforces PostgreSQL 17 forced Row-Level Security with a non-owner NOBYPASSRLS runtime role, bounds the number of resident tenant stores via an LRU cache (max 64), indexes SemanticCache by tenant with synchronous reset invalidation, and checks isolation through a security regression suite and reproducible two-tenant end-to-end walkthrough.",
      "سرویس TenantRAG هویت را با کلیدهای scrypt نمک‌دار و نشست‌های SHA-256 بررسی می‌کند، Row-Level Security اجباری PostgreSQL 17 را با نقش غیرمالک NOBYPASSRLS اعمال می‌کند، فضای برداری هر مستاجر را در کش LRU (سقف ۶۴ مخزن) جدا نگه می‌دارد، کش معنایی را با شاخص مستاجر و ابطال هم‌زمان به‌روز می‌کند و مرزها را با مجموعه تست رگرسیون امنیتی و دموی دومستاجری بررسی می‌کند."
    ),
    outcome: L(
      "An inspectable FastAPI service backed by bilingual English/Persian offline evaluation (160 queries), matched startup/cache performance telemetry, un-omitted branch coverage tracking, CycloneDX SBOM generation, and end-to-end bilingual onboarding guides.",
      "یک سرویس FastAPI قابل ممیزی همراه با ارزیابی دوزبانه فارسی/انگلیسی آفلاین (۱۶۰ پرسش)، تله‌متری همسان عملکرد، پوشش شاخه‌ای بدون استثنا، تولید SBOM و راهنمای کامل راه‌اندازی دوزبانه."
    ),
    honestLimit: L(
      "This case study describes the pinned 1.0.0 release, not the 2.0.0b2 security and compatibility beta. The beta is for isolated local evaluation, one worker and one dataset owner; migration, concurrent serving, retrieval quality and soak gates remain pending. Local FAISS is not encryption at rest; independent human review is pending.",
      "این نمونه‌کار درباره نسخه ثابت 1.0.0 است، نه بتای امنیت و سازگاری 2.0.0b2. بتا برای ارزیابی محلی ایزوله با یک Worker و یک مالک داده است؛ آزمون مهاجرت، سرویس‌دهی هم‌زمان، کیفیت بازیابی و پایداری طولانی هنوز باقی است. FAISS محلی رمزنگاری دیسک نیست و بازبینی مستقل انسانی باقی است."
    ),
    stats: [
      { value: "RLS", label: L("Metadata isolation", "جداسازی متادیتا"), detail: L("PostgreSQL 17 forced RLS + NOBYPASSRLS", "PostgreSQL 17 RLS اجباری و نقش غیرمالک") },
      { value: "scrypt", label: L("API-key storage", "ذخیره کلید API"), detail: L("Salted hashes, not plaintext secrets", "هش نمک‌دار به جای کلید خام") },
      { value: "160", label: L("Offline eval queries", "پرسش ارزیابی آفلاین"), detail: L("100 development + 60 held-out synthetic queries", "۱۰۰ پرسش توسعه و ۶۰ پرسش کنارگذاشته‌شده مصنوعی") },
    ],
    tech: ["FastAPI", "PostgreSQL", "Alembic", "Redis", "FAISS", "ChromaDB", "Qdrant", "pytest"],
    flow: [
      { name: L("API request", "درخواست API"), role: L("Edge checks, key and tenant context", "کنترل لبه، کلید و هویت مستاجر") },
      { name: L("PostgreSQL RLS", "RLS پایگاه‌داده"), role: L("SET LOCAL tenant scope and authorization", "محدوده تراکنش app.tenant_id و مجوزها") },
      { name: L("Ingestion / query", "ورود یا پرسش"), role: L("Load, normalize EN/FA, chunk, embed", "بارگذاری، نرمال‌سازی دوزبانه و بردارسازی") },
      { name: L("Tenant partition", "فضای مستاجر"), role: L("LRU-bounded store and _tenant_index cache", "مخزن با LRU محدود و کش معنایی مستاجر") },
      { name: L("Grounded response", "پاسخ مستند"), role: L("Return tenant-scoped context and citations", "پاسخ و ارجاع محدود به مستاجر مجاز") },
    ],
    decisions: [
      {
        title: L("Partitioning and PostgreSQL RLS over filter-only", "جداسازی و RLS به جای فیلتر ساده"),
        choice: L("Combine PostgreSQL forced RLS with isolated tenant vector partitions, LRU eviction, and _tenant_index semantic caching.", "ترکیب RLS اجباری PostgreSQL با پارتیشن برداری مجزا، LRU و کش معنایی با شاخص مستاجر."),
        tradeoff: L("Operates cleanly with strong blast-radius containment, at the cost of managing cold store reloads above the LRU cap.", "انفجار خطا را مهار می‌کند، ولی بالاتر از سقف LRU مستاجرها دوباره از دیسک بارگذاری می‌شوند."),
        source: "docs/architecture/tenant-partitioning-rls-case-study.md",
      },
      {
        title: L("Hashed API keys & role separation", "هش کلید API و تفکیک نقش"),
        choice: L("Store salted scrypt hashes and derive system-admin rights strictly from UserRole.SUPER_ADMIN rather than key permissions.", "ذخیره هش نمک‌دار scrypt و محدود کردن دسترسی ادمین سیستم به نقش super_admin."),
        tradeoff: L("Credential verification adds scrypt work, but avoids storing raw keys and reduces privilege-escalation risk.", "راستی‌آزمایی نسبت به مقایسه ساده سنگین‌تر است، ولی راز خام نگهداری نمی‌شود و ریسک ارتقای غیرمجاز دسترسی کاهش می‌یابد."),
        source: "tests/security/test_phase2_api_key_hashing.py",
      },
      {
        title: L("Reproducible demos & verification gates", "دمو و گیت‌های بازتولیدپذیر"),
        choice: L("Ship an executable two-tenant HTTP walkthrough alongside offline bilingual evals and CI gates.", "ارائه دموی دومستاجری قابل اجرا همراه با ارزیابی آفلاین دوزبانه و گیت‌های CI."),
        tradeoff: L("Deterministic offline embedders keep checks reproducible without hiding upstream LLM cost and latency variance.", "ارزیابی آفلاین بازتولیدپذیر است، اما جایگزین سنجش مدل زبانی زنده در محیط واقعی نمی‌شود."),
        source: "examples/two_tenant_demo.py",
      },
    ],
    evidence: [
      { kind: "architecture", label: L("Tenant partitioning & RLS case study", "مطالعه موردی جداسازی و RLS"), description: L("Why partitioning and PostgreSQL forced RLS replace filter-only indexing.", "چرایی جایگزینی فیلتر ساده با جداسازی چندلایه و RLS."), path: "docs/architecture/tenant-partitioning-rls-case-study.md" },
      { kind: "architecture", label: L("TenantRAG system architecture", "معماری TenantRAG"), description: L("FastAPI, retrieval, storage and cache layering.", "لایه‌های FastAPI، بازیابی، ذخیره‌سازی و کش."), path: "docs/ARCHITECTURE.md" },
      { kind: "test", label: L("Executable two-tenant demo", "دموی اجرایی دومستاجری"), description: L("End-to-end ingest, semantic cache, 403 cross-tenant denial, revocation and reset.", "ورود سند، کش معنایی، رد ۴۰۳ بین‌مستاجری، ابطال کلید و بازنشانی."), path: "examples/two_tenant_demo.py" },
      { kind: "test", label: L("Tenant isolation integration tests", "تست یکپارچه جداسازی مستأجر"), description: L("Security boundaries under real service interactions.", "مرزهای امنیتی در تعامل سرویس."), path: "tests/integration/test_multi_tenant_isolation.py" },
      { kind: "test", label: L("SSRF protection tests", "تست محافظت SSRF"), description: L("Input and outbound request safety checks.", "کنترل ورودی‌ها و درخواست‌های خروجی."), path: "tests/security/test_phase2_ssrf_protection.py" },
      { kind: "architecture", label: L("Bounded comparison & readiness report", "مقایسه فنی و گزارش نهایی آمادگی"), description: L("Architectural tradeoffs, coverage, mutation results, and disclosed blockers.", "موازنه‌های معماری، پوشش، تست جهش و محدودیت‌های شفاف."), path: "docs/reviews/tenant-rag-hardening/final-report.md" },
      { kind: "workflow", label: L("Verification pipeline", "پایپ‌لاین اعتبارسنجی"), description: L("CI gates for tests, PostgreSQL RLS, security, SBOM and static checks.", "گیت‌های CI برای تست، RLS، امنیت، SBOM و بررسی ایستا."), path: ".github/workflows/ci.yml" },
    ],
    scopeNote: L(
      "Source snapshot: commit 6ca0099 reviewed on 7 Dec 2026. Architecture, onboarding, PostgreSQL 17 checks, offline eval and security regression counts come from verified source and CI runs; version 1.0.0 was published from this commit and independently smoke-tested on Windows; human review is pending.",
      "منبع: کامیت 6ca0099 بررسی‌شده در ۷ دسامبر ۲۰۲۶. معماری، راهنمای راه‌اندازی، آزمون‌های PostgreSQL 17، ارزیابی آفلاین و تست‌های امنیتی مستند به سورس و CI هستند؛ نسخه 1.0.0 از همین کامیت منتشر و نصب آن روی ویندوز بررسی شده است؛ بازبینی مستقل انسانی هنوز انجام نشده."
    ),
  },
  {
    slug: "psychology-atlas",
    projectName: "Psychology Atlas",
    repo: "psychology-atlas",
    sourceCommit: "989a29a95ba5bb56d851e61d5e4b012434c82bba",
    category: L("Research-backed education / full-stack", "آموزش مستند و توسعه فول‌استک"),
    headline: L(
      "Build knowledge tools without inventing scientific certainty.",
      "ساخت ابزار دانشی، بدون ساختن قطعیت علمیِ خیالی."
    ),
    deck: L(
      "A Persian learning environment where students can explore psychology, connect concepts to scientific references, practice and build a personal library. The v1.4.0 source release documents the learner experience and its verification scope.",
      "محیطی فارسی برای دانشجویان روان‌شناسی که کشف موضوعات، ارتباط مفاهیم با منابع علمی، تمرین و ساخت کتابخانه شخصی را در کنار هم قرار می‌دهد. نسخه سورس 1.4.0 تجربه یادگیری و محدوده آزمون آن را مستند می‌کند."
    ),
    challenge: L(
      "Educational psychology references may mix scientific claims, translated terms and instruments with different licensing restrictions. A searchable product has to distinguish reviewed evidence from incomplete data, and avoid turning learning materials into clinical advice.",
      "منابع آموزشی روانشناسی ممکن است ادعاهای علمی، ترجمه‌ها و ابزارهایی با مجوزهای متفاوت را با هم ترکیب کنند. یک محصول جست‌وجوپذیر باید داده بررسی‌شده را از داده ناقص جدا کند و محتوای آموزشی را به توصیه یا تشخیص بالینی تبدیل نکند."
    ),
    implementation: L(
      "The Next.js UI and Django API expose reviewed Brain and Assessment registries, exact instrument versions/language forms, scientific attribution and global search/graph connections. Controlled publication uses pinned research artifacts and repeat-safe audit checks. The educational product intentionally excludes questionnaire content, scoring and diagnosis.",
      "رابط Next.js و API جنگو، فهرست‌های بررسی‌شده مغز و ابزارهای سنجش، نسخه و فرم زبانی دقیق، ارجاع علمی و ارتباط با جست‌وجو و گراف دانش را ارائه می‌کنند. انتشار داده با فایل‌های قفل‌شده و ممیزی تکرارپذیر کنترل می‌شود. محتوای پرسش‌نامه، نمره‌گذاری و تشخیص عمداً خارج از محدوده‌اند."
    ),
    outcome: L(
      "The v1.4.0 release records 300 responsive layout checks, 252 focused learner assertions across Chromium, Firefox and WebKit, and 28 sampled axe scans. These are local fixture checks, not production or WCAG certification. The October audit counts below remain historical.",
      "گزارش نسخه 1.4.0 شامل ۳۰۰ بررسی چیدمان واکنش‌گرا، ۲۵۲ بررسی مسیر یادگیری در سه مرورگر و ۲۸ اسکن نمونه axe است. این آزمون‌ها روی داده محلی هستند و گواهی تولید یا WCAG نیستند. اعداد ممیزی اکتبر تاریخی‌اند."
    ),
    honestLimit: L(
      "This is educational software, not a diagnostic, treatment or scoring tool. The reviewed Brain hierarchy and Persian terminology are incomplete. The public source is viewable for evaluation, but the repository explicitly grants no general open-source license.",
      "این نرم‌افزار آموزشی است، نه ابزار تشخیص، درمان یا نمره‌گذاری. سلسله‌مراتب مغز و اصطلاحات فارسی هنوز کامل نیستند. کد برای بررسی عمومی قابل مشاهده است، ولی ریپازیتوری صراحتاً مجوز متن‌باز عمومی اعطا نمی‌کند."
    ),
    stats: [
      { value: "87", label: L("Reviewed anatomy entries", "موجودیت بررسی‌شده مغز"), detail: L("Dated v0.9.2C controlled selection", "انتخاب کنترل‌شده نسخه v0.9.2C") },
      { value: "70", label: L("Sourced hierarchy links", "پیوند سلسله‌مراتبی مستند"), detail: L("Recorded in v0.9 audit", "ثبت‌شده در ممیزی v0.9") },
      { value: "5", label: L("Assessment versions", "نسخه ابزار سنجش"), detail: L("Across four instrument families", "در چهار خانواده ابزار") },
    ],
    tech: ["Next.js", "Django", "DRF", "PostgreSQL", "SQLite", "Scientific provenance"],
    flow: [
      { name: L("Reviewed sources", "منابع بررسی‌شده"), role: L("Pinned citations and rights", "ارجاع و حقوق محتوای مشخص") },
      { name: L("Controlled publication", "انتشار کنترل‌شده"), role: L("Validation and safe re-application", "اعتبارسنجی و تکرار امن") },
      { name: L("Django API", "API جنگو"), role: L("Scoped educational registries", "فهرست‌های آموزشی محدوده‌دار") },
      { name: L("Search & graph", "جست‌وجو و گراف"), role: L("Canonical public identities", "هویت‌های مرجع عمومی") },
      { name: L("Persian-first UI", "رابط فارسی‌محور"), role: L("Evidence-aware browsing", "مرور همراه با منابع") },
    ],
    decisions: [
      {
        title: L("Provenance before completeness", "اصالت منبع پیش از کامل بودن"),
        choice: L("Publish only reviewed, source-resolved entries and keep missing scientific data explicitly missing.", "فقط رکوردهای بررسی‌شده با منبع روشن منتشر می‌شوند و داده علمی ناقص، ناقص باقی می‌ماند."),
        tradeoff: L("The public atlas grows more slowly, but incomplete evidence is not presented as settled scientific fact.", "پوشش اطلس کندتر گسترش می‌یابد، اما شواهد ناکافی به‌عنوان حقیقت قطعی نمایش داده نمی‌شوند."),
        source: "docs/Psychology_Atlas_v0.9_Final_Release_Audit_2026-10-09.md",
      },
      {
        title: L("Separate instruments and forms", "تفکیک ابزار و فرم"),
        choice: L("Keep assessment family, exact version, language form, study and access rights distinct.", "خانواده ابزار سنجش، نسخه دقیق، فرم زبانی، مطالعه و حق دسترسی جدا نگهداری می‌شوند."),
        tradeoff: L("The model is more complex, but prevents misleading mergers of study findings or permissions.", "مدل داده پیچیده‌تر است، ولی از ترکیب گمراه‌کننده نتایج مطالعات و مجوزها جلوگیری می‌کند."),
        source: "backend/atlas/tests_v095_integration.py",
      },
      {
        title: L("Do not cross the clinical boundary", "عبور نکردن از مرز بالینی"),
        choice: L("Expose educational metadata without protected questionnaires, scoring keys or diagnostic behavior.", "فراداده آموزشی بدون متن محافظت‌شده پرسش‌نامه، کلید نمره‌گذاری یا رفتار تشخیصی ارائه می‌شود."),
        tradeoff: L("Interactive clinical assessment is intentionally absent; users get a clearer, rights-aware learning tool.", "سنجش بالینی تعاملی عمداً وجود ندارد؛ در عوض ابزار آموزشی شفاف‌تر و سازگار با حقوق محتوا ارائه می‌شود."),
        source: "README.md",
      },
    ],
    evidence: [
      { kind: "audit", label: L("v1.4.0 experience release", "انتشار تجربه کاربری 1.4.0"), description: L("Current release scope and verification limits.", "محدوده نسخه و حدود اعتبارسنجی."), path: "docs/RELEASE_NOTES_v1.4.0.md" },
      { kind: "test", label: L("Structured v1.4 QA evidence", "شواهد ساختاریافته آزمون 1.4"), description: L("Local fixture, browsers and sampled checks.", "داده آزمایشی محلی، مرورگرها و آزمون‌های نمونه."), path: "docs/ui/EXPERIENCE_ARCHITECTURE_QA_v1.4.0.json" },
      { kind: "audit", label: L("Dated v0.9 release audit", "ممیزی تاریخ‌دار نسخه v0.9"), description: L("Data counts, test gates, known limits and release scope.", "تعداد داده‌ها، گیت‌های تست، محدودیت‌ها و محدوده نسخه."), path: "docs/Psychology_Atlas_v0.9_Final_Release_Audit_2026-10-09.md" },
      { kind: "test", label: L("Global search integration tests", "تست یکپارچه جست‌وجو"), description: L("Scoped API and knowledge graph regression code.", "کد آزمون API و گراف دانش."), path: "backend/atlas/tests_v095_integration.py" },
      { kind: "architecture", label: L("Brain API implementation", "پیاده‌سازی API مغز"), description: L("Reviewed public anatomy resource endpoints.", "نقطه‌های دسترسی عمومی به آناتومی بررسی‌شده."), path: "backend/atlas/brain_views.py" },
      { kind: "rights", label: L("Third-party scientific attribution", "اعتبار و حقوق داده علمی"), description: L("Brain data licenses and reuse boundaries.", "مجوزهای داده مغز و محدوده بازاستفاده."), path: "docs/research/brain/v0.9.2c/THIRD_PARTY_NOTICES.md" },
      { kind: "workflow", label: L("Project CI pipeline", "پایپ‌لاین CI"), description: L("Backend, PostgreSQL, frontend and browser verification jobs.", "بررسی بک‌اند، PostgreSQL، فرانت‌اند و مرورگر."), path: ".github/workflows/ci.yml" },
    ],
    scopeNote: L(
      "Historical anatomy counts are from the 9 Oct 2026 audit; the v1.4.0 QA counts are separate local fixture checks. No live public deployment is verified. Public repository visibility is not an open-source grant; this is educational, non-diagnostic work.",
      "اعداد تاریخی آناتومی مربوط به ممیزی ۹ اکتبر هستند؛ آزمون‌های 1.4.0 جداگانه با داده محلی انجام شده‌اند. استقرار عمومی تأیید نشده است. عمومی بودن ریپازیتوری مجوز متن‌باز نیست؛ محصول آموزشی و غیرتشخیصی است."
    ),
  },
  ...extraStudies as CaseStudy[],
];

export function caseStudyForSlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}

export function caseStudyUrl(slug: string, lang: "en" | "fa" = "en"): string {
  return (lang === "fa" ? "/fa" : "") + "/case-studies/" + slug + "/";
}

export function evidenceUrl(study: CaseStudy, path: string): string {
  return "https://github.com/dibbed/" + study.repo + "/blob/" + study.sourceCommit + "/" + path;
}
