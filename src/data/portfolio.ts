import resumeAsset from "@/assets/resume.asset.json";
export const profile = {
  name: "Kunal Deshmukh",
  role: "Desktop Support Engineer",
  company: "Supernova Construction Pvt. Ltd.",
  email: "kunaldeshmukh2027@gmail.com",
  phone: "+91 7038893967",
  location: "Pune, Maharashtra, India",
  photoUrl: "/images/kunal-deshmukh.png",
  github: "https://github.com/KunalDeshmukh7038",
  linkedin: "https://linkedin.com/in/kunaldeshmukh34",
  experienceDates: "December 2025 – December 2026",
  resumeUrl: resumeAsset.url as string | null,
};
export const metrics = [
  { value: 300, suffix: "+", label: "AD service requests", detail: "Account & access management" },
  { value: 250, suffix: "+", label: "Windows devices supported", detail: "Desktops & laptops" },
  { value: 96, suffix: "%", label: "SLA compliance", detail: "Reliable incident resolution" },
  { value: 20, suffix: "%", label: "Faster workstation setup", detail: "Standardized deployment" },
];
export const responsibilities = [
  "Supported Windows Server environments, Active Directory domains and Windows-based client systems.",
  "Processed over 300 Active Directory service requests: password resets, account unlocks, user configuration and access management.",
  "Assisted with Organizational Units, Group Policy, domain joining and shared resource permissions.",
  "Handled approximately 50–65 technical support incidents weekly across system administration and end-user computing.",
  "Configured DNS, DHCP and TCP/IP settings for reliable workstation and network communication.",
  "Reduced workstation configuration time by 20% through standardized OS installation and application deployment.",
  "Assisted with VMware and Hyper-V virtual machine configuration, maintenance and basic troubleshooting.",
  "Performed Windows updates, security patching, antivirus maintenance and routine health checks.",
  "Supported approximately 250 Windows desktops and laptops; investigated performance, authentication and domain connectivity issues.",
  "Maintained 96% SLA compliance, documented configurations and troubleshooting, and coordinated with system administrators and network engineers.",
];
export const skills = [
  {
    name: "Operating Systems",
    icon: "monitor",
    level: "Professional experience · Linux familiarity",
    items: ["Windows 10", "Windows 11", "Windows Server", "Linux"],
  },
  {
    name: "IT Support",
    icon: "support",
    level: "Professional experience",
    items: [
      "Desktop Support",
      "Technical Support",
      "Hardware Troubleshooting",
      "Software Troubleshooting",
      "Software Installation",
      "Microsoft 365",
      "Incident Management",
      "Ticket Management",
    ],
  },
  {
    name: "Windows Infrastructure",
    icon: "server",
    level: "Professional experience",
    items: [
      "Active Directory",
      "Domain Controller",
      "Group Policy",
      "User Management",
      "DNS",
      "DHCP",
      "Windows Server Administration",
    ],
  },
  {
    name: "Networking",
    icon: "network",
    level: "Professional experience · Fundamentals",
    items: [
      "TCP/IP",
      "LAN",
      "DNS",
      "DHCP",
      "Network Troubleshooting",
      "SSH",
      "Basic Firewall Concepts",
    ],
  },
  {
    name: "Virtualization",
    icon: "layers",
    level: "Professional experience",
    items: ["VMware", "Hyper-V", "Virtual Machine Management"],
  },
  {
    name: "Cybersecurity",
    icon: "shield",
    level: "Learning & fundamentals",
    items: [
      "Security Fundamentals",
      "Network Security Fundamentals",
      "Access Control",
      "Security Awareness",
      "Incident Response Fundamentals",
      "Vulnerability Assessment Fundamentals",
    ],
  },
  {
    name: "Tools & Utilities",
    icon: "terminal",
    level: "Experience & familiarity",
    items: [
      "ServiceNow",
      "Wireshark",
      "Nmap",
      "VirtualBox",
      "VMware",
      "Git",
      "GitHub",
      "PowerShell",
    ],
  },
];
export type Project = {
  name: string;
  category: "Software" | "Cybersecurity" | "Analytics";
  description: string;
  technologies: string[];
  status: "Planned" | "In Progress";
  image: "software" | "network" | "analytics";
  githubUrl: string | null;
  outcomes: string[];
};
export const projects: Project[] = [
  {
    name: "IT Help Desk Management System",
    category: "Software",
    description:
      "A desktop-based support ticket application for creating, assigning, updating and resolving IT service requests.",
    technologies: ["Java Swing", "JDBC", "MySQL"],
    status: "Planned",
    image: "software",
    githubUrl: null,
    outcomes: [
      "User ticket creation and tracking",
      "Administrator assignment and resolution",
      "Relational ticket storage with JDBC",
    ],
  },
  {
    name: "Network Security Monitoring Lab",
    category: "Cybersecurity",
    description:
      "Network discovery, packet inspection and traffic analysis in an authorized, isolated learning environment.",
    technologies: ["Wireshark", "Nmap", "Linux"],
    status: "Planned",
    image: "network",
    githubUrl: null,
    outcomes: [
      "Capture and inspect lab network packets",
      "Discover authorized hosts and services",
      "Document basic traffic and security observations",
    ],
  },
  {
    name: "Sentiment-Driven Stock Prediction",
    category: "Analytics",
    description:
      "Exploring financial market indicators and sentiment analysis through data analytics and machine learning.",
    technologies: ["Python", "Machine Learning", "Financial Data"],
    status: "Planned",
    image: "analytics",
    githubUrl: null,
    outcomes: [
      "Prepare market and sentiment datasets",
      "Explore model performance and limitations",
      "Compare sentiment signals with financial indicators",
    ],
  },
  {
    name: "Dynamic AI Chatbot",
    category: "Software",
    description:
      "An interactive chatbot concept with a Python backend and a modern, conversational web interface.",
    technologies: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
    status: "Planned",
    image: "software",
    githubUrl: null,
    outcomes: [
      "Build a conversational web interface",
      "Connect a Flask application backend",
      "Explore response handling and user interactions",
    ],
  },
  {
    name: "Unicorn Funding Analytics",
    category: "Analytics",
    description:
      "An analysis of unicorn startups, valuations, investment funding and financial insights.",
    technologies: ["Python", "Power BI", "Data Analysis"],
    status: "Planned",
    image: "analytics",
    githubUrl: null,
    outcomes: [
      "Clean startup investment data",
      "Compare funding and valuation trends",
      "Create financial insight dashboards",
    ],
  },
  {
    name: "Employee Management System",
    category: "Software",
    description:
      "A desktop HR application for employee records, departments, dashboard metrics and administrator authentication.",
    technologies: ["Java Swing", "JDBC", "MySQL"],
    status: "Planned",
    image: "software",
    githubUrl: null,
    outcomes: [
      "Manage employee and department records",
      "Explore administrator login and access",
      "Summarize workforce dashboard metrics",
    ],
  },
];
export const training = [
  "IT System & Infrastructure Engineering",
  "Windows Server Administration",
  "Computer Networking & Troubleshooting",
  "VMware & Hyper-V Virtualization",
  "IT Service Management Fundamentals",
  "Hardware & Desktop Support",
];
export const plannedCertifications = [
  "CompTIA A+",
  "CompTIA Network+",
  "Microsoft Azure Fundamentals AZ-900",
  "CompTIA Security+",
  "Microsoft 365 Endpoint Administrator MD-102",
];
export function contactMailto(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`)}`;
}
