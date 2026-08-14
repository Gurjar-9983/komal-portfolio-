
export const projects = [
  {
    id: 1,
    featured: true,

    name: "ThreatFusion",

    category: "Cyber Threat Intelligence",

    tagline:
      "AI-Powered Cyber Threat Intelligence Platform",

    description:
      "A full-stack Cyber Threat Intelligence platform for investigating Indicators of Compromise, enriching threat data, exploring CVEs, monitoring threat feeds, and generating intelligence reports.",

    status: "Live",

    role:
      "Designed and developed the platform architecture, cybersecurity workflows, frontend experience, backend APIs, database layer, authentication, intelligence integrations, AI analysis, and reporting workflow.",

    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "JWT",
    ],

    integrations: [
      "VirusTotal",
      "AbuseIPDB",
      "NVD",
    ],

    features: [
      "IOC Management",
      "IOC Enrichment",
      "Threat Intelligence Dashboard",
      "CVE Intelligence",
      "AI Threat Analysis",
      "PDF Intelligence Reports",
      "JWT Authentication",
      "Threat Feed",
    ],

    liveUrl:
      "https://threatfusion-frontend.onrender.com/login",

    githubUrl: "Gurjar-9983/ThreatFusion",

    architecture:
      "Next.js frontend connected to a FastAPI REST API backend, PostgreSQL database, external threat intelligence services, AI analysis layer, and PDF reporting system.",
  },

  {
    id: 2,

    name: "Automated Web Vulnerability Scanner",

    category: "Web Security",

    tagline:
      "Automated security testing and vulnerability reporting platform",

    description:
      "A Python and Flask-based security tool designed to crawl web applications, analyze security weaknesses, and generate investigation reports.",

    status: "Completed",

    role:
      "Designed and developed the vulnerability scanning workflow, web crawling components, vulnerability detection modules, database history, and PDF reporting.",

    technologies: [
      "Python",
      "Flask",
      "SQLite",
      "Bootstrap",
      "ReportLab",
    ],

    integrations: [
      "OWASP Security Concepts",
    ],

    features: [
      "Web Crawler",
      "Security Headers Analysis",
      "SQL Injection Detection",
      "XSS Detection",
      "Form Extraction",
      "Scan History",
      "PDF Reports",
    ],

    liveUrl: "",

    githubUrl: "Gurjar-9983/WebVulnScanner",

    architecture:
      "Flask application with modular security scanners, SQLite persistence, web interface, scan history, and automated PDF report generation.",
  },

  {
    id: 3,

    name: "DairyHisab",

    category: "Full-Stack Application",

    tagline:
      "Digital dairy transaction and daily hisab management platform",

    description:
      "A full-stack application designed to simplify dairy business management through digital records, authentication, and transaction tracking.",

    status: "In Development",

    role:
      "Working on application architecture, backend APIs, database integration, authentication workflow, and user-facing features.",

    technologies: [
      "Node.js",
      "MongoDB",
      "Android",
      "Firebase",
    ],

    integrations: [
      "MongoDB Atlas",
      "Firebase",
    ],

    features: [
      "Phone Authentication",
      "Daily Hisab",
      "Transaction Management",
      "User Accounts",
    ],

    liveUrl: "",

    githubUrl: "Gurjar-9983/DairyHisab",

    architecture:
      "Android frontend connected to a Node.js backend and MongoDB database with phone-based authentication and transaction management.",
  },
];