import { Project, SkillCategory, Experience, SocialLink, StatItem } from '../types';

export const portfolioInfo = {
  name: "Sanjay Singha",
  title: "Software Engineer & Architect",
  tagline: "Building resilient distributed systems, modern web experiences & scalable cloud infrastructure.",
  shortBio: "Dedicated to building high-performance web applications and scalable infrastructure. Based at the intersection of aesthetic design and robust data architecture.",
  fullBio: `I am a Software Engineer and Solutions Architect with deep passion for building high-concurrency web platforms, microservices, and elegant user interfaces. With a solid foundation in modern TypeScript, React, Go, and cloud orchestration, I specialize in transforming complex business problems into reliable, modular, and delightful software solutions.

I actively contribute to open-source software, advocate for type-safe codebases, test-driven development, and developer ergonomics. When I'm not writing code or architecting systems, I explore cutting-edge edge-computing primitives, LLM applications, and clean API design.`,
  location: "San Francisco, CA / Remote",
  email: "make.sanjoy@gmail.com",
  status: "Available for high-impact roles & consulting",
  statusBadges: ["Available for hire", "Remote Friendly", "Full-Stack & Cloud"],
  quote: "Code is poetry written for machines to understand human dreams.",
  experienceYears: "6+",
  openSourceRepos: "40+",
  availabilityNotice: "Currently accepting freelance architectural consulting and full-time technical leadership opportunities."
};

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/makesanjoy",
    username: "makesanjoy",
    icon: "Github",
    primary: true
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/sanjay-01-singha/",
    username: "sanjay-01-singha",
    icon: "Linkedin",
    primary: true
  },
  {
    name: "Email",
    url: "mailto:make.sanjoy@gmail.com",
    username: "make.sanjoy@gmail.com",
    icon: "Mail",
    primary: true
  }
];

export const statItems: StatItem[] = [
  {
    id: "exp",
    label: "Industry Experience",
    value: "6+ Years",
    change: "Engineering & Architecture",
    icon: "Clock"
  },
  {
    id: "projects",
    label: "Production Deployments",
    value: "45+",
    change: "99.99% Uptime",
    icon: "Rocket"
  },
  {
    id: "oss",
    label: "GitHub Repositories",
    value: "40+",
    change: "Active Open Source",
    icon: "GitBranch"
  },
  {
    id: "latency",
    label: "Avg P99 Latency Cut",
    value: "42%",
    change: "Through Optimization",
    icon: "Zap"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend & UI",
    skills: [
      { name: "React 19 / Next.js", level: 95, description: "Server Components, Suspense, Concurrent Mode" },
      { name: "TypeScript", level: 95, description: "Advanced Generics, Strict Type Safety, AST" },
      { name: "Tailwind CSS & UI/UX", level: 92, description: "Bento Layouts, Responsive Architecture, Micro-interactions" },
      { name: "Motion & Animation", level: 88, description: "Fluid Choreography, Gestures, 60fps Transitions" },
      { name: "State Architecture", level: 90, description: "Zustand, Redux Toolkit, React Query/TanStack" }
    ]
  },
  {
    name: "Backend & Systems",
    skills: [
      { name: "Node.js & Express", level: 92, description: "High-throughput APIs, WebSockets, Streams" },
      { name: "Go (Golang)", level: 85, description: "Concurrency channels, Goroutines, Microservices" },
      { name: "REST & GraphQL & gRPC", level: 90, description: "Schema-first design, TypeGen, Rate limiting" },
      { name: "PostgreSQL & Redis", level: 88, description: "Indexing, Query Plans, In-Memory Caching, PubSub" }
    ]
  },
  {
    name: "Cloud & DevOps",
    skills: [
      { name: "Docker & Containers", level: 90, description: "Multi-stage builds, Distroless images, OCI standards" },
      { name: "AWS & Cloud Run", level: 86, description: "ECS, Lambda, S3, IAM, CloudFront, Terraform" },
      { name: "CI/CD & GitHub Actions", level: 92, description: "Automated pipelines, Matrix testing, Releases" },
      { name: "Observability & Sentry", level: 84, description: "Distributed tracing, Prometheus, OpenTelemetry" }
    ]
  },
  {
    name: "Architecture & Practices",
    skills: [
      { name: "System Design", level: 92, description: "Distributed caching, Event-driven architecture, CQRS" },
      { name: "Performance Optimization", level: 94, description: "Bundle tree-shaking, Core Web Vitals, CDN edge routing" },
      { name: "Clean Code & TDD", level: 90, description: "Vitest, Jest, Playwright, Domain-Driven Design" },
      { name: "Security & OAuth 2.0", level: 88, description: "JWT, RBAC, HTTPS/TLS, OWASP guidelines" }
    ]
  }
];

export const allSkillsList = [
  "React / Next.js",
  "TypeScript",
  "Node.js",
  "Go (Golang)",
  "PostgreSQL",
  "Redis",
  "Docker",
  "AWS Cloud",
  "Tailwind CSS",
  "GraphQL / gRPC",
  "System Architecture",
  "CI/CD Workflows"
];

export const projectsList: Project[] = [
  {
    id: "nexus-dash",
    title: "Nexus Dash",
    tagline: "Real-time SaaS Telemetry & Analytics Platform",
    description: "An enterprise telemetry dashboard that aggregates multi-tenant traffic logs, error rates, and API usage with sub-millisecond querying over time-series data.",
    category: "Full Stack",
    featured: true,
    bentoSpan: "col-span-1 md:col-span-2 row-span-1",
    gradient: "from-blue-600 to-indigo-700",
    accentColor: "#3B82F6",
    technologies: ["React", "TypeScript", "Node.js", "Redis", "TimescaleDB", "Tailwind CSS"],
    githubUrl: "https://github.com/makesanjoy",
    liveUrl: "https://github.com/makesanjoy",
    metrics: [
      { label: "Throughput", value: "250k req/s" },
      { label: "Latency", value: "< 12ms" },
      { label: "Active Tenants", value: "1,200+" }
    ],
    highlights: [
      "Custom canvas-accelerated real-time chart visualizer with zero frame drops",
      "Dynamic multi-tenant authorization layer with granular RBAC permissions",
      "Zero-downtime distributed Redis pub/sub queue engine"
    ]
  },
  {
    id: "cloudscale",
    title: "CloudScale",
    tagline: "AWS Infrastructure Cost & Health Optimizer",
    description: "An autonomous cloud resource monitoring bot and optimizer that identifies idle container instances, unattached EBS volumes, and stale snapshots across multi-region AWS clusters.",
    category: "Cloud & Systems",
    featured: true,
    bentoSpan: "col-span-1 md:col-span-2 row-span-1",
    gradient: "from-emerald-600 to-teal-800",
    accentColor: "#10B981",
    technologies: ["Go", "AWS SDK", "Docker", "Terraform", "React", "Prometheus"],
    githubUrl: "https://github.com/makesanjoy",
    liveUrl: "https://github.com/makesanjoy",
    metrics: [
      { label: "Cost Saved", value: "34% avg" },
      { label: "AWS Regions", value: "14" },
      { label: "Clusters", value: "85+" }
    ],
    highlights: [
      "Automated rightsizing suggestions with instant one-click rollback capabilities",
      "Comprehensive compliance reports generated via asynchronous worker pools",
      "Custom Go daemon compiled to single static binary under 18MB"
    ]
  },
  {
    id: "devpulse",
    title: "DevPulse API Gateway",
    tagline: "Ultra-low Latency Reverse Proxy & Edge Router",
    description: "High-performance edge proxy featuring dynamic token-bucket rate limiting, automatic SSL termination, circuit breakers, and distributed request deduplication.",
    category: "Cloud & Systems",
    featured: false,
    technologies: ["Go", "gRPC", "Redis", "Docker", "eBPF"],
    githubUrl: "https://github.com/makesanjoy",
    metrics: [
      { label: "P99 Latency", value: "1.4ms" },
      { label: "Memory Footprint", value: "28MB" }
    ],
    highlights: [
      "Implemented SIMD-accelerated JSON and protobuf parsing",
      "Seamless zero-loss hot config reload with zero dropped TCP connections"
    ]
  },
  {
    id: "synapse-ai",
    title: "Synapse Document Intelligence",
    tagline: "Vector Embeddings & Semantic Retrieval Engine",
    description: "A semantic search and document synthesis pipeline built with vector embeddings, chunking algorithms, and streaming synthesis for technical documentation.",
    category: "AI & Data",
    featured: false,
    technologies: ["TypeScript", "Python", "pgvector", "Next.js", "Tailwind CSS"],
    githubUrl: "https://github.com/makesanjoy",
    metrics: [
      { label: "Query Speed", value: "65ms" },
      { label: "Accuracy", value: "98.4%" }
    ],
    highlights: [
      "Hybrid dense & sparse BM25 reranking for technical code corpora",
      "Interactive conversational citation overlay for enterprise teams"
    ]
  },
  {
    id: "flowcraft",
    title: "FlowCraft Workflow Builder",
    tagline: "Visual Drag-and-Drop Node Automation Canvas",
    description: "An intuitive interactive node orchestration tool that lets developers build complex webhook automations, ETL transformers, and API pipelines visually.",
    category: "Frontend",
    featured: false,
    technologies: ["React", "TypeScript", "Zustand", "Canvas / SVG", "Tailwind CSS"],
    githubUrl: "https://github.com/makesanjoy",
    metrics: [
      { label: "Nodes Supported", value: "50+" },
      { label: "FPS Canvas", value: "60 FPS" }
    ],
    highlights: [
      "Custom topological sorting execution engine in Web Workers",
      "Export directly to executable Dockerfiles or serverless functions"
    ]
  }
];

export const experienceTimeline: Experience[] = [
  {
    id: "exp-1",
    period: "2023 — Present",
    role: "Senior Software Engineer & Architect",
    company: "TechFlow Systems",
    location: "San Francisco, CA (Remote)",
    summary: "Leading the core platform team architecting distributed microservices, edge caching, and scalable React frontend foundations used by over 300,000 monthly developers.",
    technologies: ["React", "TypeScript", "Go", "PostgreSQL", "Docker", "AWS", "Kubernetes"],
    achievements: [
      "Architected real-time WebSocket infrastructure reducing message delivery latency from 180ms to 24ms",
      "Spearheaded company-wide migration to modern React 19 architecture, improving Core Web Vitals score from 68 to 99",
      "Mentored 8 junior and mid-level engineers through structured code reviews and system design workshops"
    ]
  },
  {
    id: "exp-2",
    period: "2021 — 2023",
    role: "Full Stack Engineer",
    company: "Creative Pixels Studio",
    location: "New York, NY",
    summary: "Designed and implemented end-to-end full-stack SaaS applications, custom CMS engines, and customer analytics portals for enterprise clients.",
    technologies: ["TypeScript", "Next.js", "Node.js", "GraphQL", "Redis", "Tailwind CSS"],
    achievements: [
      "Built headless e-commerce and SaaS dashboard integrations generating over $4M in processed transactions",
      "Implemented automated CI/CD pipeline reducing release cycle times by 65%",
      "Engineered responsive UI systems with strict WCAG AA accessibility compliance"
    ]
  },
  {
    id: "exp-3",
    period: "2019 — 2021",
    role: "Frontend Developer",
    company: "Startup Labs",
    location: "Remote",
    summary: "Focused on crafting high-fidelity design systems, fluid animations, and data visualizers for fast-growing early-stage venture startups.",
    technologies: ["React", "JavaScript (ES6+)", "REST APIs", "CSS Grid", "Jest"],
    achievements: [
      "Developed custom component library adopted across 4 sibling products",
      "Boosted organic search traffic by 120% through server-side rendering and performance audits"
    ]
  }
];

export const terminalCommands: Record<string, string> = {
  "whoami": "Sanjay Singha — Software Engineer, Distributed Systems Architect & Web Enthusiast.",
  "skills": "Frontend: React, TypeScript, Tailwind | Backend: Go, Node.js, PostgreSQL | Cloud: Docker, AWS, CI/CD",
  "github": "https://github.com/makesanjoy — Explore 40+ public repositories & open source work.",
  "linkedin": "https://www.linkedin.com/in/sanjay-01-singha/ — Connect with me professionally.",
  "contact": "Email: make.sanjoy@gmail.com | Open for remote opportunities.",
  "interests": "Distributed systems, compilers, generative UI, clean typography, coffee brewing ☕",
  "help": "Available commands: whoami, skills, github, linkedin, contact, interests, clear"
};
