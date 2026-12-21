export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  architectureNote: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  visualTheme: "taksh" | "dob" | "chat" | "videosurf";
}

export interface ExpertiseCategory {
  index: string;
  title: string;
  subtitle: string;
  skills: string[];
  statement: string;
}

export interface ExperienceItem {
  index: string;
  role: string;
  organization: string;
  division?: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  index: string;
  institution: string;
  degree: string;
  period: string;
  cgpa: string;
  graduation: string;
  coursework: string[];
}

export const SITE_META = {
  name: "SHAURYA KUNDAN",
  mark: "SHAURYA KUNDAN.",
  role: "DEVELOPER & PROBLEM SOLVER",
  tagline: "TURNING COMPLEXITY INTO CODE.",
  location: "INDIA — 2026",
  email: "omshaurya941@gmail.com",
  github: "https://github.com/shauryakundan1005",
  linkedin: "https://www.linkedin.com/in/shauryakundan105",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "taksh",
    number: "01",
    title: "TAKSH",
    subtitle: "Fine Jewellery E-Commerce House",
    category: "Luxury Commerce / Full Stack",
    year: "2026",
    description:
      "A bespoke digital flagship for an heirloom jewellery house—engineered with editorial pacing, tactile product storytelling, and seamless checkout architecture.",
    architectureNote:
      "SSR storefront, dynamic collection curation, cart state persistence, and precision media delivery.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    liveUrl: "https://taksh-jewels.example.com",
    githubUrl: "https://github.com/shauryaverma/taksh",
    visualTheme: "taksh",
  },
  {
    id: "developers-on-board",
    number: "02",
    title: "DEVELOPERS ON BOARD",
    subtitle: "Digital Product & Engineering Studio",
    category: "Agency Platform / Brand System",
    year: "2025",
    description:
      "A digital development agency working with businesses and startups—crafted as a high-contrast studio showcase pairing sharp engineering identity with conversion clarity.",
    architectureNote:
      "Modular service architecture, interactive case pipelines, and performance-first static + edge delivery.",
    stack: ["React", "Next.js", "GSAP", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://developersonboard.example.com",
    githubUrl: "https://github.com/shauryaverma/developers-on-board",
    visualTheme: "dob",
  },
  {
    id: "realtime-chat",
    number: "03",
    title: "REAL-TIME CHAT APPLICATION",
    subtitle: "Low-Latency Messaging Architecture",
    category: "Real-Time Systems / MERN",
    year: "2025",
    description:
      "A real-time communication platform built using MERN and Socket.io—featuring instant presence awareness, room orchestration, and resilient bi-directional event streams.",
    architectureNote:
      "WebSocket event bus, JWT session hardening, optimistic message delivery, and indexed conversation history.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Socket.io"],
    liveUrl: "https://pulse-chat.example.com",
    githubUrl: "https://github.com/shauryaverma/realtime-chat",
    visualTheme: "chat",
  },
  {
    id: "video-surfing",
    number: "04",
    title: "VIDEO SURFING PLATFORM",
    subtitle: "Full-Stack Streaming & Media Engine",
    category: "Media Architecture / Full Stack",
    year: "2025",
    description:
      "A full-stack video platform with backend architecture and media functionality—supporting adaptive streaming pipelines, creator feeds, and high-throughput playback.",
    architectureNote:
      "RESTful media ingestion API, range-request streaming pipelines, aggregation queries, and responsive theatre UI.",
    stack: ["Node.js", "Express.js", "MongoDB", "React", "JavaScript"],
    liveUrl: "https://videosurf.example.com",
    githubUrl: "https://github.com/shauryaverma/video-surfing-platform",
    visualTheme: "videosurf",
  },
];

export const RESUME_URL = "/resume/Latest%20Resume.pdf";

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: "01",
    role: "Software Developer Intern",
    organization: "DRDO — CFEES Lab",
    division: "SDC Team",
    location: "Delhi, India",
    period: "Jul. 2026 — Aug. 2026",
    summary:
      "Engineered a secure full-stack knowledge management platform for defence training programs, unifying structured authoring, approval governance, and protected media streaming.",
    highlights: [
      "Built modular Node.js & Express.js RESTful APIs for course, document, and multimedia management on the MERN stack.",
      "Implemented JWT authentication, Role-Based Access Control (RBAC), and multi-stage content approval workflows.",
      "Optimized MongoDB query throughput with strategic indexing and aggregation pipelines.",
      "Delivered secure video streaming and rich-text authoring within an Agile Git engineering workflow.",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "RBAC"],
  },
];

export const EDUCATION: EducationItem = {
  index: "02",
  institution: "SRM Institute of Science and Technology",
  degree: "B.Tech in Computer Science and Engineering",
  period: "Aug. 2024 — Present",
  cgpa: "9.00 / 10",
  graduation: "Expected 2028",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const EXPERTISE: ExpertiseCategory[] = [
  {
    index: "01",
    title: "LANGUAGES",
    subtitle: "Syntax & Systems",
    skills: [
      "Java",
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "SQL",
      "C / C++",
      "HTML5 & CSS3",
    ],
    statement:
      "Algorithmic rigor across object-oriented services, asynchronous runtimes, relational queries, and systems programming.",
  },
  {
    index: "02",
    title: "FRONTEND & REAL-TIME",
    subtitle: "Interfaces & Streams",
    skills: ["React.js", "Next.js", "Redux", "Tailwind CSS", "Socket.IO"],
    statement:
      "Responsive component architectures, predictable state orchestration, and low-latency bi-directional client experiences.",
  },
  {
    index: "03",
    title: "BACKEND & DATABASES",
    subtitle: "APIs & Persistence",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "MongoDB",
      "MySQL",
      "Mongoose",
      "JWT & RBAC",
    ],
    statement:
      "Modular MVC architectures, aggregation pipelines, role-based access control, and indexed data models engineered for scale.",
  },
  {
    index: "04",
    title: "DEVOPS & TOOLING",
    subtitle: "Containers & Delivery",
    skills: [
      "Docker",
      "Git & GitHub",
      "CI / CD",
      "Postman",
      "Vercel & Render",
      "Cloudinary",
      "Figma",
    ],
    statement:
      "Containerized environments, automated deployment workflows, API testing, and cloud media storage pipelines.",
  },
  {
    index: "05",
    title: "CORE CS & AI",
    subtitle: "Foundations & Intelligence",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "AI / ML",
    ],
    statement:
      "First-principles computer science foundations combined with applied machine learning and intelligent system design.",
  },
];
