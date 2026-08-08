/**
 * Portfolio Data Source for Gaurav
 * B.Tech CSE (AI & Machine Learning) Student - GLA University
 * 
 * Edit this file to update projects, skills, certificates, education, and social links.
 */

const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Gaurav",
    title: "B.Tech CSE | AI & Machine Learning Student",
    university: "GLA University",
    branch: "Computer Science Engineering — Specialization in AI & Machine Learning",
    currentYear: "2nd Year / 3rd Semester",
    graduationYear: "2029",
    location: "Mathura, Uttar Pradesh, India",
    email: "gauravchaudhary6873511@gmail.com",
    github: "https://github.com/Thegauravthenua",
    linkedin: "https://www.linkedin.com/in/gaurav-chaudhary-173ba22ba",
    bio: "I am a 2nd-year AI & Machine Learning student passionate about turning data into intelligent solutions. I focus on building machine learning models, exploring deep learning architectures, and developing data-driven applications to solve real-world problems.",
    typingRoles: [
      "AI & ML Enthusiast",
      "Python Developer",
      "Data Explorer",
      "Future AI Engineer"
    ]
  },

  skills: [
    {
      category: "Programming & Web",
      items: [
        {
          name: "Python",
          level: "Intermediate",
          icon: "fab fa-python",
          color: "#3776AB",
          description: "Core language for Data Science, AI/ML algorithms & automation script development."
        },
        {
          name: "SQL",
          level: "Working Knowledge",
          icon: "fas fa-database",
          color: "#00758F",
          description: "Relational database querying, data extraction & tabular data manipulation."
        },
        {
          name: "HTML",
          level: "Intermediate",
          icon: "fab fa-html5",
          color: "#E34F26",
          description: "Semantic web page structure, clean markup & accessible layouts."
        },
        {
          name: "CSS",
          level: "Intermediate",
          icon: "fab fa-css3-alt",
          color: "#1572B6",
          description: "Modern CSS grid/flexbox, glassmorphism, dark themes & dynamic animations."
        }
      ]
    },
    {
      category: "Data Processing & Analysis",
      items: [
        {
          name: "Pandas",
          level: "Working Knowledge",
          icon: "fas fa-table",
          color: "#150458",
          description: "Data wrangling, cleaning, transformation & Exploratory Data Analysis (EDA)."
        },
        {
          name: "NumPy",
          level: "Working Knowledge",
          icon: "fas fa-calculator",
          color: "#013243",
          description: "High-performance multi-dimensional array computing & vector operations."
        }
      ]
    }
  ],

  projects: [
    {
      id: "project-1",
      title: "AI/ML Project",
      subtitle: "Machine Learning Model Development",
      description: "Add project description here.",
      technologies: ["Python", "NumPy", "Pandas", "Machine Learning"],
      image: "assets/images/project_ai_ml.png",
      githubUrl: null, // Set URL string when available
      liveUrl: null,   // Set URL string when available
      status: "In Progress / Editable Placeholder"
    },
    {
      id: "project-2",
      title: "Data Analysis Project",
      subtitle: "Exploratory Data Analysis & Analytics",
      description: "Add project description here.",
      technologies: ["Python", "Pandas", "NumPy", "Data Visualization"],
      image: "assets/images/project_data_analysis.png",
      githubUrl: null,
      liveUrl: null,
      status: "In Progress / Editable Placeholder"
    },
    {
      id: "project-3",
      title: "Web / AI Application",
      subtitle: "Interactive Intelligent Web App",
      description: "Add project description here.",
      technologies: ["HTML", "CSS", "Python"],
      image: "assets/images/project_web_ai.png",
      githubUrl: null,
      liveUrl: null,
      status: "In Progress / Editable Placeholder"
    }
  ],

  certificates: [
    {
      id: "cert-1",
      title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      badgeIcon: "fab fa-microsoft",
      color: "#0089D6",
      topics: [
        "Cloud Architecture",
        "Azure Core Services",
        "Governance & Security"
      ],
      verifyUrl: "https://credly.com",
      status: "Verified Credential"
    },
    {
      id: "cert-2",
      title: "Cybersecurity Essentials",
      issuer: "Issuer information to be added",
      badgeIcon: "fas fa-shield-alt",
      color: "#10B981",
      topics: [
        "Network Security",
        "Risk Management",
        "Threat Detection"
      ],
      verifyUrl: null, // "Verification link to be added"
      status: "Verification link to be added"
    }
  ],

  education: [
    {
      institution: "GLA University",
      degree: "B.Tech — Computer Science Engineering",
      specialization: "Artificial Intelligence & Machine Learning",
      currentYear: "2nd Year / 3rd Semester",
      expectedGraduation: "2029",
      location: "Mathura, Uttar Pradesh, India",
      highlights: [
        "Focusing on foundational Computer Science principles and AI/ML algorithms",
        "Studying Data Structures, Object-Oriented Programming, Linear Algebra & Probability",
        "Actively participating in technical learning communities and hands-on coding"
      ]
    }
  ],

  achievements: {
    title: "Achievements & Learning",
    message: "Currently building my skills through projects, certifications, technical learning, and hands-on exploration of AI & Machine Learning.",
    highlights: [
      "Microsoft AZ-900 Certified in Cloud Fundamentals",
      "Pursuing specialized AI & Machine Learning B.Tech degree at GLA University",
      "Hands-on practice in Python, Data Analysis libraries (Pandas, NumPy) & web technologies"
    ]
  }
};
