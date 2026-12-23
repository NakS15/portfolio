/**
 * ------------------------------------------------------------------
 *  SINGLE SOURCE OF TRUTH
 * ------------------------------------------------------------------
 *  Everything personal lives here. To customise the whole site you
 *  should only ever need to edit THIS file (plus dropping your resume
 *  résumé PDF and headshot into /public).
 *
 *  Fields marked  // TODO  are the ones I could not fill for you.
 * ------------------------------------------------------------------
 */

export type Social = {
  key: "github" | "linkedin" | "credly" | "email";
  label: string;
  href: string;
  handle: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  /** What was built at this employer, grouped by product or client. */
  projects: { name: string; note?: string; points: string[] }[];
  stack: string[];
};

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  /** Optional real screenshot shown when the project row is expanded. */
  image?: { src: string; alt: string; width: number; height: number; caption?: string };
  /** Optional external link (repo / case study). "" hides the link. */
  href?: string;
  /** Shows an "In progress" tag next to the title. */
  status?: "in-progress";
  /** Optional short note shown beside the tags (e.g. "Fictional-data demo"). */
  context?: string;
  /** Detail shown when the project row is expanded. */
  highlights?: string[];
  /** Optional override for the primary link text when href isn't a repo (e.g. "Live demo"). */
  linkLabel?: string;
  /** Optional recorded walkthrough, linked from the expanded row. */
  videoHref?: string;
  /** Optional live demo alongside the project's primary link. */
  demoHref?: string;
};

export type Cert = {
  title: string;
  issuer: string;
  href: string;
};

// Career start: IBM, June 2022. Computed on each build/request instead of a
// hardcoded string so "years of experience" never silently goes stale.
const CAREER_START = new Date(2022, 5, 1);
export function yearsOfExperience(): string {
  const months =
    (Date.now() - CAREER_START.getTime()) / (1000 * 60 * 60 * 24 * 30.4369);
  return (months / 12).toFixed(1);
}

export const site = {
  name: "Nakul Bukkawar",
  initials: "NB",
  role: "Backend & full-stack engineer",
  location: "Nagpur, India",
  availability: "Open to remote & hybrid roles",
  // Last working day at the current employer, so recruiters can see the
  // earliest realistic start date.
  lastWorkingDay: "Feb 20, 2027",

  headline: "I build backend services for payments, import forecasting and compliance data.",
  // Phrases in the headline that reveal the system behind them. `proof` indexes into `proof` below.
  headlineTerms: [
    {
      term: "payments",
      system: "HDFC Bank FASTAG backend",
      detail: "Java and Quarkus microservices, 2M+ transactions a day",
      where: "IBM",
      proof: [0, 1],
    },
    {
      term: "import forecasting",
      system: "Importer Prognose Tool",
      detail: "Quarkus microservices and Angular, 35% faster after caching work",
      where: "BMW",
      proof: [2],
    },
    {
      term: "compliance data",
      system: "MATCHA Compliance Data Platform",
      detail: "GraphQL bulk editing across 16,000+ records",
      where: "BMW",
      proof: [] as number[],
    },
  ],
  subhead:
    "Full Stack Developer at BMW TechWorks India since June 2025. Before that, IBM from 2022 to 2025 on client systems for HDFC Bank, AT&T and Horizon BCBS. Outside work I build LLM tooling, including TrellisLLM, a model gateway with semantic caching.",
  description:
    "Backend and full-stack engineer at BMW TechWorks India, previously IBM (HDFC Bank, AT&T, Horizon BCBS). Java, TypeScript, Python.",

  email: "nakulbukkawar07@gmail.com",
  // Phone number intentionally omitted from source. Public repos + committed
  // git history are not a safe place for a personal phone number. If you
  // want to show it somewhere, read it from process.env.CONTACT_PHONE
  // (set in an untracked .env.local) inside the component that needs it.

  // Drop a square headshot at /public/headshot.jpg and set this to "/headshot.jpg".
  // Left blank, the site shows a clean "NB" monogram instead.
  photoUrl: "",

  // One public résumé. Keep the PDF in /public in sync with this path.
  resumes: [
    { label: "Résumé", href: "/Nakul-Bukkawar-Resume.pdf" },
  ],

  socials: [
    {
      key: "github",
      label: "GitHub",
      href: "https://github.com/NakS15",
      handle: "@NakS15",
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nakul-bukkawar-115a89204/",
      handle: "in/nakul-bukkawar",
    },
    {
      key: "credly",
      label: "Credly",
      href: "https://www.credly.com/users/nakul-bukkawar",
      handle: "AWS, GCP & Azure badges",
    },
    {
      key: "email",
      label: "Email",
      href: "mailto:nakulbukkawar07@gmail.com",
      handle: "nakulbukkawar07@gmail.com",
    },
  ] as Social[],

  // Numbers shown in the hero. Each one comes from a resume bullet below.
  proof: [
    { value: "2M+", label: "FASTAG transactions a day through HDFC Bank's backend", source: "IBM · HDFC Bank" },
    { value: "50%", label: "lower response times after a PostgreSQL schema redesign", source: "IBM · HDFC Bank" },
    { value: "35%", label: "performance gain on the Importer Prognose Tool from caching and domain-driven design", source: "BMW" },
    { value: "85%", label: "test coverage on AT&T's Common Test Platform, up from 45%", source: "IBM · AT&T" },
  ],

  education: {
    degree: "B.E. Electronics & Communication, minor in Computer Science",
    school: "RCOEM, Nagpur",
    year: "2022",
    note: "CGPA 8.35",
  },

  stack: [
    { group: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript", "Bash"] },
    { group: "Backend", items: ["Quarkus", "Spring Boot", "Node.js", "FastAPI", "Flask", "Django", "GraphQL", "Mutiny"] },
    { group: "Frontend", items: ["Angular", "RxJS / NgRx", "React", "Next.js"] },
    { group: "Data & Messaging", items: ["PostgreSQL", "pgvector", "Oracle", "MySQL", "MongoDB", "Redis", "BigQuery", "Flyway", "Kafka", "RabbitMQ"] },
    { group: "Cloud & DevOps", items: ["GCP", "AWS", "Azure", "Docker", "Kubernetes", "GitHub Actions", "GitLab CI", "Jenkins"] },
    { group: "Testing & Security", items: ["JUnit", "REST Assured", "Playwright", "Jasmine / Karma", "RBAC", "AES-256-GCM", "Audit logging"] },
    { group: "GenAI & ML", items: ["Anthropic API", "RAG", "MCP", "LLM routing & caching", "LangGraph", "Ollama", "Pandas / NumPy"] },
  ],

  experience: [
    {
      company: "BMW TechWorks India",
      role: "Full Stack Developer",
      period: "Jun 2025 - Present",
      location: "Pune",
      projects: [
        {
          name: "MATCHA Compliance Data Platform",
          note: "Aug 2026 - present",
          points: [
            "Developing GraphQL APIs (Node.js, TypeScript, Drizzle ORM, PostgreSQL) for admin-only bulk editing across 16,000+ compliance records, with Zod validation and role-based access control.",
            "Writing data-translation and reconciliation logic that maps legacy data into the new compliance model, so automated imports no longer create duplicate records.",
            "Building a configuration-driven filtering and global search framework (React, TypeScript) with saved filter groups across enterprise data grids.",
          ],
        },
        {
          name: "CO2MOS Importer Platform",
          note: "Jun 2025 - Jul 2026 · Angular, Quarkus/Java",
          points: [
            "Designed a rule-based matching algorithm in Java that scores component pairs by weighted similarity, replacing manual SME lookup for most records.",
            "Removed N+1 query patterns with bulk-fetch REST endpoints to cut per-vehicle load times; owns Flyway migrations, Docker Compose environments and GitHub Actions CI/CD.",
            "Prototyped an LLM-first mapping pipeline on the Anthropic API (Claude) with a deterministic rule-based fallback and a two-stage human review step.",
          ],
        },
        {
          name: "Importer Prognose Tool",
          note: "Aug 2025 - May 2026",
          points: [
            "Built Quarkus microservices and REST APIs on PostgreSQL with reactive data flows (Mutiny, RxJS); improved performance by 35% through caching and domain-driven design.",
            "Kept code coverage above 85% with JUnit, Jasmine and Karma; GitLab CI/CD and Docker for delivery.",
          ],
        },
      ],
      stack: ["Java", "Quarkus", "Angular", "React", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "Flyway"],
    },
    {
      company: "IBM",
      role: "Full Stack Developer",
      period: "Jun 2022 - May 2025",
      location: "Pune",
      projects: [
        {
          name: "Bestseller India",
          note: "Fabric.ai data platform · 2025",
          points: [
            "Built the Pandas/NumPy feature pipeline for a demand-forecasting model and served it through Python Cloud Functions (model training was owned by data science).",
            "Set up a GCP API Gateway in front of 15+ microservices, and a Cloud Filestore + GCS storage design that cut infrastructure costs by 40%.",
          ],
        },
        {
          name: "HDFC Bank",
          note: "FASTAG migration · 2024",
          points: [
            "Led the migration of a legacy C# monolith to Java/Quarkus microservices serving 2M+ transactions a day, with zero downtime and full backward compatibility.",
            "50% faster responses and 3x throughput, validated by load testing; PostgreSQL schema redesign with rollback procedures and no data loss.",
            "RabbitMQ async messaging and circuit breakers; uptime reached 99.95% and incident response time fell 70%.",
          ],
        },
        {
          name: "AT&T",
          note: "Common Test Platform · 2023",
          points: [
            "Replaced manual testing with an automated framework (REST Assured, JUnit, Drools), raising coverage from 45% to 85% and cutting test cycles by 65%.",
            "Automated provisioning with Bash and Jenkins, saving 200+ hours of manual work a month.",
          ],
        },
        {
          name: "Horizon BCBS",
          note: "Healthcare APIs · 2022-2023",
          points: [
            "Cut daily production errors from 150+ to under 2 and response times by 60% with caching, query tuning and connection pooling.",
            "Built Spring Boot, Kafka and MongoDB services for 10x traffic growth; Splunk dashboards reduced MTTR by 70%.",
          ],
        },
      ],
      stack: ["Java", "Quarkus", "Spring Boot", "Python", "PostgreSQL", "RabbitMQ", "Kafka", "MongoDB", "GCP"],
    },
  ] as Experience[],

  // Independent work only. Employer and client work lives under `experience`.
  projects: [
    {
      title: "TrellisLLM",
      blurb:
        "A multi-provider LLM gateway: routes each request across Groq, Gemini and OpenRouter by tier, runs prompt-injection guardrails, and caches responses by exact match (Redis) and by meaning (pgvector).",
      tags: ["Python", "FastAPI", "pgvector", "Redis", "Next.js"],
      href: "https://github.com/NakS15/TrellisLLM",
      demoHref: "https://trellis-llm.vercel.app/",
      status: "in-progress",
      videoHref: "/trellis-demo.html",
      image: {
        src: "/trellis-demo-poster.png",
        alt: "TrellisLLM playground showing an exact cache hit, routed model, latency, cost saved and guardrail status",
        width: 834,
        height: 606,
        caption: "The playground after an exact cache hit: the route taken, latency, cost saved and guardrail result.",
      },
      highlights: [
        "Multi-tenant FastAPI gateway with tier routing across Groq, Gemini and OpenRouter; upstream API keys stay server-side.",
        "Two-tier caching: exact match in Redis, semantic match with pgvector embeddings.",
        "Pre-flight prompt-injection guardrails, plus live latency, cache-hit and usage metrics in the console.",
      ],
    },
    {
      title: "RAG knowledge engine",
      blurb:
        "Question answering over a document set, with citation-backed answers. Hybrid retrieval on PostgreSQL + pgvector; answers generated with the Anthropic API.",
      tags: ["Python", "FastAPI", "pgvector", "Anthropic API"],
      href: "https://github.com/NakS15/RAG-Knowledge-Engine",
      highlights: [
        "Chunking, embedding and hybrid retrieval on PostgreSQL + pgvector.",
        "Responses are grounded in the retrieved context, end to end through the Anthropic API.",
      ],
    },
    {
      title: "MCP tool server",
      blurb:
        "A Model Context Protocol server that exposes a custom tool to an LLM client.",
      tags: ["TypeScript", "MCP", "Node.js"],
      href: "https://github.com/NakS15/MCP-tool-server",
      highlights: [
        "Follows the MCP spec and runs end to end locally.",
      ],
    },
    {
      title: "Kissan DocCheck",
      blurb:
        "A PWA that reads crop-insurance documents with a local vision LLM, then runs deterministic consistency checks once a person has verified the fields.",
      tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Ollama"],
      href: "https://github.com/NakS15/Kissan-DocCheck",
      demoHref: "https://doccheck-demo.onrender.com/login",
      context: "Demo uses fictional data",
      highlights: [
        "Field extraction runs on a local vision model (Ollama); seven versioned checks only run after human verification.",
        "AES-256-GCM encryption at rest, Aadhaar masking with a server-side guard, role-based access, audit logs and automatic purge.",
        "Covered by unit tests and Playwright end-to-end tests.",
      ],
    },
    {
      title: "Saree marketplace MVP",
      blurb:
        "A multi-vendor marketplace: sellers run their own storefronts, buyers browse and pay through Razorpay.",
      tags: ["React", "Node.js", "MongoDB", "Razorpay"],
      href: "https://github.com/NakS15/saree",
      demoHref: "https://sareebazaar-frontend.onrender.com/",
      highlights: [
        "Separate customer, vendor and admin roles, each with its own dashboard.",
        "Razorpay checkout, with payments confirmed by webhook.",
        "JWT and Google OAuth sign-in, Cloudinary image uploads, email and SMS order notifications.",
      ],
    },
  ] as Project[],

  certs: [
    {
      title: "AWS Certified Developer - Associate",
      issuer: "Amazon Web Services",
      href: "https://www.credly.com/users/nakul-bukkawar",
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      href: "https://www.credly.com/users/nakul-bukkawar",
    },
    {
      title: "Google Cloud Digital Leader",
      issuer: "Google Cloud",
      href: "https://www.credly.com/users/nakul-bukkawar",
    },
    {
      title: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      href: "https://www.credly.com/users/nakul-bukkawar",
    },
  ] as Cert[],
};

export type Site = typeof site;
