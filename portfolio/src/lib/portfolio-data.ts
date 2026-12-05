/**
 * Centralized portfolio data configuration for Tamilselvan K.
 * All biography texts, project specs, education details, certification links,
 * and media asset URLs are managed centrally here for immediate maintainability.
 */

// Local generated image assets
import heroImage from '../assets/images/hero_mountain_cinematic_1792054434177.jpg';
import aboutImage from '../assets/images/about_editorial_portrait_1792054434918.jpg';
import projectAdaptiveImg from '../assets/images/project_adaptive_learning_1792054434589.jpg';
import projectSentimentImg from '../assets/images/project_sentiment_analysis_1792054434633.jpg';
import projectLibraryImg from '../assets/images/project_library_system_1792054434585.jpg';
import stickyDeskImg from '../assets/images/sticky_wall_desk_surface_1792054471889.jpg';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  tags: string[];
  features: string[];
  liveUrl?: string | null;
  codeUrl?: string | null;
  extendedOverview: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  boardOrUniversity: string;
  period: string;
  grade: string;
  highlights?: string[];
}

export interface InternshipItem {
  organization: string;
  role: string;
  year: string;
  arrangement: string;
  description: string;
  deliverables: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badge?: string;
  note?: string;
  certificateUrl?: string | null;
  topics: string[];
}

export const portfolioData = {
  identity: {
    name: "Tamilselvan K",
    role: "IT Undergraduate & Aspiring Software Developer",
    subtitle: "IT UNDERGRADUATE",
    heroHeadline: "Passionate About Building Smart Solutions",
    heroSubheadline: "Turning ideas into real-world applications through code, creativity and continuous learning.",
    editorialVolume: "Issue 01 / Vol. 2026",
    editorialMotto: "Develop. Learn. Build. Grow.",
    location: "Karur, Tamil Nadu",
    locationDetail: "Karur, Tamil Nadu, India",
    languages: ["English", "Tamil"],
    summary:
      "Dedicated B.Tech Information Technology student with hands-on experience through Infosys Virtual Internship and knowledge of Java and Python development. Skilled in problem-solving, software development, and web technologies. Passionate about building intelligent systems and contributing to innovative projects.",
    quote:
      "Software development is the disciplined translation of human curiosity into robust, intelligent architectures that solve everyday friction.",
  },

  navigation: [
    { label: "Home", href: "#hero", number: "01" },
    { label: "About", href: "#about", number: "02" },
    { label: "Arsenal", href: "#skills", number: "03" },
    { label: "Projects", href: "#projects", number: "04" },
    { label: "Education", href: "#education", number: "05" },
    { label: "Internship", href: "#internship", number: "06" },
    { label: "Certs", href: "#certifications", number: "07" },
    { label: "Notes Wall", href: "#notes", number: "08" },
    { label: "Contact", href: "#contact", number: "09" },
  ],

  contact: {
    email: "tamilselvan.it@gmail.com",
    phone: "+91 98765 43210",
    phoneDisplay: "+91 98765 43210",
    linkedin: "https://linkedin.com/in/tamilselvan-k",
    github: "https://github.com/tamilselvan-k",
    location: "Karur, Tamil Nadu, India",
    statusText: "Open to Software Engineering Internships & Full-time Roles",
  },

  skills: {
    programming: [
      { name: "C++", role: "High-performance systems & algorithmic problem solving" },
      { name: "Java", role: "OOP foundation, backend architectures, enterprise design" },
      { name: "Python", role: "AI/ML automation, NLP pipelines, data processing" },
    ],
    webTechnologies: [
      { name: "HTML", role: "Semantic structural markup & accessible web standards" },
      { name: "CSS", role: "Responsive editorial layouts, modern grid & motion design" },
      { name: "JavaScript", role: "Dynamic client interactivity, DOM manipulation & async APIs" },
    ],
    database: [
      { name: "MongoDB", role: "Document-oriented NoSQL storage, schema modeling & aggregation" },
    ],
    coreSubjects: [
      { name: "Object-Oriented Programming (OOP)", role: "Encapsulation, inheritance, polymorphism & design patterns" },
      { name: "Database Management Systems (DBMS)", role: "Relational modeling, normalization, querying & ACID principles" },
    ],
    devOpsAndDeployment: [
      { name: "Git", role: "Distributed version control, branching & commit history hygiene" },
      { name: "GitHub", role: "Collaborative code reviews, pull requests & repository workflows" },
      { name: "Render", role: "Cloud application hosting, background services & continuous delivery" },
      { name: "Vercel", role: "Edge-optimized frontend deployment & instant preview environments" },
    ],
    spokenLanguages: [
      { name: "English", proficiency: "Professional working proficiency" },
      { name: "Tamil", proficiency: "Native language proficiency" },
    ],
  },

  projects: [
    {
      id: "adaptive-learning",
      featured: true,
      title: "AI Driven Adaptive Learning and Exam Generator",
      tagline: "Intelligent personalized pedagogy engine",
      description:
        "An AI-based learning platform that adapts study materials according to learner performance and generates examinations at different difficulty levels.",
      image: projectAdaptiveImg,
      imageAlt: "AI Driven Adaptive Learning and Exam Generator dashboard interface",
      tags: ["Python", "Machine Learning", "Adaptive Algorithms", "Web Tech"],
      features: [
        "Adaptive study materials tuned to real-time learner proficiency",
        "Automatic exam paper generation across multi-tiered difficulty levels",
        "Multiple difficulty levels with dynamic challenge scaling",
        "Improved learning efficiency and significant reduction in manual evaluation effort",
      ],
      liveUrl: null, // Editable: add live link when deployed
      codeUrl: null, // Editable: add repository link when public
      extendedOverview:
        "Engineered to bridge student comprehension gaps by continually measuring individual test responses. The system algorithmically recalibrates curriculum pacing and auto-synthesizes tailored evaluation questionnaires.",
    },
    {
      id: "sentiment-analysis",
      featured: false,
      title: "Smart Sentiment Analysis of Play Store Reviews",
      tagline: "NLP-powered mobile feedback intelligence",
      description:
        "A sentiment analysis system that classifies Play Store reviews as positive, negative, or neutral using NLP techniques to help understand user feedback and app quality.",
      image: projectSentimentImg,
      imageAlt: "Smart Sentiment Analysis of Play Store Reviews analytics overview",
      tags: ["Python", "Natural Language Processing", "Data Analytics", "Web UI"],
      features: [
        "Tri-class review categorization (Positive, Negative, Neutral)",
        "Automated scraping and text preprocessing pipeline for Play Store reviews",
        "Actionable app-health analytics for engineering and product decision makers",
        "Aspect-based sentiment trend tracking over releases",
      ],
      liveUrl: null,
      codeUrl: null,
      extendedOverview:
        "Utilizes Natural Language Processing tokenization, lemmatization, and sentiment classifiers to transform thousands of raw customer reviews into clear app quality signals.",
    },
    {
      id: "library-management",
      featured: false,
      title: "Smart Library Management System",
      tagline: "Automated circulation & inventory operations",
      description:
        "A library management system designed to automate book issuing, return tracking, searching, and record maintenance.",
      image: projectLibraryImg,
      imageAlt: "Smart Library Management System catalog and borrowing tracker",
      tags: ["Java", "OOP", "DBMS", "Database", "Web Tech"],
      features: [
        "Automated book issuing and due-date return tracking workflows",
        "Multi-parameter catalog search across titles, authors, and ISBNs",
        "Real-time borrower record audit log and overdue fine accounting",
        "Robust database schema ensuring transactional integrity",
      ],
      liveUrl: null,
      codeUrl: null,
      extendedOverview:
        "Replaces error-prone manual register logs with an automated desktop/web circulation portal. Features strict OOP architectural separation between business logic and database queries.",
    },
  ] as ProjectItem[],

  education: [
    {
      id: "vsb-college",
      institution: "VSB Engineering College",
      location: "Karur, Tamil Nadu",
      degree: "B.Tech in Information Technology",
      boardOrUniversity: "Anna University",
      period: "2023 – 2027",
      grade: "CGPA: 7.5",
      highlights: [
        "Focus on Core Data Structures, Algorithms, DBMS, and Systems Engineering",
        "Active member of Department Tech Forums and Coding Chapters",
      ],
    },
    {
      id: "anoor-vidyalaya",
      institution: "Sri Aanoor Vidyalaya Matric Higher Secondary School",
      location: "Muthur, Tamil Nadu",
      degree: "Higher Secondary, Class XII",
      boardOrUniversity: "State Board of Tamil Nadu",
      period: "2023",
      grade: "65%",
      highlights: [
        "Mathematics, Physics, Chemistry & Computer Science stream",
      ],
    },
    {
      id: "kamadhenu-school",
      institution: "Shree Kamadhenu Matriculation School",
      location: "Uthamapalayam, Tamil Nadu",
      degree: "Secondary, Class X",
      boardOrUniversity: "State Board of Tamil Nadu",
      period: "2021",
      grade: "100% (All-Pass)",
      highlights: [
        "Distinction standard across all subjects with 100% All-Pass certification",
      ],
    },
  ] as EducationItem[],

  internship: {
    organization: "Infosys Virtual Internship",
    role: "Full Stack Web Development Intern",
    year: "2025",
    arrangement: "Virtual",
    description:
      "Worked on frontend and backend web development concepts and project implementation, improving practical software development and problem-solving skills.",
    deliverables: [
      "Mastered responsive component lifecycles and modern DOM structure",
      "Gained hands-on experience structuring backend web services and REST endpoints",
      "Strengthened debugging, version control workflows, and project delivery cadence",
    ],
  } as InternshipItem,

  certifications: [
    {
      id: "nptel-java",
      title: "Programming in Java",
      issuer: "NPTEL",
      badge: "Elite",
      note: "Elite Certification distinction awarded for rigorous algorithmic problem-solving and Java mastery.",
      certificateUrl: null, // Add URL when available
      topics: ["Object-Oriented Design", "Multithreading", "Exception Handling", "Java Collections Framework"],
    },
    {
      id: "infosys-springboard",
      title: "Java Foundation",
      issuer: "Infosys Springboard",
      badge: "Foundation Verified",
      note: "Comprehensive certification covering Java syntax, data structures, and core software patterns.",
      certificateUrl: null, // Add URL when available
      topics: ["Core Java Syntax", "Control Structures", "Object Modeling", "Basic Algorithms"],
    },
    {
      id: "aws-prompt-eng",
      title: "AWS Certified — Prompt Engineering for AI",
      issuer: "AWS / Training & Certification",
      badge: "Resume-Listed Credential",
      note: "Prompt Engineering principles, few-shot prompting, and structured context conditioning for generative AI models.",
      certificateUrl: null, // Add URL when available
      topics: ["Generative AI Foundations", "Structured Prompting", "Model Conditioning", "Inference Strategies"],
    },
  ] as CertificationItem[],

  images: {
    hero: heroImage,
    aboutPortrait: aboutImage,
    projectAdaptive: projectAdaptiveImg,
    projectSentiment: projectSentimentImg,
    projectLibrary: projectLibraryImg,
    stickyDesk: stickyDeskImg,
  },
};
