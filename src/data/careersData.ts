import type { JobOpening } from '../types';

export interface CulturePillar {
  title: string;
  description: string;
  badge: string;
}

export const CULTURE_PILLARS: CulturePillar[] = [
  {
    title: "Mission-Critical African Infrastructure",
    description: "We don't build frivolous clones. We design and operate the digital spine for Nigerian schools, quantity surveying firms, and growing enterprises.",
    badge: "High Impact"
  },
  {
    title: "Clean Architecture & Zero Shortcuts",
    description: "We prioritize maintainable domain-driven architecture, TypeScript strictness, automated testing, and solid engineering standards over rushed hacks.",
    badge: "Engineering Excellence"
  },
  {
    title: "Outcome-Driven Autonomy",
    description: "We value ownership, clear communication, and high-quality deliverables. Enjoy modern hybrid and remote workflows designed around focus and results.",
    badge: "Hybrid Flexibility"
  },
  {
    title: "Rapid Technical Growth",
    description: "Work directly on high-scale systems, real production data partitioning, and AI integrations with seasoned senior engineers who mentor and invest in your craft.",
    badge: "Career Progression"
  }
];

export const INITIAL_JOB_OPENINGS: JobOpening[] = [
  {
    id: "intern-frontend",
    title: "Frontend Engineering Intern",
    department: "Engineering",
    location: "Lagos / Hybrid (Nigeria)",
    type: "Internship",
    experienceLevel: "Entry",
    summary: "Work alongside our product and engineering teams to build responsive, accessible user interfaces for Neotro's web platforms and client portals using React, TypeScript, and Tailwind CSS.",
    responsibilities: [
      "Assist in developing modular UI components using React, TypeScript, and Tailwind CSS.",
      "Translate Figma designs and wireframes into clean, responsive web pages across desktop and mobile.",
      "Integrate frontend views with backend REST APIs and handle loading and error states cleanly.",
      "Participate in code reviews, sprint standups, and UI testing to improve overall product quality."
    ],
    requirements: [
      "Foundational knowledge of HTML5, CSS3, JavaScript/TypeScript, and React.",
      "Familiarity with Tailwind CSS or modern component-based styling workflows.",
      "Basic understanding of Git version control and consuming REST APIs.",
      "Strong eagerness to learn, collaborate, and take constructive feedback on your code.",
      "Portfolio, GitHub profile, or sample web projects demonstrating your skills."
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Git", "REST APIs"],
    isOpen: true,
    postedDate: "December 2026"
  },
  {
    id: "intern-backend",
    title: "Backend Engineering Intern",
    department: "Engineering",
    location: "Lagos / Hybrid (Nigeria)",
    type: "Internship",
    experienceLevel: "Entry",
    summary: "Learn and contribute to building reliable APIs, database schemas, and server-side business logic powering Neotro's institutional software systems.",
    responsibilities: [
      "Assist in building and maintaining RESTful API endpoints, authentication flows, and validation rules.",
      "Write structured SQL queries, help model relational database tables, and optimize data retrieval.",
      "Write unit and integration checks to verify API correctness and prevent regressions.",
      "Collaborate with frontend and product interns to debug issues and ship end-to-end features."
    ],
    requirements: [
      "Foundational programming experience in C# (.NET), Node.js/TypeScript, or Python.",
      "Basic understanding of relational databases (SQL Server, PostgreSQL, or MySQL) and HTTP/REST concepts.",
      "Familiarity with Git workflows and reading API documentation.",
      "Strong problem-solving mindset and attention to data security and accuracy.",
      "Sample backend projects, coursework, or GitHub repositories demonstrating API or database work."
    ],
    techStack: ["C# / .NET", "Node.js", "SQL", "REST APIs", "Git"],
    isOpen: true,
    postedDate: "December 2026"
  },
  {
    id: "intern-uiux",
    title: "UI/UX Design Intern",
    department: "Product & Design",
    location: "Lagos / Remote (Nigeria)",
    type: "Internship",
    experienceLevel: "Entry",
    summary: "Support the design of intuitive user journeys, wireframes, and polished interfaces for web applications used by schools, businesses, and enterprise teams.",
    responsibilities: [
      "Create user flows, low-fidelity wireframes, and high-fidelity UI mockups in Figma.",
      "Help maintain and expand reusable component libraries, typography scales, and design tokens.",
      "Assist with usability feedback sessions and iterate on layouts to simplify complex workflows.",
      "Collaborate closely with frontend developers during handoff to verify spacing, states, and visual polish."
    ],
    requirements: [
      "Working knowledge of Figma (frames, auto-layout, components, and basic prototyping).",
      "Strong eye for clean visual hierarchy, typography, spacing, and accessible color contrast.",
      "Understanding of user-centered design principles for both desktop and mobile screens.",
      "A design portfolio or case studies (Behance, Dribbble, Notion, or Figma links) showcasing your work."
    ],
    techStack: ["Figma", "Wireframing", "Prototyping", "Design Systems", "User Research"],
    isOpen: true,
    postedDate: "December 2026"
  },
  {
    id: "intern-pm",
    title: "Product Manager Intern",
    department: "Product & Design",
    location: "Lagos / Hybrid (Nigeria)",
    type: "Internship",
    experienceLevel: "Entry",
    summary: "Gain hands-on experience shaping product requirements, coordinating sprint execution, and translating real customer needs into clear software deliverables.",
    responsibilities: [
      "Help gather user feedback, document product requirements, and write clear user stories and acceptance criteria.",
      "Coordinate across design and engineering interns to track tasks, timelines, and release readiness.",
      "Conduct competitor and market research across Nigerian education, construction, and enterprise software.",
      "Participate in feature testing and user acceptance verification before releases go live."
    ],
    requirements: [
      "Strong written and verbal communication skills with the ability to break complex ideas into clear steps.",
      "Analytical mindset with attention to detail, prioritization, and structured documentation.",
      "Interest in technology products, software development lifecycles, and African B2B/institutional markets.",
      "Prior experience leading a student project, community initiative, or product case study is a plus."
    ],
    techStack: ["Product Specs", "User Stories", "Agile / Sprints", "QA Testing", "Market Research"],
    isOpen: true,
    postedDate: "December 2026"
  }
];
