export const NAV_LINKS = [
  { label: "init", href: "#hero" },
  { label: "about", href: "#about" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
  { label: "experience", href: "#experience" },
  { label: "contact", href: "#contact" },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Smart Job Application Tracker",
    subtitle: "Full-Stack SaaS Platform",
    description:
      "Production-grade SaaS with Kanban board for tracking job applications. JWT auth, guest mode, real-time status updates across pipeline stages.",
    tags: ["Spring Boot", "React", "PostgreSQL", "Docker", "JWT"],
    tagColors: ["green", "cyan", "muted", "muted", "amber"],
    github: "https://github.com/ghanigitHub06/job-tracker-backend",
    demo: "https://job-tracker-frontend-v2.vercel.app/",
    status: "live",
    accent: "green",
    icon: "◈",
  },
  {
    id: 2,
    title: "Shortify — URL Shortener",
    subtitle: "Distributed Backend System",
    description:
      "High-performance distributed URL shortener with intelligent caching, click analytics, and sub-100ms response time. Built for scale.",
    tags: ["Spring Boot", "Redis", "Kafka", "PostgreSQL"],
    tagColors: ["green", "amber", "cyan", "muted"],
    github: "https://github.com/ganeshtirunalla06",
    demo: "null",
    status: "coming Soon",
    accent: "cyan",
    icon: "⟁",
    metric: "< 100ms",
  },
  {
    id: 3,
    title: "Lickees — POS System",
    subtitle: "Ice Cream Shop Platform",
    description:
      "Full-featured point-of-sale system with role-based access control, real-time analytics dashboard, and inventory tracking. Deployed on Vercel.",
    tags: ["React", "Vite", "Supabase", "RBAC"],
    tagColors: ["cyan", "muted", "green", "amber"],
    github: "https://github.com/ganeshtirunalla06/lickees-Sales-tracking",
    demo: "https://lickees-sales-tracking.vercel.app/",
    status: "live",
    accent: "amber",
    icon: "◎",
  },
  {
    id: 4,
    title: "Inventory Management System",
    subtitle: "Enterprise Backend API",
    description:
      "Scalable inventory management system with CRUD operations, stock tracking alerts, and RESTful APIs. Backend complete — UI under active development.",
    tags: ["Spring Boot", "PostgreSQL", "REST API"],
    tagColors: ["green", "muted", "cyan"],
    github: "https://github.com/ganeshtirunalla06",
    demo: null,
    status: "wip",
    accent: "amber",
    icon: "⬡",
    progress: { backend: 100, ui: 35 },
  },
];

export const SKILLS = {
  Backend: [
    { name: "Java", level: 85 },
    { name: "Spring Boot", level: 82 },
    { name: "Python", level: 78 },
    { name: "Django", level: 72 },
    { name: "REST APIs", level: 88 },
  ],
  Frontend: [
    { name: "React", level: 80 },
    { name: "JavaScript", level: 78 },
    { name: "HTML/CSS", level: 85 },
    { name: "Tailwind CSS", level: 75 },
  ],
  "Data & Infra": [
    { name: "PostgreSQL", level: 80 },
    { name: "Redis", level: 65 },
    { name: "Kafka", level: 60 },
    { name: "Docker", level: 68 },
    { name: "Supabase", level: 72 },
  ],
  Analytics: [
    { name: "Pandas", level: 75 },
    { name: "NumPy", level: 70 },
    { name: "Matplotlib", level: 68 },
    { name: "Power BI", level: 60 },
  ],
};

export const SKILL_BADGES = [
  "Java",
  "Spring Boot",
  "Python",
  "Django",
  "React",
  "Vite",
  "PostgreSQL",
  "Redis",
  "Kafka",
  "Docker",
  "Supabase",
  "JWT",
  "REST APIs",
  "Pandas",
  "NumPy",
  "Git",
  "Power BI",
  "Tailwind CSS",
  "JavaScript",
  "HTML/CSS",
  "Matplotlib",
  "Linux",
  "Postman",
];

export const EXPERIENCE = [
  {
    id: 1,
    role: "Backend Developer Intern",
    company: "Zenycon Solutions Pvt Ltd",
    type: "Full-time Internship",
    period: "Mar 2026 – Present",
    current: true,
    description:
      "Working on AI SaaS backend systems using Python and Django. Building RESTful APIs, integrating third-party services, and contributing to production deployments.",
    tags: ["Python", "Django", "AI SaaS", "REST APIs"],
    accent: "green",
  },
  {
    id: 2,
    role: "Java Full Stack Intern",
    company: "Brainovision Solutions",
    type: "Internship",
    period: "May 2024 – Nov 2024",
    current: false,
    description:
      "Developed full-stack applications using Java Spring Boot backend and React frontend. Built RESTful APIs, implemented authentication systems, and worked with relational databases.",
    tags: ["Java", "Spring Boot", "React", "MySQL"],
    accent: "cyan",
  },
  {
    id: 3,
    role: "Community Admin (Volunteer)",
    company: "Software Nagaram & Tech Communities",
    type: "Volunteer",
    period: "Jun 2025 – Present",
    current: true,
    description:
      "Managing 21,000+ member Telegram job community. Curating tech job listings for Indian freshers, growing @TechJobsDailyIN on X to 1,100+ followers.",
    tags: ["Community", "Content", "21K Members"],
    accent: "amber",
  },
];

export const EDUCATION = [
  {
    degree: "MCA",
    institution: "St. Ann's College of Engineering & Technology",
    score: "7.91 CGPA",
    year: "2025",
  },
  {
    degree: "B.Sc",
    institution: "Chaitanya Bharathi Degree College",
    score: "7.5 CGPA",
    year: "2022",
  },
  {
    degree: "Intermediate",
    institution: "Sri Medhavi Junior College",
    score: "7.90",
    year: "2019",
  },
  {
    degree: "Secondary",
    institution: "Sri Majeti Guravaiah High School",
    score: "8.3 GPA",
    year: "2017",
  },
];

export const CURRENTLY_LEARNING = [
  { name: "System Design", icon: "⬡", progress: 60, color: "green" },
  {
    name: "Microservices Architecture",
    icon: "◈",
    progress: 45,
    color: "cyan",
  },
  { name: "AWS Cloud (SAA-C03)", icon: "☁", progress: 30, color: "amber" },
  {
    name: "Data Structures & Algorithms",
    icon: "∑",
    progress: 55,
    color: "green",
  },
];
