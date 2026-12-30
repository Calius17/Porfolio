export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface ProjectSectionItem {
  readonly heading: string;
  readonly body: string;
}

/**
 * Each detail page has five section slots. Sections whose content the owner has
 * not confirmed yet stay "todo" with empty items and are not rendered.
 */
export interface ProjectSection {
  readonly id:
    | "problem"
    | "design-decisions"
    | "architecture"
    | "what-i-learned"
    | "next-steps";
  readonly title: string;
  readonly status: "published" | "todo";
  readonly items: readonly ProjectSectionItem[];
}

export interface Project {
  /** Omitted for projects that do not have a detail page yet. */
  readonly slug?: string;
  readonly title: string;
  readonly summary: string;
  readonly status?: string;
  readonly stack?: readonly string[];
  readonly links?: readonly ProjectLink[];
  readonly sections: readonly ProjectSection[];
}

export interface Milestone {
  readonly role: string;
  readonly organization: string;
  readonly start: string;
  readonly end: string;
  readonly startDateTime: string;
  readonly endDateTime: string;
}

export interface SkillGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface BilingualLabel {
  readonly en: string;
  readonly ja: string;
}

/**
 * Public facts about the site owner and the site itself.
 * Only include details the owner has explicitly supplied.
 */
export const site = {
  name: "Tanvin Adnan Turag",
  shortName: "Taturag",
  role: "AI Engineer · Full Stack & Backend",
  roles: ["Full Stack Engineer", "AI Engineer", "Backend Engineer"],
  location: "Dhaka",
  availability: "Open to remote work",
  github: "https://github.com/Calius17",
  githubLabel: "github.com/Calius17",
} as const;

/** Owner-supplied English/Japanese label pairs for hover and focus swaps. */
export const labels = {
  work: { en: "Work", ja: "作品" },
  about: { en: "About", ja: "自己紹介" },
  journey: { en: "Journey", ja: "経歴" },
  skills: { en: "Skills", ja: "技術" },
  contact: { en: "Contact", ja: "連絡先" },
  resume: { en: "Resume", ja: "履歴書" },
  selectedWork: { en: "Selected work", ja: "主な作品" },
  remote: { en: "Open to remote work", ja: "リモート勤務希望" },
  dawn: { en: "Dawn", ja: "夜明け" },
  day: { en: "Day", ja: "昼" },
  dusk: { en: "Dusk", ja: "夕暮れ" },
  night: { en: "Night", ja: "夜" },
  name: { en: site.name, ja: "タンヴィン・アドナン・トゥラグ" },
} as const satisfies Record<string, BilingualLabel>;

export const contact = {
  email: "turag17@gmail.com",
  linkedin: "https://www.linkedin.com/in/taturag/",
  linkedinLabel: "linkedin.com/in/taturag",
} as const;

/** Fixed public path; replace the file in public/resume/ without touching markup. */
export const resume = {
  href: "/resume/cv.pdf",
} as const;

export const about = {
  degree: "BSc. in Computer Science & Engineering",
  school: "East West University",
  major: "Software Engineering",
  minor: "AI",
  graduation: "Sep 2027",
  current: "Studying for JLPT N3",
} as const;

export const projects: readonly Project[] = [
  {
    slug: "invoiceproof",
    title: "InvoiceProof",
    summary:
      "AI document intelligence for invoices and receipts. Extracts data from PDFs, images and spreadsheets, checks the arithmetic, finds duplicates and sends doubtful records to human review.",
    stack: [
      "FastAPI",
      "PostgreSQL/pgvector",
      "Redis/RQ",
      "Gemini API",
      "Python",
      "Tesseract",
      "OpenCV",
      "React",
      "TypeScript",
      "Docker",
    ],
    links: [
      {
        label: "Demo",
        href: "https://drive.google.com/file/d/11mVdCYch2aT3KEKl3cPb-43QYe-9C2nT/view?usp=drive_link",
      },
      {
        label: "Code",
        href: "https://github.com/Calius17/invoiceproof",
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        status: "published",
        items: [
          {
            heading: "Extracting and verifying invoices across formats",
            body: "InvoiceProof is an AI document intelligence system for business invoices and receipts. It accepts PDF, JPG, PNG, TIFF, XLSX, XLS and CSV uploads, extracts structured data (with OCR and capped Gemini vision fallback for poor scans), checks financial arithmetic in exact Decimal, detects duplicates and PDF-to-PDF or PDF-to-Excel discrepancies, and sends doubtful records to human review with keyword and pgvector semantic search.",
          },
        ],
      },
      {
        id: "design-decisions",
        title: "Design decisions",
        status: "published",
        items: [
          {
            heading: "Deterministic Decimal validation",
            body: "Code, never the model, validates required fields, calendar dates, ISO 4217 currency codes, line-item math, line sums, total arithmetic, source-text grounding, duplicate invoices, and PDF-to-PDF / PDF-to-Excel cross-checks. Records are classified as invoice or receipt so a receipt without an invoice number or customer name is not flagged as an error.",
          },
          {
            heading: "Local OCR with capped vision fallback",
            body: "Digital PDFs parse in 25-page pdfplumber windows (pdfplumber and pypdfium2 avoid PyMuPDF's AGPL license). Scanned pages, images and multi-frame TIFFs run OpenCV preprocessing and Tesseract OCR locally, escalating only low-confidence pages to Gemini vision up to a per-job cap (25 pages). Multi-sheet XLSX, XLS and CSV ledgers map deterministically with zero LLM calls per row.",
          },
          {
            heading: "Prompt-injection and upload hardening",
            body: "Extraction calls Google Gemini once per invoice with system_instruction separated from <document>-wrapped untrusted text (neutralizing embedded <document> tags). Uploads validate real magic bytes, file sizes, page counts, spreadsheet row limits and XLSX ZIP expansion guards, with defusedxml enabled for openpyxl.",
          },
          {
            heading: "PostgreSQL for SQL, full-text and vectors",
            body: "PostgreSQL 16 stores NUMERIC(18, 4) financial columns, full-text search (search_tsv), pg_trgm trigram indexes, indexed cross-check candidate lookups, and 768-dimension pgvector HNSW cosine similarity blended via Reciprocal Rank Fusion (RRF), keeping filters and search in one ACID database without syncing a separate vector store.",
          },
          {
            heading: "Scoped local auth and evaluation caveats",
            body: "All endpoints except GET /health require a fail-fast X-API-Key verified with constant-time comparison, and Docker Compose binds services to 127.0.0.1 only. The README notes that production deployment requires user authentication and RBAC behind TLS, and that the evaluation data is synthetic and not held out.",
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        status: "published",
        items: [
          {
            heading: "Five-service Docker Compose stack",
            body: "Docker Compose runs PostgreSQL 16 (with pgvector and pg_trgm), Redis 7, a FastAPI API (app/api, running Alembic migrations on startup), an RQ background worker (app/worker), and a React + Vite + TypeScript UI served by Nginx. REST routes mount at root and /api/v1 for uploads, status, results, PNG page previews, safe downloads, reprocessing, manual PATCH edits with record_revisions audit trails, and hybrid search.",
          },
          {
            heading: "Streaming ingestion and background pipeline",
            body: "Uploads stream to disk, check SHA-256 deduplication and enqueue RQ jobs. The worker checkpoints per-page, frame or sheet text in file_units, splits multi-invoice PDFs and TIFFs deterministically, paces and retries Gemini extraction and batched embeddings, and writes records, record_line_items, validation_issues, cross_checks and processing_events. Manual edits trigger synchronous re-validation, cross-checking and re-embedding.",
          },
          {
            heading: "Tests and benchmarks",
            body: "The offline pytest suite has 186 automated tests passing (1 skipped, using FakeGenAIClient with no live Gemini calls). On a synthetic, non-held-out evaluation set, live runs recorded 99.81% header-field accuracy (527/528) and 13/13 planted errors detected. In a 5,000-record test database using indexed candidate lookups with zero sequential scans on records, median file validation took about 22 ms (21.86 ms).",
          },
        ],
      },
      { id: "what-i-learned", title: "What I learned", status: "todo", items: [] },
      { id: "next-steps", title: "Next steps", status: "todo", items: [] },
    ],
  },
  {
    slug: "ewu-ai-assistant",
    title: "EWU AI Assistant",
    summary:
      "An educational web app answering questions about East West University in Bengali, Banglish and English, with a tuition fee calculator.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Vercel Functions",
      "Google Gemini API",
    ],
    links: [
      { label: "Live", href: "https://ewu-ai-assistant.vercel.app" },
      {
        label: "Code",
        href: "https://github.com/Calius17/ewu-ai-assistant",
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        status: "published",
        items: [
          {
            heading: "Quick answers about East West University",
            body: "The repo describes an educational web app for exploring East West University programs, tuition fees, scholarships and waivers, admission requirements and campus information, with an interactive tuition-fee calculator. The README frames it as informational only and tells users to confirm fees, admission requirements and scholarship policies with EWU Admissions.",
          },
        ],
      },
      {
        id: "design-decisions",
        title: "Design decisions",
        status: "published",
        items: [
          {
            heading: "Grounded answers with an optional model layer",
            body: "Chat calls Google Gemini when GEMINI_API_KEY is set, using an EWU-scoped system instruction and temperature 0.7. When the key is missing or a call fails, both chat handlers fall back to keyword-based answers over bundled EWU data.",
          },
          {
            heading: "Static EWU data behind the interface",
            body: "Programs, waivers, FAQs and grading data live in src/data/ewuData.ts and power the programs, waivers and campus modals. The chat handler also returns a program card when a message matches a program alias.",
          },
          {
            heading: "Fee estimates on both sides",
            body: "The tuition calculator modal computes waiver-adjusted costs locally from the bundled program data, and POST /api/calculate-fee repeats the calculation server-side: waiver amount, discounted tuition, admission fee, lab and semester fees, final payable and an estimated per-semester cost.",
          },
          {
            heading: "Bounded chat requests",
            body: "The client keeps context to the last six messages including the current one, so it sends at most five previous turns, and aborts /api/chat after 15 seconds. The server rejects a request without a message string with HTTP 400.",
          },
          {
            heading: "English, Bengali and Banglish",
            body: "The system instruction asks the model to support English, Bengali and Banglish. The Express fallback also matches some transliterated keywords such as kothay, thikana and khoroch.",
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        status: "published",
        items: [
          {
            heading: "Frontend",
            body: "React 19, TypeScript and Vite 6 with Tailwind CSS v4 through @tailwindcss/vite. App.tsx composes a chat area, a bento sidebar and modals for programs, waivers, campus and the tuition calculator; ChatArea renders Markdown with react-markdown and remark-gfm and includes copy and speech-synthesis controls.",
          },
          {
            heading: "Backend",
            body: "An Express server (server.ts) exposes /api/health, /api/programs, /api/calculate-fee and /api/chat for local development. Vercel Functions under api/ mirror those routes for deployment (chat, calculate-fee, programs, health, plus an index handler), and vercel.json rewrites non-API paths to index.html. The build runs Vite and bundles server.ts to dist/server.cjs with esbuild.",
          },
          {
            heading: "Request flow",
            body: "Chat POSTs { message, history } to /api/chat and receives { reply, programCard, suggestedQuestions }; fee calculation POSTs { programId, waiverPercent } to /api/calculate-fee and receives the breakdown. The Vercel handlers carry their own program tables separate from src/data/ewuData.ts, which the Express server imports.",
          },
          {
            heading: "Configuration",
            body: "GEMINI_API_KEY is read from the environment and documented in .env.example. The repository contains no database or user accounts.",
          },
        ],
      },
      { id: "what-i-learned", title: "What I learned", status: "todo", items: [] },
      { id: "next-steps", title: "Next steps", status: "todo", items: [] },
    ],
  },
  {
    slug: "dualkey",
    title: "DualKey",
    summary:
      "Payment authorization prototype with two-person approval, TOTP, signed single-use tokens, anomaly flags and a hash-chained audit log.",
    stack: ["Python", "Flask", "scikit-learn", "pytest"],
    links: [{ label: "Code", href: "https://github.com/Calius17/Dualkey" }],
    sections: [
      {
        id: "problem",
        title: "Problem",
        status: "published",
        items: [
          {
            heading: "Resisting AI voice-clone payment fraud",
            body: "DualKey is a two-person approval demo for money transfers built to defend against AI voice-clone fraud, for example a cloned voice of a boss urgently asking an employee to send money. All data is synthetic and no money moves: mock execution only changes a transfer's status to executed. The repo describes it as a university course project.",
          },
        ],
      },
      {
        id: "design-decisions",
        title: "Design decisions",
        status: "published",
        items: [
          {
            heading: "Advisory AI, enforced workflow",
            body: "The risk checker (a scikit-learn IsolationForest plus pressure-phrase keywords) only flags a transfer. A flagged transfer still needs two different approvers and an approver call-back confirmation. If the checker is disabled or errors, it fails safe by flagging the transfer as risk checker unavailable, and the workflow rules stay in force.",
          },
          {
            heading: "Password plus TOTP and separated roles",
            body: "Login requires both a password hash check and a current 6-digit TOTP code (pyotp with valid_window=1). Only initiators create transfers, only approvers issue and redeem approvals and confirm call-backs, and an initiator cannot approve their own transfer. The approvals table enforces UNIQUE(transfer_id, approver_id), and execution requires at least two distinct approver IDs.",
          },
          {
            heading: "Signed single-use approval tokens",
            body: "Tokens are signed with itsdangerous URLSafeTimedSerializer using the app secret and a fixed salt, expire after 600 seconds, and carry transfer_id, approver_id and a random nonce. Redemption checks the transfer and approver, then inserts the nonce into used_nonces (primary key) so a replayed token fails.",
          },
          {
            heading: "Fail-safe kill switch",
            body: "An admin-only toggle stores a frozen flag in the settings table. While frozen, creating transfers, issuing tokens, approving and confirming call-backs return HTTP 423 and are blocked.",
          },
          {
            heading: "Tamper-evident audit log",
            body: "Every event is chained with SHA-256 over prev_hash|ts|actor|action|details, starting from 64 zeros. verify_chain() recomputes links and hashes, and the admin audit page and verify_log.py report the first bad row. Passwords, TOTP codes and tokens are never logged. The documented limitation is that deleting the newest rows at the tail still verifies without an external anchor.",
          },
          {
            heading: "Session and request hardening",
            body: "Every POST checks a per-session CSRF token with hmac.compare_digest, login clears the session first, and the Flask secret key comes from DUALKEY_SECRET with the app refusing to start if it is empty. The call-back route re-checks the approver role from the database rather than trusting the session alone.",
          },
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        status: "published",
        items: [
          {
            heading: "Flask app and routes",
            body: "create_app() in app.py builds the app with a before_request CSRF check and routes for login, logout, the dashboard, the admin freeze toggle, transfer listing and creation, transfer detail, token issue, approval, call-back confirmation and the admin audit page.",
          },
          {
            heading: "Modules and SQLite schema",
            body: "db.py owns the schema and one request-scoped SQLite connection with foreign keys on; tables are users, transfers, approvals, used_nonces, audit_log, settings and known_recipients. auth.py handles passwords, TOTP, CSRF and role decorators; transfers.py handles validation, visibility, approval prechecks and execution; tokens.py, auditlog.py and risk.py own their respective controls. Jinja templates render the UI with no JavaScript framework, and seed.py, show_totp.py, verify_log.py and tamper_demo.py are command-line helpers.",
          },
          {
            heading: "Transfer flow",
            body: "An initiator creates a pending transfer; create_transfer validates a positive finite amount and a non-empty recipient, runs the advisory check and stores risk_score, flagged and flag_reason. An approver requests POST /transfers/<id>/token, receives a signed token, then posts it to /approve. maybe_execute() flips the status to executed once two distinct approvers have approved and, for flagged transfers, callback_confirmed is set via POST /callback. Initiators see only their own transfers; approvers and admins see all.",
          },
          {
            heading: "Tests",
            body: "The pytest suite in tests/ has files per feature (auth, transfers, tokens, risk, auditlog, killswitch, seed) plus test_end_to_end.py covering a normal transfer and a flagged voice-clone-style scenario. Tests use a temporary SQLite database supplied through the DATABASE config key.",
          },
        ],
      },
      { id: "what-i-learned", title: "What I learned", status: "todo", items: [] },
      { id: "next-steps", title: "Next steps", status: "todo", items: [] },
    ],
  },
  {
    title: "NeedsAI",
    summary:
      "Do you really need AI for this task? Compares simple rules with an AI model on your own examples and advises whether to replace the AI, keep it or combine both.",
    status: "Coming next",
    sections: [],
  },
  {
    title: "Kanji Sky",
    summary:
      "Every kanji you learn becomes a star, with stroke order, review cards and spaced repetition.",
    status: "Coming next",
    sections: [],
  },
];

/** Newest first, with dates shown for every milestone. */
export const milestones: readonly Milestone[] = [
  {
    role: "TechOps Specialist (Lead)",
    organization: "Doin Tech",
    start: "Jan 2026",
    end: "Dec 2026",
    startDateTime: "2026-01",
    endDateTime: "2026-12",
  },
  {
    role: "Tech Support",
    organization: "Doin Tech",
    start: "Jan 2025",
    end: "Dec 2025",
    startDateTime: "2025-01",
    endDateTime: "2025-12",
  },
  {
    role: "Full Stack Web Developer",
    organization: "Freelance on Fiverr",
    start: "Mar 2021",
    end: "Dec 2024",
    startDateTime: "2021-03",
    endDateTime: "2024-12",
  },
  {
    role: "Frontend Developer",
    organization: "CZX Inc.",
    start: "Jan 2018",
    end: "Mar 2019",
    startDateTime: "2018-01",
    endDateTime: "2019-03",
  },
];

/**
 * Owner-supplied skill groups. No proficiency levels, ratings, or unstated
 * experience are implied.
 */
export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Languages",
    items: [
      "TypeScript",
      "JavaScript",
      "Python",
      "SQL",
      "HTML",
      "CSS",
      "C++",
      "Java",
      "Rust",
    ],
  },
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Material UI",
      "Vite",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express",
      "Flask",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "Redis",
      "RQ",
      "Nginx",
      "REST APIs",
    ],
  },
  {
    label: "Data",
    items: [
      "PostgreSQL",
      "pgvector",
      "Supabase",
      "Prisma",
      "MongoDB",
      "SQLite",
    ],
  },
  {
    label: "Cloud & Tools",
    items: [
      "Docker",
      "AWS",
      "Oracle Cloud",
      "Vercel",
      "Linux",
      "Git",
      "GitHub Actions",
    ],
  },
  {
    label: "AI",
    items: [
      "scikit-learn",
      "Gemini API",
      "Claude API",
      "OpenAI API",
      "RAG",
      "structured LLM output",
      "prompt-injection defense",
      "semantic search",
      "Tesseract OCR",
      "OpenCV",
      "anomaly detection",
    ],
  },
  {
    label: "Testing & Security",
    items: ["pytest", "Vitest", "Playwright", "RBAC", "TOTP/MFA"],
  },
];
