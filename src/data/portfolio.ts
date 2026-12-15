export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  mockupVariant: "school" | "ml" | "password" | "hospital";
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TechBadge {
  name: string;
  category: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  iconName: "analytics" | "terminal" | "globe";
  highlights: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const GITHUB_URL = "https://github.com/ydvramsagar0045";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/ramsagar-yadav-1210a8304";
export const INSTAGRAM_URL = "https://www.instagram.com/ydvramsagar45";
export const FACEBOOK_URL = "https://www.facebook.com/share/1FYrwPKD1J/";
export const CONTACT_EMAIL = "krishnvanshiramsagar00@gmail.com";
export const LOCATION = "Lucknow, India";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "automated-school-management-system",
    title: "Automated School Management System",
    year: "/2026",
    description:
      "A full-featured 5-module management system handling Admissions, Fees, Attendance, Results, and Notice Boards with automated workflows.",
    techStack: ["Python", "Django", "MySQL", "Web Dev", "Automation"],
    githubUrl:
      "https://github.com/ydvramsagar0045/Automated_School_Management_System",
    mockupVariant: "school",
  },
  {
    id: "student-performance-prediction",
    title: "Student Performance Prediction",
    year: "/2026",
    description:
      "An end-to-end Data Analytics and Machine Learning pipeline that analyzes academic metrics to predict student grades and performance trends.",
    techStack: ["Python", "Scikit-Learn", "Data Analytics", "Pandas", "ML"],
    githubUrl:
      "https://github.com/ydvramsagar0045/Student-Performance-Prediction",
    mockupVariant: "ml",
  },
  {
    id: "password-manager-cli",
    title: "Password Manager CLI",
    year: "/2026",
    description:
      "A secure command-line credential vault protected by a Master Password PIN and symmetric Fernet encryption for safe local password storage.",
    techStack: ["Python", "Cryptography (Fernet)", "CLI", "Security"],
    githubUrl: "https://github.com/ydvramsagar0045/Password-Manager-CLI",
    mockupVariant: "password",
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    year: "/2026",
    description:
      "A structured web interface designed for managing hospital operations, patient records, and departmental workflows cleanly.",
    techStack: ["HTML5", "CSS3", "JavaScript", "UI Design"],
    githubUrl: "https://github.com/ydvramsagar0045/Hospital-Management-System-",
    mockupVariant: "hospital",
  },
];

export const ABOUT_STATS: StatItem[] = [
  { value: "10+", label: "Public Repositories" },
  { value: "Python & SQL", label: "Core Analytics Stack" },
  { value: "DSA & ML", label: "Problem Solving" },
];

export const TECH_STACK_BAR: TechBadge[] = [
  { name: "Python", category: "Core" },
  { name: "SQL & MySQL", category: "Database" },
  { name: "Data Analytics", category: "Data" },
  { name: "Scikit-Learn", category: "ML" },
  { name: "Excel", category: "Analytics" },
  { name: "DSA", category: "CS Core" },
  { name: "HTML/CSS/JS", category: "Web" },
  { name: "Git & GitHub", category: "VCS" },
];

export const SERVICES: ServiceCard[] = [
  {
    title: "Data Analytics & ML",
    description:
      "Cleaning datasets, building predictive models with Scikit-Learn, and deriving insights using Python, SQL, and Excel.",
    iconName: "analytics",
    highlights: [
      "Pandas & NumPy Pipelines",
      "Scikit-Learn Predictive Modeling",
      "SQL & Excel Reporting",
    ],
  },
  {
    title: "Python Development & Automation",
    description:
      "Creating secure CLI tools, encryption utilities, and automated management workflows.",
    iconName: "terminal",
    highlights: [
      "Fernet Credential Encryption",
      "Automated CLI Utilities",
      "Modular Script Architecture",
    ],
  },
  {
    title: "Web Application Development",
    description:
      "Developing responsive multi-module web interfaces and backend integrations.",
    iconName: "globe",
    highlights: [
      "Django & MySQL Backends",
      "Responsive HTML/CSS/JS UIs",
      "Multi-Module Workflows",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "01. Data & Logic Planning",
    description:
      "Structuring schemas, datasets, and modular algorithms before writing code.",
  },
  {
    step: "02",
    title: "02. Build & Optimize",
    description:
      "Developing clean, efficient Python scripts, ML pipelines, and responsive web interfaces.",
  },
  {
    step: "03",
    title: "03. Version Control & Deploy",
    description:
      "Managing repositories on GitHub with clear documentation and testing.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What roles are you looking for?",
    answer:
      "Internships and entry-level opportunities in Data Analytics, Python Development, and Software Engineering.",
  },
  {
    question: "What is your primary technical stack?",
    answer:
      "Python, SQL, Excel, Scikit-Learn, DSA, HTML/CSS, and Git/GitHub.",
  },
  {
    question: "Where can I check your source code?",
    answer:
      "All 10+ repositories are publicly hosted on GitHub at github.com/ydvramsagar0045.",
  },
  {
    question: "How can we connect?",
    answer:
      "Reach out directly via email at krishnvanshiramsagar00@gmail.com or through the contact section below.",
  },
];
