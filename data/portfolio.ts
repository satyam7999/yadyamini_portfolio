export const MARQUEE_DOMAINS = [
  "AI DATA ANNOTATION",
  "WORKFORCE MANAGEMENT",
  "VENDOR ECOSYSTEM",
  "RCA & SLA COMPLIANCE",
  "SOW & RFP STRATEGY",
  "CROSS-FUNCTIONAL LEADERSHIP",
];

export const KPI_METRICS = [
  {
    value: 100,
    suffix: "+",
    label: "AI & Data Annotation Projects Delivered",
    sublabel: "End-to-end execution across enterprise pipelines",
  },
  {
    value: 2000,
    suffix: "+",
    label: "Daily Annotation Workforce Strategized",
    sublabel: "Onboarding, allocation, and live throughput alignment",
  },
  {
    value: 1500,
    suffix: "+",
    label: "Cross-Functional Resources Managed",
    sublabel: "Coordinated across QC, Engagement & Operations pods",
  },
  {
    value: 100,
    suffix: "%",
    label: "SLA & Client Compliance Focus",
    sublabel: "Zero-compromise RCA governance & delivery rigor",
  },
];

export const OPERATIONS_PILLARS = [
  {
    id: "ai-delivery",
    number: "01",
    tag: "UBER & INFOSYS DELIVERY",
    title: "Large-Scale AI & Annotation Delivery",
    summary:
      "End-to-end execution of 100+ AI & data annotation projects at E Solutions, orchestrating daily workflows for 2,000+ contributors, onboarding, query resolution, and cross-functional alignment with QC & Engagement teams.",
    highlights: [
      "1,500+ resources coordinated seamlessly",
      "Rapid contributor onboarding & query resolution",
      "Tight QC & Engagement feedback loops",
    ],
    metricLabel: "Active Pipeline Throughput",
    metricValue: "2,000+ Daily Contributors",
    variant: "delivery" as const,
  },
  {
    id: "live-dashboards",
    number: "02",
    tag: "REAL-TIME TELEMETRY",
    title: "Live Timesheet & Centralized Dashboard Systems",
    summary:
      "Real-time contributor hour tracking, attendance & utilization dashboards built in Google Sheets & Advanced Excel, validating timesheets against completed deliverables for audit-ready accuracy.",
    highlights: [
      "Google Sheets & Advanced Excel automation",
      "Deliverable-to-timesheet reconciliation",
      "Zero-blind-spot attendance & utilization visibility",
    ],
    metricLabel: "Reconciliation Accuracy",
    metricValue: "Real-Time Audit Sync",
    variant: "dashboard" as const,
  },
  {
    id: "rca-sla",
    number: "03",
    tag: "GOVERNANCE ENGINE",
    title: "RCA & SLA Compliance Engine",
    summary:
      "Identifying workflow bottlenecks early, executing structured Root Cause Analysis (RCA), deploying corrective actions, and maintaining strict Service Level Agreement (SLA) adherence via daily and weekly stakeholder reports.",
    highlights: [
      "Proactive bottleneck & drift detection",
      "Structured RCA & corrective action playbooks",
      "Executive daily/weekly SLA reporting",
    ],
    metricLabel: "SLA Adherence Target",
    metricValue: "100% Compliance Focus",
    variant: "sla" as const,
  },
  {
    id: "vendor-governance",
    number: "04",
    tag: "COMMERCIAL & SPOC",
    title: "Vendor Ecosystem & Commercial Governance",
    summary:
      "Serving as Primary SPOC for vendor conflicts, scope explanations, RFP/SOW preparation, NDA coordination, budget oversight, and direct client meetings with Uber & Infosys stakeholders.",
    highlights: [
      "Primary SPOC for vendor & client escalations",
      "RFP, SOW & NDA commercial coordination",
      "Budget oversight & scope clarity",
    ],
    metricLabel: "Commercial Scope",
    metricValue: "SOW · RFP · NDA · Budget",
    variant: "vendor" as const,
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  meta: string;
  period: string;
  badge: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "ntt-data",
    role: "Senior Project Coordinator",
    company: "NTT DATA",
    meta: "",
    period: "Nov 2026 – Present",
    badge: "CURRENT ROLE",
    summary: "Recently joined NTT DATA as a Senior Project Coordinator.",
    bullets: [],
    tags: [],
  },
  {
    id: "esolutions",
    role: "Sr. Project Coordinator",
    company: "E Solutions",
    meta: "Clients: Uber, Infosys · Indore, India",
    period: "Jul 2025 – 2026",
    badge: "",
    summary:
      "Orchestrating enterprise-scale AI & data annotation delivery across 100+ projects, 1,500+ cross-functional resources, and 2,000+ daily annotators with strict SLA, RCA, and commercial governance.",
    bullets: [
      "Delivered 100+ AI & data annotation projects end-to-end for enterprise clients including Uber and Infosys, managing 1,500+ resources and strategizing daily workflows for 2,000+ annotation specialists.",
      "Directed cross-functional alignment across QC, Engagement, and Operations teams, driving contributor onboarding, live query resolution, and throughput optimization.",
      "Served as Primary SPOC for vendor conflict resolution, scope clarifications, RFP/SOW preparation, NDA coordination, budget oversight, and direct client governance meetings.",
      "Engineered centralized live timesheet, attendance, and utilization dashboards in Google Sheets & Advanced Excel to validate hours directly against completed deliverables.",
      "Executed Root Cause Analysis (RCA) on workflow bottlenecks, deployed corrective actions, and maintained strict SLA compliance via daily and weekly stakeholder reporting.",
    ],
    tags: ["AI Operations", "Uber & Infosys", "2,000+ Workforce", "SOW/RFP/NDA", "RCA & SLA"],
  },
  {
    id: "country-holidays",
    role: "Remote HR Intern",
    company: "Country Holidays Travel India",
    meta: "Remote · India",
    period: "May 2024 – Jun 2024",
    badge: "Talent & Onboarding",
    summary:
      "Accelerated end-to-end talent acquisition and structured onboarding workflows using LinkedIn sourcing, ATS tracking, and HR analytics reporting.",
    bullets: [
      "Accelerated talent acquisition pipelines through targeted LinkedIn sourcing and Applicant Tracking System (ATS) workflow management.",
      "Conducted rigorous candidate screening and structured interviews aligned with departmental hiring benchmarks.",
      "Facilitated seamless employee onboarding, engagement initiatives, and accurate HR data reporting for leadership.",
    ],
    tags: ["LinkedIn Sourcing", "ATS", "Structured Onboarding", "HR Reporting"],
  },
  {
    id: "coders-hire",
    role: "Human Resources",
    company: "Coders Hire Private Limited",
    meta: "India",
    period: "Mar 2023 – Apr 2024",
    badge: "Full-Cycle Recruitment",
    summary:
      "Managed the complete recruitment lifecycle from client requirement mapping and candidate evaluation to interview orchestration and compensation negotiation.",
    bullets: [
      "Owned the end-to-end recruitment lifecycle across technical and operational roles, ensuring rapid turnaround and high placement quality.",
      "Partnered with clients on requirement mapping, role scoping, and structured candidate evaluation frameworks.",
      "Coordinated multi-stage interviews and led salary and pay-rate negotiations to close offers smoothly.",
    ],
    tags: ["Full-Cycle Recruiting", "Client Mapping", "Pay Negotiation", "Stakeholder Coordination"],
  },
];

export type SkillCategory =
  | "All"
  | "Operations & Strategy"
  | "Analytics & Tools"
  | "People & Leadership";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
}

export const SKILLS_LIST: SkillItem[] = [
  // Operations & Strategy
  { name: "Project & Vendor Management", category: "Operations & Strategy" },
  { name: "Business Requirements Analysis", category: "Operations & Strategy" },
  { name: "Consulting", category: "Operations & Strategy" },
  { name: "Market Research", category: "Operations & Strategy" },
  { name: "Decision-Making", category: "Operations & Strategy" },
  { name: "Time Management", category: "Operations & Strategy" },
  { name: "Conflict Resolution", category: "Operations & Strategy" },
  // Analytics & Tools
  { name: "Advanced MS Excel", category: "Analytics & Tools" },
  { name: "Google Dashboards", category: "Analytics & Tools" },
  { name: "Google Analytics", category: "Analytics & Tools" },
  { name: "PowerPoint & MS Office", category: "Analytics & Tools" },
  { name: "MS Teams", category: "Analytics & Tools" },
  { name: "Slack", category: "Analytics & Tools" },
  { name: "Google Chat", category: "Analytics & Tools" },
  { name: "Microsoft Outlook", category: "Analytics & Tools" },
  // People & Leadership
  { name: "Leadership", category: "People & Leadership" },
  { name: "Team Building", category: "People & Leadership" },
  { name: "Negotiation", category: "People & Leadership" },
  { name: "Employee Relations & Engagement", category: "People & Leadership" },
  { name: "Lead Generation", category: "People & Leadership" },
  { name: "Customer Service", category: "People & Leadership" },
];

export const CERTIFICATIONS = [
  {
    title: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    domain: "AI & Cloud Foundations",
  },
  {
    title: "Foundation of Project Management",
    issuer: "Google",
    year: "Verified",
    domain: "Project Governance",
  },
  {
    title: "Project Management Simulation",
    issuer: "Forage",
    year: "Verified",
    domain: "Execution & Delivery",
  },
  {
    title: "Customer Relationship Management",
    issuer: "HP Life",
    year: "Verified",
    domain: "Client Strategy",
  },
  {
    title: "Introduction to Google Gemini",
    issuer: "Simplilearn",
    year: "Verified",
    domain: "Generative AI",
  },
  {
    title: "Introduction to Microsoft Excel",
    issuer: "Coursera",
    year: "Verified",
    domain: "Data & Analytics",
  },
];

export const EDUCATION = [
  {
    degree: "Master of Business Administration (MBA)",
    institution: "ITM, Gwalior, MP",
    period: "2023 – 2025",
    focus: "Strategic Operations, Workforce Management & Business Analytics",
  },
  {
    degree: "Bachelor's Degree in Humanities / Humanistic Studies",
    institution: "Jiwaji University, Gwalior, MP",
    period: "2021 – 2023",
    focus: "Human Communication, Critical Reasoning & Organizational Understanding",
  },
];

export const CONTACT_INFO = {
  email: "saxenayadyamini@gmail.com",
  phone: "+91 9039788950",
  linkedin: "https://www.linkedin.com/in/yadyamini-saxena/",
  location: "Bengaluru, Karnataka, India",
  resumePath: "/Yadyamini-Saxena-Resume.pdf",
};
