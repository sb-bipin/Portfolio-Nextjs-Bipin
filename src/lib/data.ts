export const profile = {
  name: "Bipin Poudel",
  role: "Software Engineer",
  specialization: "Full-Stack Developer",
  location: "Kathmandu, Nepal",
  email: "imarkbipin@gmail.com",
  intro:
    "Crafting elegant solutions with .NET, Angular, and JavaScript. Passionate about building scalable web applications that make a difference.",
  about:
    "I am a Full-Stack Developer from Kathmandu, Nepal, currently pursuing a Masters in Computer Science and Information Technology at Lincoln University. I love building scalable web applications and modern websites with .NET and Angular.",
  motto: "Love to build. Love to innovate.",
};

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/sb-bipin",
    handle: "@sb-bipin",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sb-bipin-paudel",
    handle: "/in/sb-bipin-paudel",
  },
  {
    label: "Email",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`,
    handle: profile.email,
  },
] as const;

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces that feel fast and considered.",
    items: ["Angular", "HTML5", "CSS / Bootstrap", "JavaScript"],
  },
  {
    title: "Backend",
    description: "APIs built to hold up under real load.",
    items: [".NET Core", "C#", "REST APIs", "Auth & Authorization"],
  },
  {
    title: "Data",
    description: "Schemas, queries, and the details in between.",
    items: ["SQL Server", "MySQL", "MSSQL", "Database Design"],
  },
  {
    title: "Tooling",
    description: "The workflow behind the code.",
    items: ["Git & GitHub", "Postman", "CI / CD", "Agile with Azure"],
  },
  {
    title: "Exploring",
    description: "Always adding something new to the toolkit.",
    items: ["Django", "Python", "Java", "React.js", "Next.js"],
  },
];

export const marqueeSkills = [
  "Angular",
  ".NET Core",
  "C#",
  "JavaScript",
  "SQL Server",
  "CQRS",
  "MediatR",
  "REST APIs",
  "EF Core",
  "Redis",
  "Git",
  "Django",
];

export type Project = {
  id: string;
  title: string;
  category: "FinTech" | "Enterprise" | "Internal" | "Academic";
  summary: string;
  stack: string[];
  highlights: string[];
  accent: "violet" | "emerald";
  index: string;
};

export const projects: Project[] = [
  {
    id: "fewa-card-portal",
    title: "Fewa Card Portal",
    category: "FinTech",
    summary:
      "A full-featured portal for managing debit, credit, and express cards issued by banks, including BTRT and CRD file generation.",
    stack: [".NET Core", "Angular", "CQRS", "MediatR", "EF Core"],
    highlights: [
      "Built from scratch with domain ownership",
      "Manages card cycles and related operations",
      "Works with BTRT, CRD, and ISO8583 concepts",
    ],
    accent: "violet",
    index: "01",
  },
  {
    id: "ipos",
    title: "IPOS – POS Management",
    category: "Enterprise",
    summary:
      "Manages the complete lifecycle of POS devices — deployment, configuration, reconfiguration, support, and maintenance.",
    stack: [".NET Core", "Angular", "REST APIs"],
    highlights: [
      "Services that communicate with the Txn Dashboard",
      "Refactored code for clarity and performance",
    ],
    accent: "emerald",
    index: "02",
  },
  {
    id: "transaction-dashboard",
    title: "Transaction Dashboard",
    category: "FinTech",
    summary:
      "A backend-only system providing detailed transaction insights across POS devices, merchants, and banks.",
    stack: [".NET Core", "REST APIs", "SQL Server"],
    highlights: [
      "Processes transaction data from IPOS systems",
      "Merchant-wise and bank-wise tracking",
      "Optimized APIs for performance and reliability",
    ],
    accent: "violet",
    index: "03",
  },
  {
    id: "icms",
    title: "ICMS – Card Management",
    category: "FinTech",
    summary:
      "A banking card management system for issuing cards to cooperatives through multi-stage workflows and NEPS switch integration.",
    stack: [".NET", "Angular", "CQRS", "Redis"],
    highlights: [
      "Clean Architecture with CQRS and MediatR",
      "Redis caching implementation",
      "Code refactor and query optimization",
    ],
    accent: "emerald",
    index: "04",
  },
  {
    id: "ims",
    title: "IMS – Inventory System",
    category: "Internal",
    summary:
      "An internal test project designed from scratch to manage company inventory using modern backend architecture.",
    stack: [".NET Core", "EF Core", "CQRS"],
    highlights: [
      "Designed from scratch",
      "CQRS with Clean Architecture",
      "Entity Framework Core data layer",
    ],
    accent: "violet",
    index: "05",
  },
  {
    id: "rental-management",
    title: "Rental Management System",
    category: "Academic",
    summary:
      "A web-based rental platform developed as a college project to list and manage rooms, houses, and flats.",
    stack: ["Django", "Python", "SQLite"],
    highlights: [
      "Follows the MVT architecture",
      "Listing and rental management flows",
      "SQLite for data persistence",
    ],
    accent: "emerald",
    index: "06",
  },
];

export const projectFilters = ["All", "FinTech", "Enterprise", "Other"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export type TimelineEntry = {
  role: string;
  organization: string;
  period: string;
  description: string;
};

export const experience: TimelineEntry[] = [
  {
    role: "Software Engineer",
    organization: "Imark Pvt. Ltd.",
    period: "Jul 2024 — Present",
    description:
      "Working on enterprise-level web applications with .NET and Angular. Contributing to backend APIs, frontend UI, and performance optimization.",
  },
  {
    role: "Trainee",
    organization: "Imark Pvt. Ltd.",
    period: "Apr 2024 — Jul 2024",
    description:
      "Worked on enterprise web applications and built an Inventory Management System to streamline internal tracking.",
  },
  {
    role: "Intern",
    organization: "Nepal Telecom",
    period: "Aug 2023 — Nov 2023",
    description:
      "Hands-on experience with networking systems, enterprise software, and real-world IT operations.",
  },
];

export const education: TimelineEntry[] = [
  {
    role: "MCS.IT",
    organization: "Lincoln University",
    period: "2025 — Present",
    description:
      "Pursuing advanced studies in software engineering, networking, databases, and modern application development.",
  },
  {
    role: "Bachelor of Information Management",
    organization: "Tribhuvan University",
    period: "2019 — 2024",
    description:
      "Focused on software development, databases, networking, and web technologies. Completed academic projects in web apps and system design.",
  },
  {
    role: "+2 (Management / Computer)",
    organization: "Higher Secondary Level",
    period: "2017 — 2019",
    description:
      "Built a foundation in computer science, mathematics, and programming concepts.",
  },
];

export const stats = [
  { value: "2+", label: "Years in software" },
  { value: "5+", label: "Selected projects" },
  { value: "10+", label: "Technologies" },
];
