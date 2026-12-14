export interface Project {
  id: string;
  index: string;
  category: string;
  status: 'Live' | 'Backend' | 'Core Java';
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  architectureFlow?: string[];
  githubUrl: string;
  liveUrl?: string;
  theme: 'lavender' | 'lime';
  featured: boolean;
  previewType: 'snipurl' | 'spring' | 'buyora' | 'bank' | 'recorder';
}

export interface SkillGroup {
  title: string;
  dotColor: 'blue' | 'orange' | 'green';
  items: { name: string; badge: string; color: string }[];
}

export const PROFILE = {
  name: 'Siraz Shaik',
  firstName: 'SIRAZ',
  handle: 'SHAIK',
  brand: 'SIRAZ.EXE',
  monogram: 'S.',
  role: 'Software Engineer · Full-Stack, Frontend & Backend',
  location: 'Hyderabad, Telangana, India',
  email: 'sksiraz29@gmail.com',
  phone: '+91 9989974462',
  resumeUrl: '/Siraz_Shaik_Resume.pdf',
  github: 'https://github.com/Siraz78',
  linkedin: 'https://linkedin.com/in/siraz-shaik-25108a28b',
  cvfy: 'https://cvfy.dev/u/siraz-shaik',
  availability: 'Open to Software Engineer, Full-Stack, Frontend & Backend Roles',
  education: {
    institution: 'Narasaraopeta Engineering College',
    degree: 'B.Tech in Computer Science and Engineering (CSE)',
    period: '2022 – 2026',
    cgpa: '8.38 CGPA',
  },
  experience: [
    {
      role: 'Backend Developer Intern',
      company: 'Talentrise Technokrate Pvt. Ltd.',
      period: 'Sep 2026 – Nov 2026',
      points: [
        'Collaborated with engineering teams in an Agile environment across daily stand-ups and sprint reviews.',
        'Accelerated backend API development, debugging, and code generation workflows using Claude.',
      ],
    },
  ],
  certifications: [
    {
      title: 'Merit Certificate — Young Turks Program',
      issuer: 'Naukri Campus',
      year: '2025',
    },
    {
      title: 'MongoDB Certification',
      issuer: 'Infosys Springboard',
      year: '2025',
    },
    {
      title: 'Node.js Certification',
      issuer: 'Infosys Springboard',
      year: '2025',
    },
    {
      title: 'JavaScript Certificate',
      issuer: 'HackerRank',
      year: '2025',
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'snipurl',
    index: '01',
    category: 'FULL STACK · LINK ENGINE',
    status: 'Live',
    title: 'SnipURL',
    tagline: 'High-throughput link management & sub-50ms URL shortener platform',
    description:
      'Architected a full-stack URL shortener featuring collision-resistant NanoID code generation, custom slug aliases, and sub-50ms HTTP 302 redirections backed by Drizzle ORM and Docker Compose.',
    highlights: [
      'Engineered collision-resistant NanoID short code generation with customizable slug aliases and Zod input validation.',
      'Designed a normalized PostgreSQL schema with UUID primary keys and unique indexed slug lookups via Drizzle ORM.',
      'Achieved sub-50ms HTTP 302 redirect latency and containerized the full stack with Docker Compose for repeatable deploys.',
    ],
    stack: ['React 19', 'Node.js', 'Express.js', 'PostgreSQL', 'Drizzle ORM', 'Docker', 'Tailwind CSS'],
    metrics: [
      { label: 'Redirect Latency', value: '< 50ms HTTP 302' },
      { label: 'Key Generation', value: 'NanoID + Aliases' },
      { label: 'Schema', value: 'UUID + Unique Index' },
      { label: 'Containerization', value: 'Docker Compose' },
    ],
    architectureFlow: [
      'Client Request (GET /:slug)',
      'Express Router + Zod Validation',
      'Indexed Lookup (Drizzle ORM)',
      'PostgreSQL (UUID + Slug Index)',
      'HTTP 302 Redirect (< 50ms)',
    ],
    githubUrl: 'https://github.com/Siraz78/URL_SHORTNER',
    liveUrl: 'https://urlshortnersiraj.netlify.app/',
    theme: 'lavender',
    featured: true,
    previewType: 'snipurl',
  },
  {
    id: 'student-management',
    index: '02',
    category: 'JAVA · SPRING BOOT',
    status: 'Backend',
    title: 'Student Management API',
    tagline: 'Fault-tolerant Spring Boot REST API with microservices principles',
    description:
      'Designed a scalable Java Spring Boot REST API structured around microservices principles for maintainability and fault tolerance, leveraging Spring Data JPA, dependency injection, and PostgreSQL.',
    highlights: [
      'Structured clean Controller → Service → Repository layers using Spring Boot dependency injection for modular maintainability.',
      'Implemented persistent CRUD workflows and query optimizations with Spring Data JPA, Hibernate, and PostgreSQL.',
      'Applied RESTful status semantics, exception handling, and fault-tolerant service boundaries.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'PostgreSQL', 'REST API'],
    metrics: [
      { label: 'Architecture', value: 'Microservices-ready' },
      { label: 'Persistence', value: 'Spring Data JPA' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Pattern', value: 'Dependency Injection' },
    ],
    architectureFlow: [
      'REST Client (JSON)',
      'Spring Boot Controller',
      'Service Layer (DI)',
      'Spring Data JPA / Hibernate',
      'PostgreSQL Database',
    ],
    githubUrl: 'https://github.com/rockstarsiraj/student-management-SpringBoot-',
    theme: 'lime',
    featured: true,
    previewType: 'spring',
  },
  {
    id: 'buyora',
    index: '03',
    category: 'FRONTEND · E-COMMERCE',
    status: 'Live',
    title: 'Buyora Storefront',
    tagline: 'Modular React e-commerce storefront with responsive Tailwind UI',
    description:
      'Architected a modular React front-end with Tailwind CSS delivering responsive, cross-browser compatible shopping layouts, clean component composition, and optimized client UX.',
    highlights: [
      'Built reusable product cards, navigation drawers, and responsive storefront sections in modular React.',
      'Styled with Tailwind CSS utility tokens ensuring consistent cross-browser rendering across mobile and desktop viewports.',
      'Deployed continuously on Vercel for fast edge delivery and instant preview testing.',
    ],
    stack: ['React', 'Tailwind CSS', 'JavaScript (ES6+)', 'Vite', 'Vercel'],
    metrics: [
      { label: 'UI Architecture', value: 'Modular React' },
      { label: 'Styling', value: 'Tailwind CSS' },
      { label: 'Compatibility', value: 'Cross-Browser' },
      { label: 'Hosting', value: 'Vercel Edge' },
    ],
    githubUrl: 'https://github.com/rockstarsiraj/Macro-project-Boyora-website',
    liveUrl: 'https://project-buyora-website-siraj.vercel.app/',
    theme: 'lavender',
    featured: true,
    previewType: 'buyora',
  },
  {
    id: 'bank-management',
    index: '04',
    category: 'CORE JAVA · SYSTEMS',
    status: 'Core Java',
    title: 'Bank Management System',
    tagline: 'Low-level Java banking modules tuned for memory & performance',
    description:
      'Developed low-level Java banking modules emphasizing disciplined memory management, clean object-oriented encapsulation, and predictable execution speed.',
    highlights: [
      'Engineered core account, transaction, and validation modules in pure Java without heavy framework overhead.',
      'Focused on memory footprint control, data structure efficiency, and clean OOP abstractions.',
    ],
    stack: ['Java', 'OOP', 'Data Structures', 'Memory Optimization'],
    metrics: [
      { label: 'Runtime', value: 'Core Java' },
      { label: 'Focus', value: 'Memory & Perf' },
    ],
    githubUrl: 'https://github.com/rockstarsiraj/BankManagement-System',
    theme: 'lime',
    featured: false,
    previewType: 'bank',
  },
  {
    id: 'screen-recorder',
    index: '05',
    category: 'WEB APIS · ASYNC JS',
    status: 'Live',
    title: 'Screen Recorder App',
    tagline: 'Zero-dependency browser screen & audio capture powered by async JS',
    description:
      'Optimized vanilla JavaScript application utilizing asynchronous patterns (async/await, Promises), MediaRecorder APIs, and efficient DOM updates for smooth screen capture.',
    highlights: [
      'Built with native browser MediaDevices & MediaRecorder APIs for instant zero-install screen recording.',
      'Structured asynchronous capture lifecycle with Promises and async/await for minimal UI blocking.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Async/Await', 'MediaRecorder API'],
    metrics: [
      { label: 'Footprint', value: 'Zero Dependencies' },
      { label: 'Concurrency', value: 'Async / Promises' },
    ],
    githubUrl: 'https://github.com/rockstarsiraj/Screen-Recorder',
    liveUrl: 'https://sirajscreenrecorder.netlify.app/',
    theme: 'lavender',
    featured: false,
    previewType: 'recorder',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Backend & Frameworks',
    dotColor: 'blue',
    items: [
      { name: 'Spring Boot', badge: 'SB', color: '#16A34A' },
      { name: 'Node.js', badge: 'N', color: '#22C55E' },
      { name: 'Express.js', badge: 'EX', color: '#334155' },
      { name: 'Spring Data JPA', badge: 'JPA', color: '#15803D' },
      { name: 'Hibernate', badge: 'HB', color: '#B45309' },
      { name: 'REST APIs', badge: 'R', color: '#3341FF' },
      { name: 'Drizzle ORM', badge: 'DZ', color: '#65A30D' },
      { name: 'Zod Validation', badge: 'Z', color: '#2563EB' },
      { name: 'JWT Auth', badge: 'J', color: '#7C3AED' },
      { name: 'JDBC', badge: 'DB', color: '#0284C7' },
    ],
  },
  {
    title: 'Languages',
    dotColor: 'orange',
    items: [
      { name: 'Java', badge: 'JV', color: '#EA580C' },
      { name: 'JavaScript (ES6+)', badge: 'JS', color: '#CA8A04' },
      { name: 'Python', badge: 'PY', color: '#2563EB' },
      { name: 'SQL', badge: 'SQ', color: '#DC2626' },
      { name: 'HTML5', badge: 'H5', color: '#EA580C' },
      { name: 'CSS3', badge: 'C3', color: '#0284C7' },
    ],
  },
  {
    title: 'Frontend',
    dotColor: 'green',
    items: [
      { name: 'React 19', badge: 'R', color: '#06B6D4' },
      { name: 'Vite', badge: 'V', color: '#7C3AED' },
      { name: 'Tailwind CSS', badge: 'TW', color: '#0EA5E9' },
      { name: 'Material UI', badge: 'M', color: '#2563EB' },
      { name: 'Bootstrap', badge: 'B', color: '#7E22CE' },
      { name: 'Vercel', badge: '▲', color: '#111114' },
    ],
  },
  {
    title: 'Databases',
    dotColor: 'blue',
    items: [
      { name: 'PostgreSQL', badge: 'PG', color: '#2563EB' },
      { name: 'MySQL', badge: 'MY', color: '#0284C7' },
      { name: 'MongoDB', badge: 'MG', color: '#16A34A' },
      { name: 'Drizzle Kit', badge: 'DK', color: '#65A30D' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    dotColor: 'orange',
    items: [
      { name: 'Docker', badge: 'DK', color: '#0284C7' },
      { name: 'Docker Compose', badge: 'DC', color: '#2563EB' },
      { name: 'AWS (EC2, S3)', badge: 'AW', color: '#EA580C' },
      { name: 'Git', badge: 'GT', color: '#DC2626' },
      { name: 'GitHub', badge: 'GH', color: '#111114' },
      { name: 'pnpm / npm', badge: 'PM', color: '#D97706' },
    ],
  },
  {
    title: 'Tools & AI Workflow',
    dotColor: 'green',
    items: [
      { name: 'Postman', badge: 'PM', color: '#EA580C' },
      { name: 'Maven', badge: 'MV', color: '#DC2626' },
      { name: 'IntelliJ IDEA', badge: 'IJ', color: '#7C3AED' },
      { name: 'VS Code', badge: 'VS', color: '#2563EB' },
      { name: 'Claude AI', badge: 'CL', color: '#D97706' },
      { name: 'Agile / Scrum', badge: 'AG', color: '#16A34A' },
    ],
  },
];

export const CS_FUNDAMENTALS = [
  'RESTful Architecture',
  'Relational Data Modeling',
  'HTTP Protocols',
  'Database Management Systems (DBMS)',
  'Object-Oriented Programming (OOP)',
  'Microservices Principles',
];

export const INTEREST_PILLS = [
  { label: 'Clean APIs', border: 'border-[#3341FF]', text: 'text-[#3341FF]' },
  { label: 'System Design', border: 'border-[#FF6B35]', text: 'text-[#FF6B35]' },
  { label: 'PostgreSQL', border: 'border-[#65A30D]', text: 'text-[#65A30D]' },
  { label: 'Docker & AWS', border: 'border-[var(--border-strong)]', text: 'text-[var(--ink-primary)]' },
  { label: 'Java & Spring', border: 'border-[var(--border-strong)]', text: 'text-[var(--ink-primary)]' },
  { label: 'Problem Solving', border: 'border-[var(--border-strong)]', text: 'text-[var(--ink-primary)]' },
];
