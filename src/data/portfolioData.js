// ============================================================
// Portfolio Data — single source of truth for all content
// Update this file to change any text or links in the portfolio
// ============================================================

export const personal = {
  name: "Palak Verma",
  title: "Computer Science & Engineering Student | Full-Stack Developer",
  tagline:
    "Computer Science & Engineering Student building practical software and full-stack experiences.",
  about: `I'm Palak Verma, a Bachelor of Technology student in Computer Science and Engineering at ABES Engineering College, Ghaziabad. I'm passionate about building real-world software through full-stack development, combining my interest in React, Flask, Node.js, Python, Java, SQL, APIs, and databases to create end-to-end solutions.

My hands-on project experience includes Gitlytics — a full-stack web application that integrates GitHub OAuth, REST APIs, and asynchronous task processing — and Simple Paintball, a Minecraft plugin published to the community with 2K+ downloads and a 4.5/5-star rating.

Beyond projects, I secured 4th position in the GUVI Hackathon for developing a Resume Skill Extractor, and I continuously sharpen my problem-solving skills by solving 100+ coding challenges across LeetCode, CodeChef, and HackerRank.

I'm actively looking for opportunities to grow as a developer, contribute to meaningful software projects, and continue learning at the intersection of software engineering and full-stack development.`,
  linkedin: "https://www.linkedin.com/in/palak-verma-177978422/",
  github: "https://github.com/palakverma6007-arch",
};

export const skills = [
  {
    category: "Languages",
    items: ["Java", "Python", "C", "C++", "SQL", "JavaScript", "HTML/CSS"],
  },
  {
    category: "Frameworks",
    items: ["React", "Node.js", "Flask", "JUnit", "WordPress", "FastAPI"],
  },
  {
    category: "Developer Tools",
    items: [
      "Git",
      "Google Cloud Platform",
      "VS Code",
      "Visual Studio",
      "PyCharm",
      "Eclipse",
    ],
  },
  {
    category: "Libraries",
    items: ["pandas", "NumPy", "Matplotlib"],
  },
];

export const projects = [
  {
    id: "gitlytics",
    title: "Gitlytics",
    featured: true,
    shortDescription:
      "A full-stack web application that visualizes GitHub repository analytics — collaboration, activity, and contributor insights — using OAuth, REST APIs, and asynchronous task processing.",
    technologies: ["Python", "Flask", "React", "PostgreSQL", "Docker", "Celery", "Redis"],
    features: [
      "GitHub OAuth integration for secure repository access",
      "REST API backend built with Flask",
      "React frontend with interactive data visualizations",
      "Asynchronous task processing with Celery & Redis",
      "Collaboration and contribution analytics dashboards",
      "Containerized with Docker for consistent deployment",
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "simple-paintball",
    title: "Simple Paintball",
    featured: false,
    shortDescription:
      "A feature-rich Minecraft server plugin built in Java, published publicly with 2K+ downloads and a 4.5/5-star rating — developed with continuous delivery practices.",
    technologies: ["Java", "Spigot API", "Maven", "TravisCI", "Git"],
    features: [
      "Minecraft server plugin using the Spigot API",
      "Published on plugin distribution platforms",
      "2K+ downloads with 4.5/5-star community rating",
      "Continuous delivery pipeline via TravisCI on new releases",
      "Community-driven feature development from server admin feedback",
    ],
    githubUrl: null,
    liveUrl: null,
  },
];

export const achievements = [
  {
    stat: "4th",
    label: "GUVI Hackathon Position",
    description:
      "Secured 4th position in the GUVI Hackathon by developing a Resume Skill Extractor.",
    icon: "trophy",
  },
  {
    stat: "100+",
    label: "Coding Problems Solved",
    description:
      "Solved 100+ coding challenges across LeetCode, CodeChef, and HackerRank.",
    icon: "code",
  },
  {
    stat: "2K+",
    label: "Simple Paintball Downloads",
    description:
      "Simple Paintball Minecraft plugin has been downloaded 2,000+ times by the community.",
    icon: "download",
  },
  {
    stat: "4.5/5",
    label: "Simple Paintball Rating",
    description:
      "Plugin achieved an average 4.5 out of 5-star community rating.",
    icon: "star",
  },
];

export const certifications = [
  {
    title: "30-Days SQL Micro Course",
    issuer: "Online Platform",
    date: "May 2025",
    icon: "database",
  },
  {
    title: "Problem Solving (Basic)",
    issuer: "HackerRank",
    date: "",
    icon: "puzzle",
  },
  {
    title: "JavaScript Certification",
    issuer: "HackerRank",
    date: "",
    icon: "js",
  },
  {
    title: "Workshop on AI for Business & Design Thinking",
    issuer: "Workshop",
    date: "June 13",
    icon: "ai",
  },
];

export const education = [
  {
    degree: "Bachelor of Technology — Computer Science and Engineering",
    institution: "ABES Engineering College",
    location: "Ghaziabad, Uttar Pradesh, India",
    duration: "2025 – 2029",
    current: true,
  },
  {
    degree: "Intermediate",
    institution: "Mount Litera Zee School",
    location: "Ghazipur, Uttar Pradesh, India",
    duration: "2023 – 2024",
    current: false,
  },
  {
    degree: "High School",
    institution: "Shah Faiz Public School",
    location: "Ghazipur, Uttar Pradesh, India",
    duration: "2021 – 2022",
    current: false,
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
