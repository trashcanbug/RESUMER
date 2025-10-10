import type { ResumeData } from "./types"

export const defaultResume: ResumeData = {
  name: "Jordan Doe",
  title: "Full-Stack Developer",
  summary:
    "Engineer specializing in modern web apps (Next.js, TypeScript). Passionate about DX, performance, and shipping delightful UX.",
  email: "jordan@example.com",
  phone: "+1 (555) 123-4567",
  location: "Remote / San Francisco, CA",
  website: "https://jordandoe.dev",
  links: [
    { label: "GitHub", url: "https://github.com/jordandoe" },
    { label: "LinkedIn", url: "https://linkedin.com/in/jordandoe" },
  ],
  skills: ["TypeScript", "React", "Next.js", "Node.js", "Postgres", "Tailwind", "Testing", "CI/CD"],
  experience: [
    {
      company: "Acme Corp",
      role: "Senior Software Engineer",
      start: "2022",
      end: "Present",
      location: "Remote",
      bullets: [
        "Led migration to Next.js App Router improving TTFB by 35%.",
        "Built design system with accessibility-first components.",
        "Mentored team on TypeScript best practices.",
      ],
      link: "https://acme.com",
    },
    {
      company: "Beta Labs",
      role: "Software Engineer",
      start: "2019",
      end: "2022",
      bullets: [
        "Implemented feature flags enabling safe continuous delivery.",
        "Reduced bundle size by 28% via code-splitting and analysis.",
      ],
      link: "https://betalabs.io",
    },
  ],
  projects: [
    {
      name: "Open Source Dashboard",
      link: "https://github.com/jordandoe/dashboard",
      tech: "Next.js · Recharts · Tailwind",
      bullets: ["Interactive analytics with responsive charts.", "Optimized for Core Web Vitals."],
    },
    {
      name: "Resume Builder",
      link: "https://jordandoe.dev/resume",
      tech: "React · HTML-to-PDF via print",
      bullets: ["Template-driven resumes with clickable links."],
    },
  ],
  education: [
    {
      school: "State University",
      degree: "B.S. in Computer Science",
      period: "2015 — 2019",
      details: "Graduated with honors. CS club lead.",
    },
  ],
  showSections: {
    summary: true,
    skills: true,
    experience: true,
    projects: true,
    education: true,
  },
}
