export type ProjectCategory =
  | "All Projects"
  | "Web Development"
  | "C++ / DSA"
  | "Open Source"
  | "Other Projects";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "instagram" | "email" | "x";
}

export interface SkillItem {
  name: string;
  iconKey: string;
  /** Optional neutral tag (e.g. "Systems", "UI"). Leave proficiency undefined unless confirmed. */
  focus?: string;
  /** Optional confirmed proficiency label — leave undefined to avoid unverified skill claims. */
  proficiency?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: "cyan" | "indigo" | "emerald" | "violet";
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All Projects">;
  shortDescription: string;
  detailedDescription: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  previewImage: string;
  isSample?: boolean;
  featured?: boolean;
}

export type TimelineCategory =
  | "Education"
  | "Experience"
  | "Internship"
  | "Open Source"
  | "Achievement"
  | "Certification";

export interface TimelineItem {
  id: string;
  category: TimelineCategory;
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export interface AchievementItem {
  id: string;
  category:
    | "Coding Profile"
    | "Programming Contest"
    | "Hackathon"
    | "Certification"
    | "Open Source";
  title: string;
  subtitle: string;
  description: string;
  statusLabel: string;
  linkLabel: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface PortfolioConfig {
  profile: {
    name: string;
    brandMonogram: string;
    title: string;
    rotatingRoles: string[];
    heroHeadlinePrefix: string;
    heroSummary: string;
    availability: {
      isAvailable: boolean;
      text: string;
    };
    location: string;
    email: string;
    resumeUrl: string;
    resumeFileName: string;
    profileImage: string;
    aboutImage: string;
    profileImageAlt: string;
    socialLinks: SocialLink[];
  };
  navigation: {
    label: string;
    href: string;
  }[];
  about: {
    eyebrow: string;
    heading: string;
    personalIntro: string;
    education: string;
    technicalInterests: string;
    learningJourney: string;
    careerGoals: string;
    passion: string;
    quickFacts: {
      label: string;
      value: string;
    }[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    editableNotice: string;
    categories: SkillCategory[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    categories: ProjectCategory[];
    items: ProjectItem[];
  };
  github: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    username: string;
    openSourceHighlights: {
      title: string;
      description: string;
    }[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: TimelineItem[];
  };
  achievements: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: AchievementItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    responseExpectation: string;
    instagramOptionalEnabled: boolean;
  };
}

/**
 * Central portfolio configuration.
 * Update your personal info, social links, skills, projects, GitHub username,
 * experience timeline, achievements, and resume path here.
 */
export const portfolioConfig: PortfolioConfig = {
  profile: {
    name: "Sagar Gupta",
    brandMonogram: "SG",
    title: "Full Stack Developer | Software Engineer | Open Source Contributor",
    rotatingRoles: [
      "Full Stack Developer",
      "Software Engineer",
      "Open Source Contributor",
      "C++ & Problem Solver",
    ],
    heroHeadlinePrefix: "Hi, I'm",
    heroSummary:
      "I design and engineer fast, accessible, and resilient web applications — combining clean full-stack architecture with strong computer science fundamentals.",
    availability: {
      isAvailable: true,
      text: "Available for Software Engineering Roles & Collaboration",
    },
    location: "India (Remote & Relocation Ready)",
    email: "hello@sagargupta.me",
    resumeUrl: "/resume.pdf",
    resumeFileName: "Sagar_Gupta_Resume.pdf",
    profileImage: "/images/profile-avatar.svg",
    aboutImage: "/images/profile-avatar.svg",
    profileImageAlt: "Developer illustration for Sagar Gupta",
    socialLinks: [
      {
        label: "GitHub",
        href: "https://github.com/sagargupta6259",
        handle: "@sagargupta6259",
        platform: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/sagar-kr-gupta-075149415/",
        handle: "in/sagar-kr-gupta-075149415",
        platform: "linkedin",
      },
      {
        label: "Email",
        href: "mailto:hello@sagargupta.me",
        handle: "hello@sagargupta.me",
        platform: "email",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/devilsagar545/?hl=en",
        handle: "@devilsagar545",
        platform: "instagram",
      },
    ],
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "GitHub", href: "#github" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  about: {
    eyebrow: "01 / ABOUT ME",
    heading: "Engineering thoughtful software from fundamentals to production.",
    personalIntro:
      "I'm a computer science student and full-stack builder focused on turning complex ideas into crisp, dependable software. I care deeply about code clarity, responsive UI craft, and systems that feel effortless to use.",
    education:
      "Pursuing a Bachelor of Technology (B.Tech) in Computer Science & Engineering, building strong foundations in Data Structures, Algorithms, Operating Systems, and Database Management Systems.",
    technicalInterests:
      "Full-stack TypeScript web architecture (Next.js, React, Node.js), algorithmic problem solving in C++, developer tooling, and clean REST API design.",
    learningJourney:
      "Currently deepening my understanding of distributed backend patterns, PostgreSQL query optimization, automated testing, and modern accessibility standards.",
    careerGoals:
      "Seeking Software Engineer / Full Stack Developer internships and full-time opportunities where I can ship meaningful products alongside experienced engineers.",
    passion:
      "I love bridging design precision with engineering rigor — from tuning micro-interactions on the frontend to profiling time complexity under the hood.",
    quickFacts: [
      { label: "Degree Track", value: "B.Tech in Computer Science (Placeholder)" },
      { label: "Primary Stack", value: "Next.js, TypeScript, Node.js, C++" },
      { label: "Environment", value: "Linux, VS Code, Git & GitHub" },
      { label: "Focus", value: "Full-Stack Web & DSA" },
    ],
  },
  skills: {
    eyebrow: "02 / TECHNICAL SKILLS",
    heading: "A structured toolkit across systems, frontend, and backend.",
    subtitle:
      "Every technology listed below is centrally configured in src/data/portfolio.ts. No proficiency percentages or unverified expert badges are displayed unless explicitly confirmed.",
    editableNotice:
      "Editable Skill Matrix — Add, reorder, or attach verified proficiency labels in src/data/portfolio.ts",
    categories: [
      {
        id: "languages",
        title: "Programming Languages",
        description: "Core languages for problem solving, systems logic, and web applications.",
        accent: "cyan",
        skills: [
          { name: "C", iconKey: "c", focus: "Procedural" },
          { name: "C++", iconKey: "cpp", focus: "DSA & Systems" },
          { name: "Java", iconKey: "java", focus: "OOP" },
          { name: "Python", iconKey: "python", focus: "Scripting" },
          { name: "JavaScript", iconKey: "javascript", focus: "Web Runtime" },
          { name: "TypeScript", iconKey: "typescript", focus: "Type-Safe Web" },
        ],
      },
      {
        id: "frontend",
        title: "Frontend",
        description: "Modern component-driven interfaces, styling systems, and motion.",
        accent: "indigo",
        skills: [
          { name: "HTML", iconKey: "html", focus: "Semantic Markup" },
          { name: "CSS", iconKey: "css", focus: "Responsive Layout" },
          { name: "React.js", iconKey: "react", focus: "UI Components" },
          { name: "Next.js", iconKey: "nextjs", focus: "Full-Stack React" },
          { name: "Tailwind CSS", iconKey: "tailwind", focus: "Design Systems" },
        ],
      },
      {
        id: "backend",
        title: "Backend",
        description: "Server-side services, API contracts, and application logic.",
        accent: "emerald",
        skills: [
          { name: "Node.js", iconKey: "nodejs", focus: "Runtime" },
          { name: "Express.js", iconKey: "express", focus: "Web Server" },
          { name: "REST APIs", iconKey: "api", focus: "HTTP & JSON" },
        ],
      },
      {
        id: "tools",
        title: "Tools",
        description: "Daily engineering workflow, version control, and OS tooling.",
        accent: "violet",
        skills: [
          { name: "Git", iconKey: "git", focus: "Version Control" },
          { name: "GitHub", iconKey: "github", focus: "Collaboration" },
          { name: "VS Code", iconKey: "vscode", focus: "Editor" },
          { name: "Linux", iconKey: "linux", focus: "CLI & Shell" },
        ],
      },
    ],
  },
  projects: {
    eyebrow: "03 / FEATURED PROJECTS",
    heading: "Selected engineering work & sample builds.",
    subtitle:
      "Interactive sample projects demonstrating clean architecture across Web Development, C++ / DSA, Open Source, and Developer Tools. Replace URLs and entries in src/data/portfolio.ts.",
    categories: [
      "All Projects",
      "Web Development",
      "C++ / DSA",
      "Open Source",
      "Other Projects",
    ],
    items: [
      {
        id: "taskflow-workspace",
        title: "TaskFlow — Collaborative Issue & Sprint Board",
        category: "Web Development",
        shortDescription:
          "Full-stack Kanban & sprint planning web app featuring keyboard shortcuts, optimistic column transitions, and REST API persistence.",
        detailedDescription:
          "A sample full-stack task management platform built with Next.js, TypeScript, Tailwind CSS, and an Express/Node.js REST API layer. Designed around keyboard-first triage, clean state synchronization, and responsive mobile drawers.",
        highlights: [
          "Modular drag-and-filter issue board with priority & status tags",
          "RESTful Express.js endpoints with structured input validation",
          "Accessible keyboard navigation and reduced-motion friendly transitions",
        ],
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js"],
        githubUrl: "https://github.com/sagarkumargupta/taskflow-sample",
        demoUrl: "https://example.com/taskflow-demo",
        previewImage: "/images/projects/taskflow.svg",
        isSample: true,
        featured: true,
      },
      {
        id: "devpulse-portfolio",
        title: "DevPulse — Modular Portfolio & API Starter",
        category: "Web Development",
        shortDescription:
          "Config-driven developer showcase with live GitHub REST API telemetry, Framer Motion transitions, and validated contact delivery.",
        detailedDescription:
          "A dark-theme developer engineering showcase engineered with Next.js App Router, Tailwind CSS v4, and Framer Motion. Separates all personal data into a single typed config file for rapid customization.",
        highlights: [
          "Single-source TypeScript configuration for profile, skills, and projects",
          "Live GitHub API integration with graceful fallback handling",
          "Validated contact route supporting webhook or email provider hooks",
        ],
        technologies: ["React.js", "Next.js", "TypeScript", "Framer Motion", "REST APIs"],
        githubUrl: "https://github.com/sagarkumargupta/devpulse-sample",
        demoUrl: "https://example.com/devpulse-demo",
        previewImage: "/images/projects/devpulse.svg",
        isSample: true,
        featured: true,
      },
      {
        id: "graphlab-visualizer",
        title: "GraphLab — Interactive DSA & Pathfinding Visualizer",
        category: "C++ / DSA",
        shortDescription:
          "Interactive graph traversal and shortest-path explorer demonstrating BFS, DFS, Dijkstra, and A* step-by-step execution.",
        detailedDescription:
          "An educational algorithm visualization sandbox paired with clean C++ reference implementations. Allows stepping through visited nodes, frontier queues, and weighted edge relaxations visually.",
        highlights: [
          "Visualizes BFS, DFS, Dijkstra, and A* on customizable weighted grids",
          "Play, pause, step-forward, and maze-generation controls",
          "Paired with documented C++ reference implementations for each algorithm",
        ],
        technologies: ["C++", "TypeScript", "React.js", "HTML", "CSS"],
        githubUrl: "https://github.com/sagarkumargupta/graphlab-sample",
        demoUrl: "https://example.com/graphlab-demo",
        previewImage: "/images/projects/graphlab.svg",
        isSample: true,
        featured: true,
      },
      {
        id: "algovault-cpp",
        title: "AlgoVault — Modular C++ Data Structures Library",
        category: "C++ / DSA",
        shortDescription:
          "Clean, header-only C++ implementations of Segment Trees, Disjoint Set Union, Fenwick Trees, and Graph utilities with unit tests.",
        detailedDescription:
          "A structured C++ repository organized for algorithmic practice and interview preparation. Focuses on readable templates, edge-case coverage, and automated test verification on Linux.",
        highlights: [
          "Self-contained implementations of trees, heaps, tries, and DSU",
          "Shell test runner for compiling and verifying edge cases on Linux",
          "Documented time and space complexity notes inside each header",
        ],
        technologies: ["C++", "C", "Linux", "Git", "VS Code"],
        githubUrl: "https://github.com/sagarkumargupta/algovault-cpp-sample",
        demoUrl: "https://github.com/sagarkumargupta/algovault-cpp-sample",
        previewImage: "/images/projects/algovault.svg",
        isSample: true,
        featured: false,
      },
      {
        id: "openlint-cli",
        title: "OpenLint CLI — Repo Hygiene & Starter Checker",
        category: "Open Source",
        shortDescription:
          "Lightweight Node.js CLI template that audits open-source repositories for README, LICENSE, CONTRIBUTING, and CI config readiness.",
        detailedDescription:
          "A sample open-source developer utility built in TypeScript and Node.js to help maintainers bootstrap consistent repository standards with zero heavy dependencies.",
        highlights: [
          "Scans repository structure for community health files and scripts",
          "Generates starter templates for MIT/Apache licenses and PR checklists",
          "Clean CLI output formatted for local terminals and GitHub Actions",
        ],
        technologies: ["Node.js", "TypeScript", "JavaScript", "Git", "GitHub"],
        githubUrl: "https://github.com/sagarkumargupta/openlint-cli-sample",
        demoUrl: "https://example.com/openlint-demo",
        previewImage: "/images/projects/openlint.svg",
        isSample: true,
        featured: false,
      },
      {
        id: "snapnotes-kb",
        title: "SnapNotes — Keyboard-First Study & Code Snippets",
        category: "Other Projects",
        shortDescription:
          "Minimal dark-mode study notebook for organizing CS notes, shell commands, and syntax-highlighted snippets locally.",
        detailedDescription:
          "A lightweight personal productivity tool crafted for quick technical note-taking. Supports instant fuzzy tag filtering, local persistence, and Markdown export.",
        highlights: [
          "Command-palette style search across tags and code snippets",
          "Clean Markdown preview with copy-ready code blocks",
          "Responsive split-pane layout designed for desktop and tablet study",
        ],
        technologies: ["Python", "JavaScript", "Tailwind CSS", "REST APIs"],
        githubUrl: "https://github.com/sagarkumargupta/snapnotes-sample",
        demoUrl: "https://example.com/snapnotes-demo",
        previewImage: "/images/projects/snapnotes.svg",
        isSample: true,
        featured: false,
      },
    ],
  },
  github: {
    eyebrow: "04 / GITHUB & OPEN SOURCE",
    heading: "Live GitHub profile & public repository activity.",
    subtitle:
      "Powered by the official GitHub REST API with graceful fallback when unconfigured or rate-limited. Update github.username in src/data/portfolio.ts anytime.",
    username: "sagargupta6259",
    openSourceHighlights: [
      {
        title: "Clean Pull Requests & Documentation",
        description:
          "Focused on reproducible issue reports, clear commit hygiene, and readable developer documentation.",
      },
      {
        title: "Developer Tooling & Web Starters",
        description:
          "Sharing modular TypeScript, React, and C++ templates to help peers bootstrap projects faster.",
      },
      {
        title: "Continuous Public Learning",
        description:
          "Maintaining structured repositories for coursework, DSA implementations, and full-stack experiments.",
      },
    ],
  },
  experience: {
    eyebrow: "05 / EXPERIENCE & EDUCATION",
    heading: "Academic foundation, engineering practice & milestones.",
    subtitle:
      "Editable timeline covering education, internships, open-source work, and certifications. Replace placeholder details in src/data/portfolio.ts.",
    items: [
      {
        id: "edu-btech",
        category: "Education",
        title: "Bachelor of Technology (B.Tech) — Computer Science & Engineering",
        organization: "Your University / Institute Name (Placeholder)",
        period: "2024 – 2028 (Editable)",
        location: "India",
        description:
          "Core coursework in Data Structures & Algorithms, Object-Oriented Programming, Computer Organization, Operating Systems, and Database Management Systems.",
        tags: ["C++", "Java", "DSA", "OS", "DBMS"],
        isPlaceholder: true,
      },
      {
        id: "exp-fullstack-projects",
        category: "Experience",
        title: "Independent Full-Stack & Systems Builder",
        organization: "Personal Engineering Lab",
        period: "2025 – Present",
        location: "Remote",
        description:
          "Designing and shipping full-stack Next.js, TypeScript, and Node.js applications with REST APIs, accessible component architectures, and clean responsive design.",
        tags: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
        isPlaceholder: false,
      },
      {
        id: "intern-placeholder",
        category: "Internship",
        title: "Software Engineering Intern (Placeholder)",
        organization: "Company / Startup Name",
        period: "Summer 2026 (Add Dates)",
        location: "Remote / Hybrid",
        description:
          "Placeholder entry ready for your internship details — add responsibilities, stack used, and verified deliverables once completed.",
        tags: ["React.js", "Express.js", "REST APIs", "Git"],
        isPlaceholder: true,
      },
      {
        id: "oss-contributor",
        category: "Open Source",
        title: "Open Source Contributor & Maintainer",
        organization: "GitHub Community Repositories",
        period: "Ongoing",
        location: "GitHub",
        description:
          "Contributing documentation improvements, UI refinements, bug fixes, and starter utilities while practicing collaborative Git workflows and code reviews.",
        tags: ["Git", "GitHub", "TypeScript", "Linux"],
        isPlaceholder: true,
      },
      {
        id: "cert-placeholder",
        category: "Certification",
        title: "Web Development & CS Foundations Certifications (Placeholder)",
        organization: "Verified Issuing Platform",
        period: "Add Completion Year",
        location: "Online",
        description:
          "Reserve this slot for verified certificates (e.g., Full-Stack Web Engineering, Algorithms, or Cloud Fundamentals) with credential links.",
        tags: ["HTML", "CSS", "JavaScript", "Python"],
        isPlaceholder: true,
      },
    ],
  },
  achievements: {
    eyebrow: "06 / ACHIEVEMENTS & PROFILES",
    heading: "Coding profiles, contests, hackathons & credentials.",
    subtitle:
      "Honest placeholders are shown where personal ranks or certificates have not yet been supplied — customize every card in src/data/portfolio.ts.",
    items: [
      {
        id: "ach-coding-profiles",
        category: "Coding Profile",
        title: "Competitive Programming & DSA Profiles",
        subtitle: "LeetCode • Codeforces • CodeChef (Placeholder)",
        description:
          "Connect your active problem-solving handles and verified solved counts or contest ratings without guesswork.",
        statusLabel: "Add Your Handles",
        linkLabel: "Configure Profile",
        href: "#contact",
        isPlaceholder: true,
      },
      {
        id: "ach-contests",
        category: "Programming Contest",
        title: "Algorithmic Contests & Weekly Rounds",
        subtitle: "ICPC / College Coding Contests (Placeholder)",
        description:
          "Showcase your verified contest rankings, top percentile finishes, or university programming league placements.",
        statusLabel: "Placeholder Entry",
        linkLabel: "Update Details",
        href: "#experience",
        isPlaceholder: true,
      },
      {
        id: "ach-hackathons",
        category: "Hackathon",
        title: "Hackathons & Rapid Product Sprints",
        subtitle: "24–48 Hour Team Builds (Placeholder)",
        description:
          "Highlight hackathon prototypes, finalist awards, and demo repositories built under tight deadlines.",
        statusLabel: "Add Hackathon Project",
        linkLabel: "View Sample Builds",
        href: "#projects",
        isPlaceholder: true,
      },
      {
        id: "ach-certifications",
        category: "Certification",
        title: "Technical Certifications & Coursework",
        subtitle: "CS & Full-Stack Credentials (Placeholder)",
        description:
          "List verified certificates with credential IDs and issuer URLs across web development, databases, or Linux.",
        statusLabel: "Ready for Credentials",
        linkLabel: "See Timeline",
        href: "#experience",
        isPlaceholder: true,
      },
      {
        id: "ach-opensource",
        category: "Open Source",
        title: "Open Source Pull Requests & Community",
        subtitle: "GitHub Public Contributions",
        description:
          "Merged PRs, issue triage, documentation fixes, and public repositories tracked directly via GitHub.",
        statusLabel: "Live via GitHub",
        linkLabel: "Explore GitHub Section",
        href: "#github",
        isPlaceholder: false,
      },
    ],
  },
  contact: {
    eyebrow: "07 / CONTACT",
    heading: "Let's Work Together",
    subtitle:
      "Whether you're hiring for a software engineering role, building an ambitious startup product, or collaborating on open source — I'd love to hear from you.",
    responseExpectation: "Typically responds within 24–48 hours.",
    instagramOptionalEnabled: true,
  },
};
