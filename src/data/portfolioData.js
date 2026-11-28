import swiggyImg from "../assets/Swiggy.png";
import leetcodeImg from "../assets/Leetcode.png";
import nexusStoreImg from "../assets/NexusStore.jpg";
import profileImg from "../assets/sameer.jpeg";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export const SITE_META = {
  brand: "SKdev.",
  name: "Sameer Kumar",
  role: "Full Stack Developer & GenAI Engineer",
  location: "Mumbai, Maharashtra, India",
  email: "sameerkum.dev01@gmail.com",
  phone: "+91-7408704537",
  resumeUrl: "Sameer_resume(FullstackAi).pdf",
  availability: "Available for full-time & freelance opportunities",
  profileImage: profileImg,
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" }
];

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@Sameer-kumar-708",
    url: "https://github.com/Sameer-kumar-708",
  },
  {
    name: "LinkedIn",
    handle: "Sameer Kumar",
    url: "https://www.linkedin.com/in/sameer-kumar-394073315/",
  },
  {
    name: "X / Twitter",
    handle: "@Sameer_kumar123",
    url: "https://x.com/Sameer_kumar123?t=_H_4tHEkL-ar5xhMhtYzeg&s=09",
  },
];

export const MARQUEE_ITEMS = [
  "Next.js & React",
  "TypeScript",
  "RAG Pipelines",
  "Vector Search",
  "Gemini API",
  "Node.js & Express",
  "Docker & Judge0",
  "MongoDB & PostgreSQL",
  "Redis",
  "Tailwind CSS",
];

export const ABOUT_DATA = {
  headline:
    "Integrating Generative AI with high-performance full-stack engineering.",
  paragraphs: [
    "I'm a Full Stack Developer with 9 months of professional experience, specializing in integrating Generative AI into production web applications. I build RAG pipelines, vector-embedding semantic search, and LLM-powered features using the Gemini API alongside Next.js, React.js, Node.js, TypeScript, and MongoDB.",
    "Beyond AI workflows, I focus heavily on clean REST API design, Dockerized execution environments, and front-end performance optimization—consistently improving Core Web Vitals, reducing redundant network calls, and crafting reusable design systems.",
  ],
  highlights: [
    { label: "Focus", value: "Full-Stack & GenAI" },
    { label: "Experience", value: "9 Months Pro" },
    { label: "Education", value: "MCA (2026–Present)" },
    { label: "Location", value: "Mumbai, India" },
  ],
};

export const EXPERIENCES = [
  {
    role: "Full Stack Developer Intern",
    company: "Employee Forums, Navi Mumbai",
    period: "Feb 2026 — Present",
    type: "Internship",
    summary:
      "Building front-end architecture, reusable design systems, and Node.js API integrations for HireAssure and Hire9—recruitment platforms automating candidate screening, scheduling, and onboarding.",
    contributions: [
      "Built front-end architecture and API integration for HireAssure and Hire9 recruitment platforms.",
      "Developed multi-step forms and state management in Next.js for candidate tracking and automated offer-letter generation.",
      "Designed secure REST API payloads with Node.js backends, added error boundaries, and reduced redundant network calls.",
      "Improved page load time by 28% and Core Web Vitals using memoization and dynamic code-splitting in React.",
      "Created a reusable Tailwind CSS design system, cutting UI development effort by 30% across 4+ modules.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "Node.js",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Chhatrapati Shivaji Maharaj University, Navi Mumbai",
    period: "2026 — Present",
    summary:
      "Advancing expertise in distributed systems, software engineering, and applied machine intelligence.",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Tilak Maharashtra Vidyapeeth, Navi Mumbai",
    period: "Graduated June 2026",
    summary:
      "Focused on web technologies, software application architecture, databases, and core computer science fundamentals.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Generative AI and Agentic AI with Python",
    issuer: "Udemy",
    topics: "LLMs, RAG, Vector Databases, AI Agents, Prompt Engineering",
  },
  {
    title: "Full Stack Development (MERN Stack)",
    issuer: "Certification",
    topics:
      "React.js, Next.js, Node.js, Express.js, MongoDB, JWT Authentication",
  },
];

export const PROJECTS = [
  {
    id: "nexus-store",
    index: "01",
    category: "Semantic Search & RAG",
    title: "Nexus Store",
    tagline: "Semantic Search and RAG E-Commerce Platform",
    description:
      "Full-stack e-commerce platform with 100+ products, structured schemas, cart management, and category filtering. Engineered a vector-embedding semantic search pipeline (40% relevance improvement over keyword matching) and an end-to-end Gemini API RAG pipeline retrieving top-k nearest neighbors via cosine similarity for sub-second hybrid search and context-aware product comparisons.",
    image: nexusStoreImg,
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Vector DB",
      "Gemini API",
    ],
    liveLink: "https://nexux-store.vercel.app/",
    codeLink: "https://github.com/Sameer-kumar-708/NEXUX-STORE.git",
    featured: true,
  },
  {
    id: "codeforge",
    index: "02",
    category: "Remote Code Execution",
    title: "CodeForge",
    tagline: "Remote Code Execution & LLM Debugging Platform",
    description:
      "Coding platform with 50+ algorithmic problems across 3+ languages and automated test-case evaluation. Self-hosted Judge0 in Docker with CPU and memory limits achieving response times under 150ms, paired with an LLM debugging assistant streaming structured hints and complexity analysis without revealing full solutions.",
    image: leetcodeImg,
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Docker",
      "Judge0",
      "Redis",
      "MongoDB",
    ],
    liveLink: null,
    codeLink: "https://github.com/Sameer-kumar-708/LeetCode.git",
    featured: true,
  },
  {
    id: "swiggy-clone",
    index: "03",
    category: "Frontend Architecture",
    title: "Swiggy Clone",
    tagline: "Food Delivery Interface & State-Managed Cart",
    description:
      "Responsive food delivery web application featuring dynamic restaurant listings, real-time cart state management with Redux, order tracking flows, and Firebase integration.",
    image: swiggyImg,
    technologies: ["React", "Redux", "Tailwind CSS", "Firebase"],
    liveLink: "https://swiggy-clone-orcin.vercel.app/",
    codeLink: "https://github.com/Sameer-kumar-708/Swiggy-Clone.git",
    featured: false,
  },
];

export const SKILL_CATEGORIES = [
  {
    index: "01",
    title: "AI & Generative AI",
    description: "Building RAG pipelines, semantic search, and LLM features.",
    skills: [
      "RAG Pipelines",
      "Vector Embeddings",
      "Semantic Search",
      "Vector Databases",
      "LangChain",
      "Gemini API",
      "Prompt Engineering",
    ],
  },
  {
    index: "02",
    title: "Frontend Development",
    description: "Crafting fast, accessible, motion-refined interfaces.",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "shadcn/ui",
      "HTML5 & CSS3",
      "Framer Motion",
    ],
  },
  {
    index: "03",
    title: "Backend Development",
    description: "Designing secure APIs, real-time systems, and core logic.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "JWT Authentication",
      "Python",
      "C++",
    ],
  },
  {
    index: "04",
    title: "Databases",
    description: "Modeling relational, document, and vector data at scale.",
    skills: ["MongoDB", "PostgreSQL", "Redis", "SQL"],
  },
  {
    index: "05",
    title: "DevOps & Cloud",
    description: "Containerized environments and production deployments.",
    skills: ["Docker", "Linux", "Vercel", "Judge0"],
  },
  {
    index: "06",
    title: "Development Tools",
    description: "Version control, API testing, and engineering workflow.",
    skills: ["Git", "GitHub", "Postman", "Vite", "ESLint"],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Understand the Problem",
    description:
      "Deconstruct user needs, business goals, and technical constraints before writing a single line of code.",
  },
  {
    number: "02",
    title: "Design the Solution",
    description:
      "Map out data models, vector/API contracts, component hierarchy, and clean interface flows for clarity and scale.",
  },
  {
    number: "03",
    title: "Build the Product",
    description:
      "Write modular TypeScript, React/Next.js, and Node.js code with attention to state management and edge cases.",
  },
  {
    number: "04",
    title: "Test & Optimize",
    description:
      "Profile Core Web Vitals, query latency, memoization, and code-splitting across devices and viewports.",
  },
  {
    number: "05",
    title: "Deploy & Improve",
    description:
      "Ship containerized and edge-ready builds, monitor real-world behavior, and iterate continuously.",
  },
];
