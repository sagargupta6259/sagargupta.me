export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "instagram" | "email" | "x";
}

export interface SkillItem {
  name: string;
  iconKey: string;
  focus?: string;
  proficiency?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: "pink" | "rose" | "fuchsia" | "blush";
  skills: SkillItem[];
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
  external?: boolean;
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
    phone: string;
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
 * Central portfolio configuration for Sagar Gupta.
 * Edit personal details, social links, skills, timeline, and coding profiles here.
 */
export const portfolioConfig: PortfolioConfig = {
  profile: {
    name: "Sagar Gupta",
    brandMonogram: "SG",
    title: "Software Developer Intern | CSE (AI & ML) | Full Stack Developer",
    rotatingRoles: [
      "Full Stack Developer",
      "AI & ML Engineering Student",
      "Software Developer Intern",
      "Competitive Programmer",
    ],
    heroHeadlinePrefix: "Hi, I'm",
    heroSummary:
      "Computer Science & Engineering (AI & ML) student at Mirai School of Technology and Software Engineer Intern at Yuga Yatra Retail — building AI-powered and full-stack web applications.",
    availability: {
      isAvailable: true,
      text: "Open to Software Developer & SDE Internship Opportunities",
    },
    location: "Delhi NCR, India",
    email: "sg6259151@gmail.com",
    phone: "+91 7903213470",
    resumeUrl: "/resume.pdf",
    resumeFileName: "Sagar_Gupta_Resume.pdf",
    profileImage: "/images/sagar-profile.jpg",
    aboutImage: "/images/sagar-profile.jpg",
    profileImageAlt: "Portrait of Sagar Gupta",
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
        href: "mailto:sg6259151@gmail.com",
        handle: "sg6259151@gmail.com",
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
    { label: "GitHub", href: "#github" },
    { label: "Experience", href: "#experience" },
    { label: "Profiles", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],
  about: {
    eyebrow: "01 / ABOUT ME",
    heading: "Building practical AI & web software with strong CS fundamentals.",
    personalIntro:
      "I'm Sagar Gupta, a Computer Science and Engineering student specializing in Artificial Intelligence & Machine Learning at Mirai School of Technology, based in Delhi NCR, India.",
    education:
      "Pursuing B.Tech in Computer Science & Engineering (AI & ML) at Mirai School of Technology (Expected Graduation: 2029), focusing on programming, algorithms, and software engineering.",
    technicalInterests:
      "Artificial Intelligence, Machine Learning, Full-Stack Web Development, AI-powered applications like SAATHI AI, and algorithmic problem solving across CodeChef, Codeforces, and LeetCode.",
    learningJourney:
      "Gaining hands-on exposure to AI technologies, full-stack development, and live client-based applications as a Software Engineer Intern at Yuga Yatra Retail (OPC) Pvt. Ltd.",
    careerGoals:
      "Seeking Software Developer and SDE internship opportunities where I can contribute to impactful, production-grade products and grow alongside strong engineering teams.",
    passion:
      "Passionate about participating in hackathons (Google I/O Extended, TechSprint, ByteBuilt 1.0) and turning ideas into real, usable software.",
    quickFacts: [
      {
        label: "Education",
        value: "B.Tech CSE (AI & ML) • Mirai School of Technology (2029)",
      },
      {
        label: "Current Role",
        value: "Software Engineer Intern • Yuga Yatra Retail (OPC) Pvt. Ltd.",
      },
      {
        label: "Location",
        value: "Delhi NCR, India",
      },
      {
        label: "Coding Profiles",
        value: "CodeChef • Codeforces • LeetCode • GitHub",
      },
    ],
  },
  skills: {
    eyebrow: "02 / TECHNICAL SKILLS",
    heading: "A structured toolkit across languages, web & engineering tools.",
    subtitle:
      "All skills are centrally configured in src/data/portfolio.ts. No unverified proficiency percentages or expert claims are shown.",
    editableNotice:
      "Editable Skill Matrix — Customize technologies anytime in src/data/portfolio.ts",
    categories: [
      {
        id: "languages",
        title: "Programming Languages",
        description: "Core languages for problem solving, AI/ML, and software development.",
        accent: "pink",
        skills: [
          { name: "Python", iconKey: "python", focus: "AI & Scripting" },
          { name: "Java", iconKey: "java", focus: "OOP & DSA" },
          { name: "C", iconKey: "c", focus: "Foundations" },
          { name: "C++", iconKey: "cpp", focus: "Competitive DSA" },
          { name: "JavaScript", iconKey: "javascript", focus: "Web Runtime" },
          { name: "TypeScript", iconKey: "typescript", focus: "Type-Safe Web" },
        ],
      },
      {
        id: "frontend",
        title: "Frontend",
        description: "Modern component-driven interfaces, styling systems, and motion.",
        accent: "rose",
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
        title: "Backend & AI Interests",
        description: "Server-side services, API contracts, and AI-powered systems.",
        accent: "fuchsia",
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
        accent: "blush",
        skills: [
          { name: "Git", iconKey: "git", focus: "Version Control" },
          { name: "GitHub", iconKey: "github", focus: "Collaboration" },
          { name: "VS Code", iconKey: "vscode", focus: "Editor" },
          { name: "Linux", iconKey: "linux", focus: "CLI & Shell" },
        ],
      },
    ],
  },
  github: {
    eyebrow: "03 / GITHUB & OPEN SOURCE",
    heading: "Live GitHub profile & public repository activity.",
    subtitle:
      "Synced directly with the official GitHub REST API for @sagargupta6259, with graceful fallback if rate-limited.",
    username: "sagargupta6259",
    openSourceHighlights: [
      {
        title: "SAATHI AI — Scholarship Assistant",
        description:
          "AI-focused project designed to help students discover scholarship information and application guidance.",
      },
      {
        title: "SubmitSafe",
        description:
          "Software project featured in portfolio — expanding documentation, stack details, and live repository links.",
      },
      {
        title: "Public Repositories & Practice",
        description:
          "Sharing coursework, DSA solutions, AI experiments, and full-stack web applications on GitHub.",
      },
    ],
  },
  experience: {
    eyebrow: "04 / EXPERIENCE & EDUCATION",
    heading: "Academic journey, internship & milestone timeline.",
    subtitle:
      "Sourced directly from your resume and configurable anytime in src/data/portfolio.ts.",
    items: [
      {
        id: "intern-yuga-yatra",
        category: "Internship",
        title: "Software Engineer Intern",
        organization: "Yuga Yatra Retail (OPC) Pvt. Ltd.",
        period: "Current",
        location: "India",
        description:
          "Gaining hands-on exposure to AI technologies, full-stack web development, and live client-based applications.",
        tags: ["AI Technologies", "Full-Stack", "Client Applications"],
        isPlaceholder: false,
      },
      {
        id: "edu-mirai",
        category: "Education",
        title: "B.Tech — Computer Science & Engineering (AI & ML)",
        organization: "Mirai School of Technology",
        period: "Expected Graduation: 2029",
        location: "Delhi NCR, India",
        description:
          "Specializing in Artificial Intelligence & Machine Learning while building strong foundations in Python, Java, Web Development, and Data Structures.",
        tags: ["AI & ML", "Python", "Java", "HTML", "CSS"],
        isPlaceholder: false,
      },
      {
        id: "proj-saathi-ai",
        category: "Experience",
        title: "SAATHI AI — AI-Powered Scholarship Assistant",
        organization: "Featured Project",
        period: "Project",
        location: "AI / Web",
        description:
          "AI-focused project intended to help students explore scholarship information and application guidance.",
        tags: ["AI", "Student Guidance", "Web App"],
        isPlaceholder: false,
      },
      {
        id: "proj-submitsafe",
        category: "Experience",
        title: "SubmitSafe",
        organization: "Portfolio Project",
        period: "Project",
        location: "Software Development",
        description:
          "Software development project included in portfolio — ready for expanded architecture notes and live links.",
        tags: ["Software Development", "Web"],
        isPlaceholder: false,
      },
      {
        id: "hackathons-events",
        category: "Achievement",
        title: "Hackathons & Developer Events",
        organization: "Google I/O Extended • TechSprint • ByteBuilt 1.0",
        period: "Events",
        location: "Delhi NCR / India",
        description:
          "Participated in Google I/O Extended hackathon, TechSprint, and ByteBuilt 1.0 to collaborate and build under rapid hackathon timelines.",
        tags: ["Google I/O Extended", "TechSprint", "ByteBuilt 1.0"],
        isPlaceholder: false,
      },
    ],
  },
  achievements: {
    eyebrow: "05 / CODING PROFILES & HACKATHONS",
    heading: "Competitive programming profiles, hackathons & GitHub.",
    subtitle:
      "Direct links to your verified CodeChef, Codeforces, LeetCode, and GitHub accounts — without fabricated ratings or unverified stats.",
    items: [
      {
        id: "profile-codechef",
        category: "Coding Profile",
        title: "CodeChef",
        subtitle: "@sagar_gupta454",
        description:
          "Competitive programming practice, algorithmic problem solving, and contest participation on CodeChef.",
        statusLabel: "Active Profile",
        linkLabel: "Open CodeChef Profile",
        href: "https://www.codechef.com/users/sagar_gupta454",
        external: true,
        isPlaceholder: false,
      },
      {
        id: "profile-codeforces",
        category: "Programming Contest",
        title: "Codeforces",
        subtitle: "@sg6259151",
        description:
          "Algorithmic rounds, math, and data structures practice on Codeforces.",
        statusLabel: "Active Profile",
        linkLabel: "Open Codeforces Profile",
        href: "https://codeforces.com/profile/sg6259151",
        external: true,
        isPlaceholder: false,
      },
      {
        id: "profile-leetcode",
        category: "Coding Profile",
        title: "LeetCode",
        subtitle: "@sagargupta545",
        description:
          "Data Structures & Algorithms interview preparation and daily coding problems on LeetCode.",
        statusLabel: "Active Profile",
        linkLabel: "Open LeetCode Profile",
        href: "https://leetcode.com/u/sagargupta545/",
        external: true,
        isPlaceholder: false,
      },
      {
        id: "ach-hackathons",
        category: "Hackathon",
        title: "Hackathons & Developer Events",
        subtitle: "Google I/O Extended • TechSprint • ByteBuilt 1.0",
        description:
          "Hands-on collaborative building at Google I/O Extended hackathon, TechSprint, and ByteBuilt 1.0.",
        statusLabel: "Participated",
        linkLabel: "View Timeline",
        href: "#experience",
        external: false,
        isPlaceholder: false,
      },
      {
        id: "ach-github",
        category: "Open Source",
        title: "GitHub Public Repositories",
        subtitle: "@sagargupta6259",
        description:
          "Public projects, AI/ML coursework, and web engineering repositories synced live from GitHub.",
        statusLabel: "Live via GitHub",
        linkLabel: "Explore GitHub Section",
        href: "#github",
        external: false,
        isPlaceholder: false,
      },
    ],
  },
  contact: {
    eyebrow: "06 / CONTACT",
    heading: "Let's Work Together",
    subtitle:
      "Open to Software Developer / SDE internships, AI & full-stack collaborations, and technical conversations.",
    responseExpectation: "Delhi NCR, India • Typically responds within 24–48 hours.",
    instagramOptionalEnabled: true,
  },
};
