// ─────────────────────────────────────────────────────────────────────────────
//  PORTFOLIO DATA  — edit this file to update all content across the site
// ─────────────────────────────────────────────────────────────────────────────

export const personal = {
  name: "Nilesh Suryavanshi",
  initials: "NS",
  role: "Full Stack Developer",
  tagline: "MERN · PERN · Cloud · DevOps",
  bio: [
    "I'm working as a Senior Software Developer on enterprise MERN stack applications, driving full-stack feature development, cloud infrastructure automation, and DevSecOps pipeline optimization for large-scale production systems.",
    "I'm a Full Stack Developer with 3 years of hands-on experience building production-grade applications for startups and product companies. I specialize in the MERN/PERN stack — delivering scalable, maintainable code that solves real-world problems.",
    "From designing system architectures to shipping pixel-perfect UIs, I own the entire product cycle. I thrive in fast-paced environments where ownership, speed, and quality go hand in hand.",
    "Currently open to full-time roles at product-based companies where I can contribute to high-scale systems and grow alongside a driven engineering team.",
  ],
  location: "Pune, Maharashtra, India",
  email: "nileshsury4940@email.com",
  resumeUrl:
    "https://drive.google.com/file/d/1hF9_wY-OzABHLi4WGuY1Io_3ex_nQacM/view?usp=sharing",
  socials: {
    github: "https://github.com/nil22esh",
    linkedin: "https://www.linkedin.com/in/nilesh-suryavanshi-623aa4238/",
    twitter: "https://twitter.com/",
    email: "mailto:nileshsury4940@email.com",
  },
  stats: [
    { value: "3", label: "Years Exp." },
    { value: "15+", label: "Projects" },
    { value: "5+", label: "Certs" },
    { value: "5★", label: "Reviews" },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
export const skills = [
  {
    category: "Frontend",
    emoji: "⚛️",
    items: [
      { name: "React.js", level: 92 },
      { name: "JavaScript", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Redux / Zustand", level: 80 },
      { name: "Framer Motion", level: 75 },
    ],
  },
  {
    category: "Backend",
    emoji: "🖥️",
    items: [
      { name: "Node.js / Express", level: 90 },
      { name: "RESTful APIs", level: 92 },
      { name: "GraphQL", level: 72 },
      { name: "JWT / OAuth2", level: 85 },
      { name: "Microservices", level: 78 },
    ],
  },
  {
    category: "Database",
    emoji: "🗄️",
    items: [
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 85 },
      { name: "Redis", level: 75 },
      { name: "Prisma / Sequelize", level: 82 },
    ],
  },
  {
    category: "Cloud & DevOps",
    emoji: "☁️",
    items: [
      { name: "AWS (EC2, S3, RDS)", level: 80 },
      { name: "Docker / Kubernetes", level: 75 },
      { name: "CI/CD GitHub Actions", level: 82 },
      { name: "Nginx / PM2", level: 78 },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export const expertise = [
  {
    emoji: "⚛️",
    title: "Frontend",
    items: ["React", "HTML", "CSS", "JavaScript", "Tailwind", "Framer", "Vite"],
  },
  {
    emoji: "🖥️",
    title: "Backend",
    items: ["Node.js", "Express.js", "GraphQL", "REST API", "WebSockets"],
  },
  {
    emoji: "🗄️",
    title: "Database",
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Mongoose", "AWS RDS"],
  },
  {
    emoji: "☁️",
    title: "Cloud",
    items: ["AWS EC2", "Heroku", "S3", "Lambda", "RDS", "GCP", "Vercel"],
  },
  {
    emoji: "🐳",
    title: "DevOps",
    items: ["Docker", "Kubernetes", "GitHub Actions", "Nginx", "PM2"],
  },
  {
    emoji: "🛠️",
    title: "Tools",
    items: ["Git", "Jira", "Postman", "Figma", "VS Code", "GitHub"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export const experience = [
  {
    role: "Senior Software Developer",
    company: "Tata Consultancy Services",
    period: "Nov 2024 – Present",
    type: "Full-time",
    description: [
      "Architected and deployed an automated database credential rotation system using AWS Lambda and Secrets Manager, reducing manual maintenance overhead by 30–40% and eliminating hardcoded credential security vulnerabilities.",
      "Led React v16 → v19 and Node.js v16 → v20 migrations across multiple production applications, eliminating deprecated dependencies and ensuring long-term maintainability with zero production regressions.",
      "Optimized backend API performance through database query indexing, caching strategies, and response compression — achieving a 40% reduction in average response time.",
    ],
    tags: ["React.js", "Node.js", "PostgreSQL", "Redis", "AWS", "Docker"],
  },
  {
    role: "Full Stack Developer",
    company: "Tata Consultancy Services",
    period: "Nov 2023 – Nov 2024",
    type: "Full-time",
    description: [
      "Designed and delivered full-stack MERN features aligned with business requirements, collaborating in Agile sprints with code reviews and technical design discussions.",
      "Built and shipped 8+ client projects ranging from e-commerce platforms to real-time dashboards. Implemented JWT auth, RBAC, and integrated Razorpay/Stripe payment gateways. Improved test coverage from 30% to 80%.",
      "Reduced production bugs by 25% through automated testing frameworks, ESLint/Prettier configurations, and containerized CI/CD workflows with Docker.",
    ],
    tags: ["MongoDB", "Express.js", "React", "TypeScript", "Stripe", "Jest"],
  },
  {
    role: "Graduate Trainee",
    company: "Tata Consultancy Services",
    period: "Jul 2023 – Nov 2023",
    type: "Training",
    description: [
      "Completed intensive onboarding covering software engineering fundamentals — data structures, algorithms, system design, and modern development practices — before transitioning to a full production development role.",
      "Developed reusable component library in React + Tailwind CSS. Converted Figma designs to pixel-perfect responsive UIs. Collaborated with the backend team to integrate REST APIs and manage global state with Redux Toolkit.",
    ],
    tags: ["React", "Tailwind CSS", "Redux Toolkit", "Figma", "REST APIs"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: "E-learning Platform",
    category: "Education",
    emoji: "🎓",
    gradient: "from-[#1a1a3a] to-[#2a1a4a]",
    description:
      "Full-stack e-learning platform with course management, video streaming, quizzes, and progress tracking. Integrated Stripe for payments and AWS S3 for media storage.",
    tags: ["React", "Tailwind CSS", "firebase", "Vercel"],
    status: "live",
    liveUrl: "https://react-learning-app-raic.vercel.app/",
    githubUrl: "https://github.com/nil22esh/react-learning-app",
    featured: true,
  },
  {
    title: "Medi-Care Hospital Management System",
    category: "Healthcare",
    emoji: "🏥",
    gradient: "from-[#0a2a2a] to-[#1a3a3a]",
    description:
      "Comprehensive hospital management system with patient records, appointment scheduling, billing, and inventory management. Integrated Twilio for appointment reminders and AWS S3 for document storage.",
    tags: ["MERN", "Cloudinary", "Razorpay", "Multer"],
    status: "live",
    liveUrl: "https://medi-care-hospital-management-syste-blue.vercel.app/",
    githubUrl:
      "https://github.com/nil22esh/MediCare-Hospital-Management-System",
    featured: true,
  },
  {
    title: "Online Voting System",
    category: "Data Analytics",
    emoji: "📈",
    gradient: "from-[#2a1a0a] to-[#3a2a0a]",
    description:
      "Secure online voting with role-based access, real-time result visualization, and admin dashboards for election management. Implemented audit logging and data encryption for integrity.",
    tags: ["PERN", "Cloudinary", "Socket.io", "Redis"],
    status: "live",
    liveUrl: "https://online-voting-system-wwf2.vercel.app/login",
    githubUrl: "https://github.com/nil22esh/Online-voting-system",
    featured: true,
  },
  {
    title: "Food Delivery App",
    category: "Food & Beverage",
    emoji: "😋",
    gradient: "from-[#0a2a1a] to-[#1a3a2a]",
    description:
      "Full-stack food delivery app with restaurant listings, menu management, order tracking, and user reviews. Integrated Google Maps for location services and Stripe for payments.",
    tags: ["Socket.io", "React", "MongoDB", "JWT"],
    status: "WIP",
    githubUrl: "https://github.com/nilesh-sharma-dev/food-delivery-app",
    featured: true,
  },
  {
    title: "Team Task Tracker",
    category: "Productivity",
    emoji: "💥",
    gradient: "from-[#1a0a2a] to-[#2a1a3a]",
    description:
      "Kanban-style task management with drag-and-drop, team collaboration, deadline tracking, and Slack/email notifications.",
    tags: ["PERN", "Multer", "Caching", "RBAC"],
    status: "live",
    githubUrl: "https://github.com/nil22esh/Team-Task-Tracker",
    featured: true,
  },
  {
    title: "NetflixGPT – AI-Powered Movie Recommender",
    category: "Entertainment",
    emoji: "🎥",
    gradient: "from-[#0a1a2a] to-[#0a2a3a]",
    description:
      "AI-driven movie recommendation system using OpenAI's GPT-3.5 Turbo. Users get personalized movie suggestions based on their preferences and viewing history.",
    tags: ["React DnD", "Node.js", "MongoDB", "Nodemailer"],
    status: "WIP",
    liveUrl: "",
    githubUrl: "https://github.com/nil22esh/NetflixGPT",
    featured: true,
  },
  {
    title: "Youtube Clone",
    category: "Entertainment",
    emoji: "🎭",
    gradient: "from-[#0a1a2a] to-[#0a2a3a]",
    description:
      "A full-stack YouTube clone with video upload, streaming, user authentication, and real-time comments. Integrated AWS S3 for media storage and Socket.io for live chat.",
    tags: ["React DnD", "Node.js", "MongoDB", "Nodemailer"],
    status: "WIP",
    liveUrl: "",
    githubUrl: "https://github.com/nil22esh/Youtube-Clone",
    featured: true,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export const certifications = [
  {
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    year: "2024",
    id: "AWS-DVA-2024",
    icon: "☁️",
    color: "amber",
    url: "https://aws.amazon.com/certification/",
  },
  {
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft Azure",
    year: "2026",
    id: "AZ-900",
    icon: "☁️",
    color: "violet",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/NileshSuryavanshi-6281/BB48EB37FA200966?sharingId=EC4B77D5171755BC",
  },
  {
    title: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    year: "2023",
    id: "M100, M220",
    icon: "🍃",
    color: "green",
    url: "https://university.mongodb.com",
  },
  {
    title: "Docker Certified Associate",
    issuer: "Docker Inc.",
    year: "2024",
    id: "Container Orchestration",
    icon: "🐳",
    color: "cyan",
    url: "https://docker.com",
  },
  {
    title: "Node.js Application Security",
    issuer: "OpenJS Foundation",
    year: "2023",
    id: "Security Best Practices",
    icon: "🔒",
    color: "amber",
    url: "https://openjsf.org",
  },
  {
    title: "Hackathon Winner – HackIndia 2024",
    issuer: "Government of India Initiative",
    year: "2024",
    id: "1st Place · 500+ teams",
    icon: "🏆",
    color: "violet",
    url: "#",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export const education = [
  {
    degree: "Masters of Computer Application (MCA)",
    school: "Swami Ramanand teerth Marathawada University, Nanded",
    period: "2024 – 2026",
    score: "CGPA: 8 / 10",
    courses:
      "Advanced Algorithms, Distributed Systems, Cloud Computing, AI/ML, Software Architecture",
  },
  {
    degree: "Bachelors of Computer Application (BCA)",
    school: "Swami Ramanand teerth Marathawada University, Nanded",
    period: "2020 – 2023",
    score: "CGPA: 8.4 / 10",
    courses:
      "Data Structures, Algorithms, DBMS, Computer Networks, OS, Software Engineering",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export const testimonials = [
  {
    quote:
      "Arjun delivered our entire e-commerce backend in 3 weeks — clean architecture, well-documented, and zero production bugs in 6 months. Exceptional engineer.",
    name: "Rahul Kapoor",
    role: "CTO, TechNova Solutions",
    initials: "RK",
  },
  {
    quote:
      "His ability to own a feature end-to-end — from DB schema to pixel-perfect UI — while keeping performance in mind makes him a rare find in early-stage teams.",
    name: "Priya Singh",
    role: "Product Lead, Webify Digital",
    initials: "PS",
  },
  {
    quote:
      "Arjun has a solid foundation in CS fundamentals, writes maintainable code, and communicates proactively. An asset to any product team.",
    name: "Ankit Joshi",
    role: "Senior Engineer, Flipkart",
    initials: "AJ",
  },
];
