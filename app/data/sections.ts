export const SECTION_SLUGS = [
  "me",
  "experience",
  "projects",
  "skills",
  "contact",
  "certifications",
  "resume",
] as const;

export type SectionSlug = (typeof SECTION_SLUGS)[number];

export type Chip = {
  icon: string;
  label: string;
  slug: SectionSlug;
};

export const chips: Chip[] = [
  { icon: "👤", label: "Me", slug: "me" },
  { icon: "💼", label: "Experience", slug: "experience" },
  { icon: "📁", label: "Projects", slug: "projects" },
  { icon: "🎓", label: "Skills", slug: "skills" },
  { icon: "📬", label: "Contact", slug: "contact" },
  { icon: "🏆", label: "Certifications", slug: "certifications" },
  { icon: "📄", label: "Resume", slug: "resume" },
];

export const experience = [
  {
    company: "Xelron",
    role: "Web Development Intern",
    period: "July 2026 – Present",
    location: "Remote",
    bullets: [
      "Designed and developed Docker-based software engineering benchmark tasks to evaluate frontier AI coding agents on debugging, system administration, security, and build workflows.",
      "Built deterministic test suites and oracle solutions, ensuring tasks were reproducible, self-contained, fair, and resistant to hardcoded solutions.",
      "Analyzed agent execution traces and failure patterns to identify task defects, calibrate difficulty, and improve benchmark quality.",
    ],
  },
  {
    company: "Visteon Corporation",
    role: "Visteon Scholar",
    period: "Dec 2025 – May 2026",
    location: "VIT",
    bullets: [
      "Selected among top students for a competitive industry-led engineering program.",
      "Gaining hands-on experience in automotive software, connected vehicle systems, and infotainment technologies.",
      "Part of the Classroom-to-Cockpit learning model focused on industry-ready engineering skills.",
    ],
  },
];

export const projects = [
  {
    emoji: "♻️",
    name: "GreenLens – AI Waste Segregation System",
    desc: "Achieved 97.28% accuracy on 30K+ images using a scalable Vision Transformer pipeline with a unified data access layer. Reduced inference latency to under 2 seconds through model quantization and batched preprocessing.",
    tags: ["Python", "PyTorch", "Vision Transformer", "Flask", "OpenCV"],
    metrics: ["97.28% Accuracy", "30K+ Images", "<2s Inference"],
    link: "https://github.com/UjjwalAsati/GreenLens",
  },
  {
    emoji: "🛡️",
    name: "TriGuard – Explainable SQL Injection Detection",
    desc: "Built an explainable SQL injection detection system achieving 99.56% accuracy across 30K+ queries. Deployed a distributed Flask service on AWS with optimized database access, monitoring, and automated alerting.",
    tags: ["Python", "XGBoost", "SHAP", "Flask", "AWS"],
    metrics: ["99.56% Accuracy", "30K+ Queries", "<50ms p99 Latency"],
    link: "https://github.com/MinionHub06/TriGuard",
  },
  {
    emoji: "🚗",
    name: "UniRide – Full-Stack Ride Sharing Platform",
    desc: "Built a real-time campus ride-sharing platform with scalable Firestore synchronization and secure API-level authentication. Optimized concurrent driver and passenger updates while enforcing role-based routing.",
    tags: ["ReactJS", "Node.js", "Firebase", "JavaScript"],
    metrics: ["<500ms Sync Latency", "200+ Test Sessions", "JWT + RBAC"],
    link: "https://uniride-c68cf.web.app/",
  },
];

export const certifications = [
  {
    icon: "☁️",
    name: "AWS Solutions Architect - Associate",
    provider: "AWS(SAA-C03)",
    link: "https://www.credly.com/badges/d84f3d19-d289-4b08-a725-c3213d7117e8/public_url",
  },
  {
    icon: "🤖",
    name: "Oracle – Generative AI",
    provider: "Oracle",
    link: "https://drive.google.com/file/d/198RPJA2m4Bl3zw3ohVKj3EQG8aAPvE83/view?usp=sharing",
  },
  {
    icon: "☕",
    name: "Oracle – Java SE 11 Developer",
    provider: "Oracle",
    link: "https://drive.google.com/file/d/1-1IzHqk0lnop07Y8N3msjCcnxHrolp67/view?usp=sharing",
  },
];

export const skills = [
  { icon: "☕", name: "Java", level: 80 },
  { icon: "🐍", name: "Python", level: 70 },
  { icon: "🗄️", name: "SQL & Databases", level: 70 },
  { icon: "⚛️", name: "React & JavaScript", level: 72 },
  { icon: "🟢", name: "Node.js & Express.js", level: 60 },
  { icon: "🤖", name: "AI/ML & PyTorch", level: 70 },
  { icon: "☁️", name: "AWS & Docker", level: 65 },
  { icon: "🔌", name: "RESTful APIs & Flask", level: 70 },
];

function formatExperienceContext(): string {
  return experience
    .map(
      (item) =>
        `${item.role} at ${item.company} (${item.period}, ${item.location}): ${item.bullets.join(" ")}`
    )
    .join("\n");
}

function formatProjectsContext(): string {
  return projects
    .map((p) => {
      const linkPart = p.link ? ` Link: ${p.link}.` : "";
      return `${p.name}: ${p.desc} Technologies: ${p.tags.join(", ")}. Metrics: ${p.metrics.join(", ")}.${linkPart}`;
    })
    .join("\n");
}

function formatCertificationsContext(): string {
  return certifications
    .map((c) => {
      const linkPart = c.link ? ` Credential link: ${c.link}.` : "";
      return `${c.name} (${c.provider}).${linkPart}`;
    })
    .join(" ");
}

export const sectionMeta: Record<
  SectionSlug,
  { heading: string; context: string }
> = {
  me: {
    heading: "👤 About Me",
    context: `Om Nayak is a Computer Science and Engineering student at VIT (CGPA 8.84/10, Aug 2023 – Aug 2027) with interests in software development, AI/ML, backend systems, and cloud technologies. He works on AI engineering, full-stack development, backend systems, and cloud-native tech with Python, Java, React, Node.js, AWS, Docker, and ML. Education: B.Tech Computer Science at VIT. Status: Open to opportunities. Languages: English, Hindi, Marathi. Interests: AI, Open Source, Design.`,
  },
  experience: {
    heading: "💼 Experience",
    context: formatExperienceContext(),
  },
  projects: {
    heading: "📁 Projects",
    context: formatProjectsContext(),
  },
  skills: {
    heading: "🎓 Skills",
    context: skills
      .map((s) => `${s.name}: ${s.level}% proficiency`)
      .join(", "),
  },
  contact: {
    heading: "📬 Contact",
    context:
      "Email: om.nayak0605@gmail.com. GitHub: https://github.com/MinionHub06. LinkedIn: https://www.linkedin.com/in/om-nayak-b3587228a. Phone: +91 7441112715. Open to projects, collaboration, or casual chat.",
  },
  certifications: {
    heading: "🏆 Certifications",
    context: formatCertificationsContext(),
  },
  resume: {
    heading: "📄 Resume",
    context: `Resume PDF: /ResumeNew.pdf (also downloadable). Covers education at VIT, experience at Xelron and Visteon, projects (GreenLens, TriGuard, UniRide), technical skills, certifications, and leadership roles.`,
  },
};

export function isSectionSlug(value: string): value is SectionSlug {
  return SECTION_SLUGS.includes(value as SectionSlug);
}

export function getPortfolioContext(): string {
  return Object.values(sectionMeta)
    .map(({ heading, context }) => `${heading}\n${context}`)
    .join("\n\n");
}
