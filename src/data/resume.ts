export type ProjectCategory = "Full Stack" | "Academic / SIH";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  bullets: string[];
  stack: string[];
  imageSrc?: string;
  githubUrl: string;
  liveUrl: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  fullWidth?: boolean;
}

export interface EducationItem {
  degree: string;
  field?: string;
  institution: string;
  period: string;
  badge: string;
}

export const resumeData = {
  profile: {
    name: "Aniket Bhoyar",
    firstName: "ANIKET",
    lastName: "BHOYAR.",
    initials: "AB",
    handle: "Aniketbhoyar",
    title: "B.Tech Computer Science & Engineering (Final Year)",
    availability: "Open to opportunities",
    location: "Amravati, India",
    university: "G H Raisoni University, Amravati",
    email: "aniketbhoyar.tech@gmail.com",
    photoSrc: "/profile.jpg",
    showPhoto: true,
  },
  resume: {
    fileSrc: "/resume.pdf",
    showResume: true,
  },
  social: {
    github: {
      url: "https://github.com/Bhoyarpatil",
      handle: "@Bhoyarpatil",
      label: "GitHub",
    },
    linkedin: {
      url: "https://www.linkedin.com/in/aniket-bhoyar-0774652b9/",
      handle: "aniket-bhoyar-0774652b9",
      label: "LinkedIn",
    },
    email: {
      url: "mailto:aniketbhoyar.tech@gmail.com",
      gmailComposeUrl:
        "https://mail.google.com/mail/?view=cm&fs=1&to=aniketbhoyar.tech@gmail.com&su=Hello%20Aniket",
      handle: "aniketbhoyar.tech@gmail.com",
      label: "Email",
    },
  },
  hero: {
    roles: [
      "MERN Stack Developer",
      "Full-Stack Developer",
      "React Developer",
      "Backend with Node.js",
    ],
    summary:
      "Final-year B.Tech CSE student with hands-on full-stack experience in React.js, Node.js, Express.js and MongoDB. Built projects in placement management, adaptive learning, budget allocation and academic authenticity. Strong in DSA, OOP, DBMS, REST APIs and Git.",
    techPills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "FastAPI",
      "PostgreSQL",
    ],
    stats: [
      {
        value: 4,
        suffix: "",
        title: "Projects",
        subtitle: "Built & Documented",
        isNumeric: true,
      },
      {
        value: 0,
        suffix: "",
        title: "Final Year",
        subtitle: "B.Tech CSE",
        isNumeric: false,
      },
      {
        value: 0,
        suffix: "",
        title: "MERN Stack",
        subtitle: "Core Focus",
        isNumeric: false,
      },
    ],
  },
  about: {
    eyebrow: "ABOUT ME",
    heading: "Profile & Summary",
    summary:
      "Final-year B.Tech CSE student with hands-on full-stack experience in React.js, Node.js, Express.js and MongoDB. Built projects in placement management, adaptive learning, budget allocation and academic authenticity. Strong in DSA, OOP, DBMS, REST APIs and Git.",
    infoCards: [
      {
        label: "Education",
        value: "B.Tech CSE (Final Year)",
        icon: "graduation" as const,
      },
      {
        label: "University",
        value: "G H Raisoni University, Amravati",
        icon: "building" as const,
      },
      {
        label: "Primary Stack",
        value: "MERN Stack & FastAPI",
        icon: "layers" as const,
      },
      {
        label: "Email",
        value: "aniketbhoyar.tech@gmail.com",
        icon: "mail" as const,
      },
    ],
  },
  skills: {
    eyebrow: "TECHNICAL ARSENAL",
    heading: "Skills & Technologies",
    cloudSkills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "FastAPI",
      "JavaScript",
      "Python",
      "Tailwind CSS",
      "Vite",
      "REST APIs",
      "Docker",
      "Git",
      "GitHub",
      "Flutter",
      "HTML",
      "CSS",
      "DSA",
      "OOP",
      "DBMS",
    ],
    marqueeSkills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "FastAPI",
      "JavaScript",
      "Python",
      "Tailwind CSS",
      "Vite",
      "Docker",
      "Git",
      "Flutter",
      "REST APIs",
      "DSA",
      "OOP",
      "DBMS",
    ],
    categories: [
      {
        title: "Languages",
        skills: ["JavaScript", "Python", "HTML", "CSS"],
      },
      {
        title: "Frontend",
        skills: ["React.js", "Tailwind CSS", "Vite", "Responsive Web Design"],
      },
      {
        title: "Backend",
        skills: ["Node.js", "Express.js", "REST APIs", "FastAPI"],
      },
      {
        title: "Database",
        skills: ["MongoDB", "PostgreSQL"],
      },
      {
        title: "Tools and DevOps",
        skills: ["Git", "GitHub", "Docker", "npm"],
      },
      {
        title: "Mobile",
        skills: ["Flutter"],
      },
      {
        title: "Core CS",
        skills: [
          "Data Structures & Algorithms",
          "OOP",
          "DBMS",
          "Computer Networks",
          "Computer Architecture",
        ],
        fullWidth: true,
      },
    ] satisfies SkillCategory[],
  },
  projects: {
    eyebrow: "SELECTED WORK",
    heading: "Featured Projects",
    filters: ["All", "Full Stack", "Academic / SIH"] as const,
    items: [
      {
        id: "studypilot",
        title: "StudyPilot",
        subtitle: "Adaptive Learning Platform",
        category: "Full Stack",
        description:
          "An adaptive learning platform engineered for personalized student learning rather than a conventional LMS.",
        bullets: [
          "Built an adaptive learning platform for personalized student learning, not a conventional LMS.",
          "Designed modular architecture for study plans, sessions, progress and milestones.",
          "Implemented backend foundations using Node.js, Express.js and Prisma.",
        ],
        stack: ["React.js", "Node.js", "Express.js", "Prisma", "MongoDB"],
        imageSrc: "",
        githubUrl: "",
        liveUrl: "",
      },
      {
        id: "placemate",
        title: "PlaceMate",
        subtitle: "Campus Placement Management System",
        category: "Full Stack",
        description:
          "A full-stack campus placement platform uniting students, recruiters, and placement administrators.",
        bullets: [
          "Developed a full-stack platform connecting students, recruiters and administrators.",
          "Implemented authentication, dashboards and CRUD for job postings and applications.",
        ],
        stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
        imageSrc: "",
        githubUrl: "",
        liveUrl: "",
      },
      {
        id: "smart-budget-allocation",
        title: "Smart Budget Allocation System",
        subtitle: "Budget Allocation & Management",
        category: "Full Stack",
        description:
          "A structured digital solution focused on transparent budget allocation and management.",
        bullets: [
          "Designed a digital solution for structured budget allocation and management.",
        ],
        stack: ["React.js", "Node.js"],
        imageSrc: "",
        githubUrl: "",
        liveUrl: "",
      },
      {
        id: "authenticity-validator",
        title: "Authenticity Validator for Academia",
        subtitle: "Smart India Hackathon Concept",
        category: "Academic / SIH",
        description:
          "A Smart India Hackathon concept designed to verify the authenticity of academic content and information.",
        bullets: [
          "Developed the concept of a system to verify the authenticity of academic content and information.",
          "Worked on concept, functional requirements and technical approach in the Smart India Hackathon.",
        ],
        stack: ["HTML", "CSS", "JavaScript", "Python", "FastAPI"],
        imageSrc: "",
        githubUrl: "",
        liveUrl: "",
      },
    ] satisfies ProjectItem[],
  },
  education: {
    eyebrow: "EDUCATION",
    heading: "Academic Background",
    items: [
      {
        degree: "B.Tech",
        field: "Computer Science & Engineering",
        institution: "G H Raisoni University, Amravati",
        period: "Final Year",
        badge: "CGPA: 7.62",
      },
      {
        degree: "Higher Secondary",
        institution: "Higher Secondary Education",
        period: "2023",
        badge: "Completed in 2023",
      },
      {
        degree: "Secondary",
        institution: "Secondary Education",
        period: "2020",
        badge: "Completed in 2020",
      },
    ] satisfies EducationItem[],
  },
  contact: {
    eyebrow: "GET IN TOUCH",
    heading: "Let's Connect",
    availabilityTitle: "Open to opportunities",
    availabilityDescription:
      "Currently looking for full-stack / MERN developer roles, internships, and collaborative engineering projects.",
    footerBio:
      "Final-year B.Tech CSE student building reliable full-stack web applications with React, Node.js, and modern backend architectures.",
  },
  navigation: [
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
};
