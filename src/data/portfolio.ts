/**
 * Portfolio content extracted from Afaq Ahmad Khan's CV (PDF).
 * Update demo/repo URLs when public links are available.
 */

export const siteConfig = {
  name: "Afaq Ahmad Khan",
  title: "AI / ML Engineer & Software Developer",
  tagline:
    "Building neuro-adaptive systems, production ML APIs, and immersive web experiences.",
  location: "Mardan, Pakistan",
  email: "iamafaqahmadkhan@gmail.com",
  phone: "+92 327 572 4815",
  cvPath: "/Afaq_Ahmad_Khan_CV.pdf",
  social: {
    linkedin: "https://www.linkedin.com/in/afaqahmadkhan44",
    github: "https://github.com/iamafaqkhan",
  },
  /** Optional public demo for Edu-Kernel (e.g. Hugging Face Space). */
  demoUrls: {
    eduKernel: process.env.NEXT_PUBLIC_EDU_KERNEL_DEMO_URL ?? "",
  },
} as const;

export const heroTypingPhrases = [
  "Neuro-adaptive learning interfaces",
  "Production-ready FastAPI + ML",
  "Gemini-powered curriculum intelligence",
  "Next.js + Three.js immersive UX",
] as const;

export const summary =
  "Enthusiastic and dedicated Computer Science student specializing in Artificial Intelligence, with hands-on experience in Machine Learning and Web Development. Strong foundation in Python, Scikit-learn, and FastAPI with a passion for solving real-world problems through data-driven solutions. Eager to apply technical knowledge and grow within a dynamic, innovative team environment.";

export const education = {
  school: "University of Engineering and Technology, Mardan",
  location: "Mardan, Pakistan",
  degree: "Bachelor of Science in Computer Science – Artificial Intelligence",
  status: "Current",
  highlights: [
    "Relevant coursework: Data Structures & Algorithms, Artificial Intelligence, Machine Learning, Software Engineering, Programming Fundamentals",
    "Actively engaged in hands-on projects, competitions, and research in AI and ML",
  ],
} as const;

export type SkillItem = { name: string; level: number };

export type SkillCategory = {
  id: string;
  title: string;
  subtitle?: string;
  items: SkillItem[];
};

/** Levels reflect CV-backed strengths; Flutter/Android marked as growth areas. */
export const skillCategories: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI / ML",
    items: [
      { name: "Scikit-learn", level: 88 },
      { name: "Google Gemini AI", level: 82 },
      { name: "Feature engineering", level: 84 },
      { name: "Hyperparameter tuning", level: 80 },
      { name: "Model evaluation & optimization", level: 83 },
    ],
  },
  {
    id: "web",
    title: "Web Development",
    items: [
      { name: "Next.js", level: 82 },
      { name: "React", level: 80 },
      { name: "Three.js", level: 74 },
      { name: "FastAPI & REST APIs", level: 86 },
      { name: "HTML / CSS / JavaScript", level: 78 },
      { name: "Bootstrap", level: 68 },
    ],
  },
  {
    id: "flutter",
    title: "Flutter",
    subtitle: "Cross-platform UI — actively growing",
    items: [
      { name: "Widget composition & layout", level: 42 },
      { name: "State management foundations", level: 38 },
      { name: "API-driven client patterns", level: 52 },
    ],
  },
  {
    id: "android",
    title: "Android Development",
    subtitle: "Foundations alongside ML-backed services",
    items: [
      { name: "Kotlin fundamentals", level: 40 },
      { name: "Material-aware UI basics", level: 36 },
      { name: "Consuming REST / JSON APIs", level: 55 },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    items: [
      { name: "Python", level: 90 },
      { name: "C++", level: 72 },
      { name: "JavaScript", level: 78 },
    ],
  },
  {
    id: "tools",
    title: "Tools & Frameworks",
    items: [
      { name: "Git & GitHub", level: 86 },
      { name: "Docker", level: 76 },
      { name: "Hugging Face", level: 74 },
      { name: "Pandas / NumPy / Matplotlib", level: 84 },
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  year: string;
  stack: string[];
  summary: string;
  bullets: string[];
  demoUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "edu-kernel",
    name: "Edu-Kernel",
    year: "2026",
    stack: ["Next.js", "Google Gemini AI", "Three.js", "Docker", "Python"],
    summary:
      "Neuro-adaptive learning system with a 5-layer architecture for neurodivergent learners.",
    bullets: [
      "Transforms dense curricula into structured logic maps and kinetic 3D visualizations for Autism and ADHD cognitive profiles.",
      "Immersive Three.js + React interfaces with real-time state sync during AI streaming.",
      "Dockerized deployment on Hugging Face Spaces with Google Cloud TTS for dyslexia-friendly audio sync.",
    ],
    demoUrl: siteConfig.demoUrls.eduKernel || undefined,
    repoUrl: siteConfig.social.github,
  },
  {
    slug: "phone-addiction",
    name: "Phone Addiction Prediction",
    year: "2026",
    stack: ["Machine Learning", "FastAPI", "Scikit-learn", "Python"],
    summary:
      "End-to-end ML pipeline and production API for predicting phone addiction risk from behavioral data.",
    bullets: [
      "Exploratory analysis, cleaning, and feature engineering on real-world usage patterns.",
      "Binary classification with tuned Scikit-learn models for strong predictive performance.",
      "FastAPI service with Swagger UI for rapid testing and future web/mobile integration.",
    ],
    repoUrl: siteConfig.social.github,
  },
  {
    slug: "titanic",
    name: "Titanic Survival Prediction",
    year: "2025",
    stack: ["Machine Learning", "Pandas", "NumPy", "Scikit-learn", "Python"],
    summary:
      "Classic ML case study showcasing EDA, model comparison, and systematic optimization.",
    bullets: [
      "Preprocessing, feature engineering, and EDA on the Titanic dataset.",
      "Compared Logistic Regression and Decision Trees with rigorous evaluation.",
      "Improved accuracy via feature selection and hyperparameter tuning.",
    ],
    repoUrl: siteConfig.social.github,
  },
];

export type TimelineItem = {
  id: string;
  kind: "education" | "project" | "milestone";
  title: string;
  org?: string;
  period: string;
  description: string;
  tags?: string[];
};

export const timeline: TimelineItem[] = [
  {
    id: "edu-kernel",
    kind: "project",
    title: "Edu-Kernel — Neuro-adaptive learning system",
    org: "Lead engineer & architect",
    period: "2026",
    description:
      "Gemini-powered curriculum intelligence, Three.js visualization layer, and Dockerized Hugging Face deployment.",
    tags: ["Next.js", "Gemini", "Three.js", "Docker"],
  },
  {
    id: "phone-addiction",
    kind: "project",
    title: "Phone Addiction Prediction API",
    org: "ML + backend delivery",
    period: "2026",
    description:
      "Full-stack ML workflow from dataset analysis to a documented FastAPI inference surface.",
    tags: ["FastAPI", "Scikit-learn", "REST"],
  },
  {
    id: "titanic",
    kind: "project",
    title: "Titanic Survival Prediction",
    org: "ML optimization sprint",
    period: "2025",
    description:
      "End-to-end practice in EDA, model comparison, and performance tuning with core Python DS tooling.",
    tags: ["Pandas", "NumPy", "Scikit-learn"],
  },
  {
    id: "uet",
    kind: "education",
    title: education.degree,
    org: education.school,
    period: "In progress",
    description: education.highlights.join(" "),
    tags: ["AI", "ML", "Software Engineering"],
  },
];

/** CV did not list formal certifications; highlights are derived from shipped work. */
export const achievements = [
  {
    title: "Deployed AI learning stack",
    body: "Containerized Edu-Kernel on Hugging Face Spaces with multi-sensory TTS pathways for accessibility-first reading modes.",
  },
  {
    title: "Production ML API",
    body: "Shipped a documented FastAPI + Scikit-learn service with interactive Swagger coverage for downstream clients.",
  },
  {
    title: "Immersive 3D UX",
    body: "Built synchronized Three.js experiences resilient to streaming AI payloads through advanced React memoization.",
  },
  {
    title: "Research-grade coursework",
    body: "Deep focus on AI/ML, algorithms, and software engineering within the UET Mardan AI track.",
  },
];

export const technologies = Array.from(
  new Set([
    "Python",
    "C++",
    "JavaScript",
    "React",
    "Next.js",
    "Three.js",
    "FastAPI",
    "Scikit-learn",
    "Google Gemini AI",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Docker",
    "Hugging Face",
    "Bootstrap",
    "HTML",
    "CSS",
    "Git",
    "GitHub",
  ])
).sort();
