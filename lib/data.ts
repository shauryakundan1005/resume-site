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
  liveUrl?: string;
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
    id: "space-line",
    number: "01",
    title: "SPACE LINE",
    subtitle: "Authenticated Real-Time Messaging Architecture",
    category: "Real-Time Systems / MERN",
    year: "OCT 2025",
    description:
      "A real-time room-based messaging platform built on MERN and Socket.IO with JWT handshake verification, live online presence, read receipts, and indexed MongoDB conversation history.",
    architectureNote:
      "Socket.IO JWT handshake middleware, optimistic delivery, and indexed MongoDB threads deployed on Render.",
    stack: ["React.js", "Node.js", "Express.js", "Socket.IO", "MongoDB", "JWT"],
    liveUrl: "https://space-line-4.onrender.com/login",
    githubUrl: "https://github.com/shauryakundan1005/Space-Line",
    visualTheme: "chat",
  },
  {
    id: "sapp",
    number: "02",
    title: "SAPP",
    subtitle: "Watch. Create. Share.",
    category: "Full-Stack Video Platform / MERN",
    year: "AUG 2025",
    description:
      "A full-stack video streaming platform supporting subscriptions, playlists, watch history, comments, and validated media uploads via Multer and Cloudinary. Engineered with MongoDB aggregation pipelines, cursor-based pagination, and JWT token rotation.",
    architectureNote:
      "RESTful media services, Multer + Cloudinary storage workflows, channel analytics pipelines, and JWT refresh security.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Multer", "Cloudinary"],
    liveUrl: "https://sapp-frontend-seven.vercel.app/",
    githubUrl: "https://github.com/shauryakundan1005/SApp-Backend",
    visualTheme: "videosurf",
  },
  {
    id: "devonboard",
    number: "03",
    title: "DEVONBOARD",
    subtitle: "Digital Product & Engineering Studio",
    category: "Agency Platform / Brand System",
    year: "2025",
    description:
      "A web development agency delivering e-commerce sites, custom designs, and high-converting landing pages. Built to help startups, real estate, and D2C brands launch responsive, scalable digital experiences using modern web architecture.",
    architectureNote:
      "Modular service architecture, interactive case pipelines, and performance-first static + edge delivery.",
    stack: ["React", "Next.js", "GSAP", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://devonboard.vercel.app",
    githubUrl: "https://github.com/shauryakundan1005/Devonboard",
    visualTheme: "dob",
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
