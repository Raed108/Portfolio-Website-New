import resumeSwe from "@assets/Raed_s_Resume_SWE.pdf?url";
import resumeAi from "@assets/Raed_s_Resume_AI.pdf?url";

export const personalInfo = {
  name: "Raed Joumaa",
  tagline: "Software / AI Engineer building Agentic AI systems and distributed Software platforms",
  email: "raed22joumaa@gmail.com",
  github: "https://github.com/Raed108",
  linkedin: "https://www.linkedin.com/in/raed-joumaa-aa4b1b249",
  location: "New Cairo, Egypt",
};

export const resumes = [
  { label: "Software Engineering", filename: "Raed_Joumaa_Resume_SWE.pdf", href: resumeSwe },
  { label: "AI Engineering", filename: "Raed_Joumaa_Resume_AI.pdf", href: resumeAi },
];

export const skills = {
  languages: ["Java", "Python", "Go", "TypeScript", "JavaScript", "SQL", "C/C++"],
  frameworks: ["Spring Boot", "FastAPI", "React", "Node.js", "MERN", "ASP.NET", "n8n", "MCP"],
  aiMl: [
    "Agentic AI", "MCP", "LangChain", "LangGraph", "RAG", "GraphRAG",
    "Transformers", "PyTorch", "TensorFlow", "OpenCV", "MediaPipe",
    "Stable Diffusion", "CLIP", "Whisper",
  ],
  databases: ["PostgreSQL", "MongoDB", "Redis", "Neo4j", "Elasticsearch", "Cassandra"],
  cloudDevOps: ["Docker", "Kubernetes", "Railway", "RabbitMQ", "Kafka", "Terraform", "Ansible", "CI/CD", "Grafana", "Loki"],
  tools: ["Git", "GitHub", "IntelliJ", "VS Code", "Visual Studio", "Postman"],
};

export const techMarqueeItems = [
  "Java", "Python", "Go", "TypeScript", "Spring Boot", "FastAPI",
  "React", "Node.js", "Docker", "Kubernetes", "RabbitMQ", "LangChain",
  "PyTorch", "PostgreSQL", "MongoDB", "Redis", "Neo4j", "Elasticsearch",
  "n8n", "Git", "Linux", "Grafana",
];

export const experience = [
  {
    id: 1,
    title: "Machine Learning Intern",
    company: "GTC Internship Program",
    location: "Remote",
    period: "Sep–Oct 2025",
    bullets: [
      "Built and deployed an end-to-end ML solution in a team-based industry simulation",
      "Executed the full ML lifecycle: data preprocessing, EDA, predictive modeling, feature engineering, and hyperparameter tuning",
      "Delivered production-ready solution under deadline; received certification for technical proficiency",
    ],
  },
  {
    id: 2,
    title: "Software Developer",
    company: "The Study Vista",
    location: "Cairo, Egypt",
    period: "Sep 2024–Jul 2025",
    bullets: [
      "Developed and deployed a production-ready Next.js website with automated email workflows",
      "Optimized performance via state management improvements and UI refactoring",
      "Integrated email automation pipelines; delivered on time within a collaborative team",
    ],
  },
  {
    id: 3,
    title: "Backend Developer (Java)",
    company: "Code Alpha",
    location: "Remote",
    period: "Sep 2023–Jan 2024",
    bullets: [
      "Built a GUI-based student grade-tracking system in Java",
      "Developed a mini hotel reservation system with full booking and management features",
    ],
  },
  {
    id: 4,
    title: "Junior CS Teaching Assistant",
    company: "German University in Cairo",
    location: "Cairo, Egypt",
    period: "Sep 2022–May 2024",
    bullets: [
      "Assisted professors with tutorials, grading, and student support across multiple course sections",
      "Guided students through programming assignments and software engineering fundamentals",
    ],
  },
];

export const featuredProjects = [
  {
    id: 1,
    title: "Production-Ready Agentic Content Pipeline",
    date: "Jul 2026",
    tags: ["Python", "FastAPI", "MCP", "n8n", "Docker", "Railway", "LLMs"],
    github: "https://github.com/Raed108/Blog-Rewrite-Pipeline",
    bullets: [
      "End-to-end agentic AI pipeline for multilingual content rewriting and SEO generation at scale",
      "Production microservice architecture using MCP protocol, n8n workflow orchestration, and Docker",
      "Deployed to Railway cloud with automated CI/CD; fully production-ready",
    ],
    badge: "Latest",
  },
  {
    id: 2,
    title: "Arabic NLP & Intelligent RAG Assistant",
    date: "Mar–May 2026",
    tags: ["Python", "PyTorch", "LangChain", "FAISS", "Transformers"],
    github: "https://github.com/Raed108/NLP-Project",
    bullets: [
      "Arabic RAG chatbot using LangChain, FAISS vector store, and Transformer models for semantic retrieval",
      "Custom Transformer and RNN-based QA models with prompt engineering and semantic caching",
      "Handles Arabic NLP pipeline end-to-end with grounded, citation-backed responses",
    ],
    badge: null,
  },
  {
    id: 3,
    title: "Ride Hailing Microservices Platform",
    date: "Feb 2025–May 2026",
    tags: ["Java", "Spring Boot", "RabbitMQ", "Redis", "Kubernetes", "PostgreSQL"],
    github: "https://github.com/dodzii/18-Scale-Ya-Dawly-Uber",
    bullets: [
      "5 Spring Boot microservices with JWT auth, RabbitMQ event bus, and 6 polyglot databases (PostgreSQL, MongoDB, Redis, Elasticsearch, Neo4j, Cassandra)",
      "Choreography-based saga pattern via RabbitMQ with dead-letter queues, idempotent consumers, and 7 GoF design patterns",
      "Deployed on Kubernetes (StatefulSets, ConfigMaps, Secrets) with full Prometheus + Grafana + Loki observability stack",
    ],
    badge: "Flagship",
  },
  {
    id: 4,
    title: "Fantasy Premier League Intelligent Companion",
    date: "Oct–Dec 2025",
    tags: ["Python", "Neo4j", "GraphRAG", "LLMs", "ML"],
    github: "https://github.com/Raed108/ACL-FPL",
    bullets: [
      "ML models predicting Fantasy Premier League player points from historical and real-time data",
      "GraphRAG system: Neo4j knowledge graph + Cypher retrieval + LLM reasoning for grounded FPL advice",
    ],
    badge: null,
  },
  {
    id: 5,
    title: "Multimodal AI Assistant",
    date: "Feb–May 2025",
    tags: ["FastAPI", "React", "MongoDB", "Docker", "RAG", "Stable Diffusion"],
    github: "https://github.com/Raed108/Multimodal-AI-Assistant-Project",
    bullets: [
      "Agentic AI system applying logical constraint validation to multimodal outputs (text-to-image + CLIP validation)",
      "FastAPI microservices using Stable Diffusion for generation and CLIP for output verification; RAG for response accuracy",
      "This project is the foundation of Raed's bachelor thesis — graded A+ (100%)",
    ],
    badge: "Thesis",
  },
];

export const archiveProjects = [
  {
    id: 6,
    title: "Real-Time Fitness Tracker",
    date: "Jul–Aug 2025",
    tags: ["Python", "OpenCV", "MediaPipe", "Gemini AI"],
    github: "https://github.com/Raed108/Real-Time-Fitness-Tracker",
    description: "Real-time pose estimation for rep counting and form correction with Gemini-powered AI fitness chatbot",
  },
  {
    id: 7,
    title: "Virtual Trip Planner (Teer-enta)",
    date: "Sep–Nov 2024",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/Raed108/Teer-enta",
    description: "Personalized travel planning with third-party API integration for flights, hotels, and transport",
  },
  {
    id: 8,
    title: "MERN Bookstore",
    date: "Aug–Sep 2024",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/Raed108/Book-Store",
    description: "Full CRUD bookstore app with table and card UI layouts and optimized MongoDB collections",
  },
  {
    id: 9,
    title: "Donation Platform",
    date: "Feb–May 2024",
    tags: ["React", "Angular", "JavaScript"],
    github: "https://github.com/Raed108/Donation-App",
    description: "Non-monetary donation platform connecting donors and NGOs for clothes, medical supplies, and toys",
  },
  {
    id: 10,
    title: "Database Engine",
    date: "Mar–Apr 2024",
    tags: ["Java"],
    github: "https://github.com/Raed108/DB-Engine",
    description: "Custom DB engine with table creation, full CRUD, B+ tree indexing, and binary object serialization",
  },
  {
    id: 11,
    title: "University Advising System",
    date: "Oct–Dec 2023",
    tags: ["SQL", "ASP.NET"],
    github: "https://github.com/Raed108/Advising_System_ASP.NET",
    description: "Advising rules engine with automated course assignment, graduation planning, and prerequisite enforcement",
  },
  {
    id: 12,
    title: "The Last of Us: Legacy (Game)",
    date: "Feb–May 2023",
    tags: ["Java", "JavaFX"],
    github: "https://github.com/Raed108/The-Last-of-Us-Legacy-Game-",
    description: "Single-player survival game with turn-based combat and limited action points, built with a 3-person team",
  },
  {
    id: 13,
    title: "Harvard Architecture Processor Simulation",
    date: "2024",
    tags: ["C"],
    github: null,
    description: "Low-level simulation of Harvard Memory Architecture; computer architecture fundamentals in C",
  },
  {
    id: 14,
    title: "Plant Care Automation System",
    date: "2023",
    tags: ["VHDL", "FPGA", "Arduino"],
    github: null,
    description: "Automated plant watering and fertilization scheduling system running on FPGA hardware",
  },
];

export const achievements = [
  {
    id: 1,
    title: "1st Place — RSA × GUC Capture The Flag",
    year: "2026",
    description: "Solved real-world cybersecurity challenges to win 1st place in a competitive CTF competition",
    icon: "trophy",
    highlight: true,
  },
  {
    id: 2,
    title: "3rd Place — Henkel TechHackathon",
    year: "Oct 2025",
    description: "Led a 5-member team to 3rd place in the AI & Data Science track; built an AI-driven marketing solution with Henkel mentorship",
    icon: "trophy",
    highlight: true,
  },
  {
    id: 3,
    title: "Bachelor Thesis — A+ (100%)",
    year: "2026",
    description: "\"Integrating Constraints in Multimodal AI Assistant Outputs\" — awarded a perfect grade",
    icon: "star",
    highlight: true,
  },
  {
    id: 4,
    title: "IEEE Students Branch — ML Committee",
    year: "Feb–May 2023",
    description: "Member of the Machine Learning Committee at GUC's IEEE Students Branch",
    icon: "badge",
    highlight: false,
  },
  {
    id: 5,
    title: "Egyptian Food Bank — Volunteer",
    year: "Jun–Aug 2023",
    description: "Volunteered in food box packing and distribution operations",
    icon: "heart",
    highlight: false,
  },
  {
    id: 6,
    title: "El Warsha × Darb 1718 — Usher",
    year: "2023",
    description: "\"Something Else\" Exhibition at Salah Eldin Alayoubi Citadel, Cairo",
    icon: "badge",
    highlight: false,
  },
];

export const education = {
  degree: "BSc Computer Science and Engineering",
  institution: "German University in Cairo (GUC)",
  location: "New Cairo, Egypt",
  period: "Oct 2021 – Jun 2026",
  gpa: "1.6/5.0 (approximately 3.6/4.0 U.S. equivalent)",
  thesis: {
    title: "Integrating Constraints in Multimodal AI Assistant Outputs",
    grade: "A+ — 100%",
  },
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "German", level: "Basic" },
];

export const chatbotResponses: Record<string, string> = {
  default:
    "I can answer questions about Raed's background, education, experience, projects, skills, and achievements. Try asking about one of those topics, or use the quick buttons below.",
  about:
    "Raed Joumaa is a Computer Science and Engineering student at the German University in Cairo (graduating June 2026), specializing in SSoftware Engineering and applied AI. He builds distributed systems with Java/Spring Boot and Kubernetes, and agentic AI pipelines using Python, LangChain, RAG, and GraphRAG. He's known for shipping full production systems, not just tutorials — from a 5-microservice Kubernetes platform to a production agentic content pipeline.",
  education:
    "Raed is completing his BSc in Computer Science and Engineering at the German University in Cairo (GUC), with an expected graduation in June 2026. His GPA is 1.6/5.0 on the German scale (approximately 3.6/4.0 U.S. equivalent). His bachelor thesis — \"Integrating Constraints in Multimodal AI Assistant Outputs\" — was graded A+ (100%). The thesis focuses on applying logical constraint validation to multimodal AI systems combining text-to-image generation and CLIP-based output verification.",
  experience:
    "Raed has 4 professional roles:\n\n• Machine Learning Intern at GTC (Sep–Oct 2025, Remote): Built and deployed an end-to-end ML solution in a team-based industry simulation.\n\n• Software Developer at The Study Vista (Sep 2024–Jul 2025, Cairo): Developed a production Next.js website with automated email workflows.\n\n• Backend Developer (Java) at Code Alpha (Sep 2023–Jan 2024, Remote): Built a student grade-tracking system and a hotel reservation system.\n\n• Junior CS Teaching Assistant at GUC (Sep 2022–May 2024): Supported professors with tutorials, grading, and student mentorship.",
  projects:
    "Raed's flagship projects include:\n\n1. Production-Ready Agentic Content Pipeline (Jul 2026) — multilingual AI rewriting pipeline with MCP, n8n, Docker, Railway.\n2. Arabic NLP & Intelligent RAG Assistant (Mar–May 2026) — Arabic chatbot with FAISS, LangChain, and custom Transformer models.\n3. Ride Hailing Microservices Platform — 5 Spring Boot services, 6 polyglot databases, Kubernetes, RabbitMQ, Prometheus/Grafana.\n4. FPL Intelligent Companion — GraphRAG with Neo4j + LLMs for grounded Fantasy Premier League advice.\n5. Multimodal AI Assistant — the foundation of his A+ thesis, combining Stable Diffusion, CLIP validation, RAG, and constraint checking.\n\nPlus 9 more projects across the full stack, including a custom database engine, a real-time fitness tracker, and a travel planning platform.",
  skills:
    "Raed's technical stack:\n\n• Languages: Java, Python, Go, TypeScript, JavaScript, SQL, C/C++\n• Frameworks: Spring Boot, FastAPI, React, Node.js, MERN, ASP.NET, n8n, MCP\n• AI/ML: Agentic AI, LangChain, LangGraph, RAG, GraphRAG, Transformers, PyTorch, TensorFlow, OpenCV, MediaPipe, Stable Diffusion, CLIP, Whisper\n• Databases: PostgreSQL, MongoDB, Redis, Neo4j, Elasticsearch, Cassandra\n• Cloud & DevOps: Docker, Kubernetes, Railway, RabbitMQ, Kafka, Terraform, Ansible, CI/CD, Grafana, Loki\n• Tools: Git, GitHub, IntelliJ, VS Code, Postman",
  achievements:
    "Raed's key achievements:\n\n• 1st Place — RSA × GUC Capture The Flag (CTF) Competition (2026): Solved real-world cybersecurity challenges to win.\n• 3rd Place — Henkel TechHackathon, AI & Data Science Track (Oct 2025): Led a 5-member team that built an AI-driven marketing solution with Henkel mentorship.\n• Bachelor Thesis graded A+ (100%) — \"Integrating Constraints in Multimodal AI Assistant Outputs.\"\n• IEEE Students Branch member, ML Committee (Feb–May 2023).\n• Egyptian Food Bank volunteer and El Warsha × Darb 1718 exhibition usher (2023).",
  languages:
    "Raed is a native Arabic speaker, fluent in English (all professional and academic work done in English), and has basic proficiency in German — fitting for a student at the German University in Cairo.",
  contact:
    "You can reach Raed at:\n\n• Email: raed22joumaa@gmail.com\n• GitHub: github.com/Raed108\n• LinkedIn: linkedin.com/in/raed-joumaa-aa4b1b249\n\nHe is based in New Cairo, Egypt and open to Software/AI engineering roles, internships, and interesting collaborations.",
};

export function matchChatTopic(input: string): keyof typeof chatbotResponses {
  const lower = input.toLowerCase();
  if (/(educat|universit|guc|degree|gpa|thesis|graduat|study|school|academ|course)/.test(lower))
    return "education";
  if (/(experience|work|job|intern|company|employ|career|role|position|ta|assistant)/.test(lower))
    return "experience";
  if (/(project|github|repo|built|build|code|made|creat|develop|application|app|system|pipeline|platform)/.test(lower))
    return "projects";
  if (/(skill|tech|stack|language|framework|tool|python|java|spring|kubernetes|docker|react|database|ai|ml|langchain|pytorch)/.test(lower))
    return "skills";
  if (/(achiev|award|ctf|hackathon|competition|prize|place|won|win|winning|cert)/.test(lower))
    return "achievements";
  if (/(arabic|english|german|speak|fluent|native|language)/.test(lower))
    return "languages";
  if (/(contact|email|reach|hire|available|open|linkedin|get in touch)/.test(lower))
    return "contact";
  if (/(about|who|background|bio|yourself|raed|tell me)/.test(lower))
    return "about";
  return "default";
}
