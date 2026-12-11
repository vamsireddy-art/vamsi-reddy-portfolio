export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  liveUrl: string;
  githubUrl: string | null;
  techStack: string[];
  features: string[];
  accentColor: string;
  previewTheme: "workzy" | "punarnova" | "fintrack";
}

export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  verificationUrl?: string;
}

export interface EducationItem {
  id: string;
  level: string;
  institution: string;
  degree: string;
  duration: string;
  score: string;
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
  iconName: "brain" | "sparkles" | "target" | "users";
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: "code" | "layout" | "server" | "database" | "cpu" | "wrench";
  items: string[];
}

export const PORTFOLIO_CONFIG = {
  brand: {
    logo: "VMR.",
    fullName: "Karri Mohan Vamsi Reddy",
    shortName: "Vamsi Reddy",
    roleTagline: "Full-Stack Developer | Computer Science Engineering Student | Python Developer",
    heroRoleTagline: "Full-Stack Developer | CSE Student | Python Developer",
  },
  profileImage: {
    src: "/images/profile.jpg",
    alt: "Karri Mohan Vamsi Reddy — Full-Stack & Python Developer",
  },
  personal: {
    greeting: "HELLO, I'M",
    firstName: "Karri Mohan",
    lastName: "Vamsi Reddy",
    headline: "Building Digital Experiences That Solve Real-World Problems.",
    supportingDescription:
      "I build modern web applications, intelligent features, and practical software solutions using full-stack technologies and programming.",
    rotatingRoles: [
      "Full-Stack Developer",
      "Python Developer",
      "Problem Solver",
      "Software Developer",
    ],
    introduction:
      "I am a Computer Science Engineering student passionate about building innovative digital products and scalable web applications. I enjoy transforming real-world problems into practical solutions using modern web technologies, Python, databases, and AI-powered features. I continuously explore emerging technologies and focus on developing applications that combine functionality, usability, and performance.",
    location: "Tanuku, Andhra Pradesh, India",
    email: "mohanvamsireddykarri@gmail.com",
    phone: "+91 8008343494",
    resume: {
      publicPath: "/resume.pdf",
      downloadFilename: "Karri-Mohan-Vamsi-Reddy-Resume.pdf",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com/in/mohan-vamsi-reddy-karri-236b11322/",
    github: "https://github.com/vamsireddy-art",
  },
  navigation: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Certifications", href: "#certifications", id: "certifications" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],
  about: {
    heading: "About Me",
    subheading: "A little about my journey.",
    paragraphs: [
      "I am a Computer Science Engineering student at Aditya University with a strong interest in software development, full-stack engineering, and AI-driven applications.",
      "My technical foundation includes C, C++, Java, Python, JavaScript, React.js, Next.js, Node.js, Express.js, and database technologies.",
      "I enjoy developing practical applications that solve real-world problems, from service discovery platforms to student marketplaces and business finance applications.",
      "I have also gained practical industry exposure through a two-month Technical Hub internship and collaborative hackathon participation.",
      "I believe in continuous learning, experimenting with emerging technologies, and turning ideas into functional products.",
    ],
    pillars: [
      {
        number: "01",
        title: "Development",
        description: "Building responsive and functional web applications.",
      },
      {
        number: "02",
        title: "Problem Solving",
        description: "Breaking complex challenges into practical solutions.",
      },
      {
        number: "03",
        title: "Continuous Learning",
        description: "Exploring modern frameworks, tools, and emerging technologies.",
      },
    ],
  },
  skills: [
    {
      id: "languages",
      title: "Programming Languages",
      iconName: "code",
      items: ["C", "C++", "Java", "Python"],
    },
    {
      id: "frontend",
      title: "Frontend Development",
      iconName: "layout",
      items: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
    },
    {
      id: "backend",
      title: "Backend Development",
      iconName: "server",
      items: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      id: "databases",
      title: "Databases",
      iconName: "database",
      items: ["MongoDB", "MySQL", "Supabase"],
    },
    {
      id: "fundamentals",
      title: "Computer Science Fundamentals",
      iconName: "cpu",
      items: [
        "Data Structures",
        "Database Management Systems",
        "Operating Systems",
        "Object-Oriented Programming",
      ],
    },
    {
      id: "tools",
      title: "Developer Tools",
      iconName: "wrench",
      items: ["Git", "GitHub", "VS Code", "Google Cloud", "Power BI", "Microsoft Excel"],
    },
  ] satisfies SkillCategory[],
  projects: [
    {
      id: "workzy",
      number: "01",
      title: "WORKZY",
      subtitle: "Smart Service Finder",
      description:
        "WORKZY is a full-stack service discovery platform designed to help users discover relevant services through an intuitive interface and AI-powered chatbot.",
      liveUrl: "https://smart-service-finder-g36f.vercel.app/",
      githubUrl: "https://github.com/harshavardhan2025/Smart-Service-Finder",
      techStack: [
        "MERN Stack",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "AI Chatbot",
        "REST APIs",
      ],
      features: [
        "AI-powered chatbot",
        "Service discovery",
        "Responsive user interface",
        "REST API integration",
        "MongoDB database management",
        "Full-stack architecture",
      ],
      accentColor: "#8B5CF6",
      previewTheme: "workzy",
    },
    {
      id: "punarnova",
      number: "02",
      title: "PunarNova",
      subtitle: "Student Reuse Marketplace",
      description:
        "PunarNova is a student-focused reuse marketplace that enables users to buy and sell pre-owned products through a digital platform. The application focuses on product discovery, secure authentication, and database-driven marketplace functionality.",
      liveUrl: "https://punarnova.vercel.app/",
      githubUrl: "https://github.com/vamsireddy-art/PUNARNOVA",
      techStack: ["Next.js", "React.js", "Supabase", "JavaScript"],
      features: [
        "Student-focused marketplace",
        "Buying and selling pre-owned products",
        "Secure authentication",
        "Product listings",
        "Database integration",
        "Responsive application interface",
      ],
      accentColor: "#10B981",
      previewTheme: "punarnova",
    },
    {
      id: "fintrack",
      number: "03",
      title: "FinTrack",
      subtitle: "Business Finance Application",
      description:
        "FinTrack is a business-oriented web application focused on financial tracking and management, helping track collections, manage customers, and monitor business growth.",
      liveUrl: "https://fintrack-k10c.onrender.com/",
      githubUrl: "https://github.com/vamsireddy-art/fintrack",
      techStack: ["React", "JavaScript", "Web Application", "Google Auth"],
      features: [
        "Business-focused application",
        "Financial tracking and management",
        "Practical web application development",
      ],
      accentColor: "#38BDF8",
      previewTheme: "fintrack",
    },
  ] satisfies ProjectItem[],
  experience: [
    {
      id: "technical-hub",
      title: "Technical Hub Internship",
      role: "Technical Intern",
      organization: "Technical Hub",
      duration: "2 Months",
      description:
        "Worked as a Technical Intern at Technical Hub, gaining practical experience in software development and full-stack application development.",
      highlights: ["Software Development", "Full-Stack Application Development"],
    },
    {
      id: "hackathons",
      title: "Hackathon Participation",
      role: "Developer & Collaborator",
      organization: "Technical Competitions",
      duration: "Collaborative Events",
      description:
        "Collaborated on technology-based challenges and explored practical approaches to developing AI-driven and web-based applications.",
      highlights: ["AI-Driven Applications", "Web-Based Solutions", "Team Collaboration"],
    },
  ] satisfies ExperienceItem[],
  certifications: [
    {
      id: "mern-infosys",
      title: "MERN Stack Certification",
      issuer: "Infosys Springboard",
      category: "Full-Stack Development",
      verificationUrl: "",
    },
    {
      id: "oracle-db",
      title: "Oracle Certified Foundations Associate, Database",
      issuer: "Oracle University",
      category: "Database Systems",
      verificationUrl: "",
    },
    {
      id: "cisco-cpp",
      title: "C++ Programming",
      issuer: "Cisco",
      category: "Programming",
      verificationUrl: "",
    },
    {
      id: "ms-excel-powerbi",
      title: "Microsoft Excel and Power BI",
      issuer: "Microsoft",
      category: "Data & Analytics",
      verificationUrl: "",
    },
  ] satisfies CertificationItem[],
  education: [
    {
      id: "btech",
      level: "B.Tech",
      institution: "Aditya University, Andhra Pradesh",
      degree: "Bachelor of Technology – Computer Science and Engineering",
      duration: "2024 – Present",
      score: "CGPA: 8.1/10",
    },
    {
      id: "intermediate",
      level: "Intermediate",
      institution: "Sasi Junior College, Andhra Pradesh",
      degree: "MPC (Mathematics, Physics, Chemistry)",
      duration: "2022 – 2024",
      score: "Percentage: 96.7%",
    },
  ] satisfies EducationItem[],
  strengths: [
    {
      id: "analytical",
      title: "Analytical Problem Solving",
      description:
        "Ability to break complex programming problems into smaller, manageable tasks.",
      iconName: "brain",
    },
    {
      id: "learning",
      title: "Continuous Technical Learning",
      description:
        "Enthusiasm for exploring new frameworks, development tools, and emerging technologies.",
      iconName: "sparkles",
    },
    {
      id: "solution",
      title: "Solution-Oriented Thinking",
      description:
        "Focus on building practical applications that address real-world requirements.",
      iconName: "target",
    },
    {
      id: "collaborative",
      title: "Collaborative Execution",
      description:
        "Ability to coordinate technical tasks, exchange ideas, and contribute effectively to team projects.",
      iconName: "users",
    },
  ] satisfies StrengthItem[],
  contact: {
    heading: "Have an idea? Let's build something together.",
    description:
      "I'm always interested in connecting with developers, exploring opportunities, and building meaningful technology solutions.",
  },
} as const;
