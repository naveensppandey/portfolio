/**
 * CENTRAL PORTFOLIO DATA FILE
 * 
 * Update this file to change portfolio content (Skills, Projects, Experience, Certifications, etc.)
 * without modifying any React UI components.
 */

export const portfolioData = {
  personalInfo: {
    name: "Naveen Pandey",
    title: "Software Engineer | Backend Development | Testing & Automation",
    location: "Greater Noida, Uttar Pradesh, India",
    email: "naveenppandey8080@gmail.com",
    phone: "+91-7007751458",
    resumePath: "/resume/Naveen_Pandey_Resume.pdf",
    shortBio: "I build and test real-world software applications using Java, Spring Boot, REST APIs, automation and modern development tools, while continuously expanding my skills in AI, data and software engineering.",
    aboutBio: [
      "I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at G. L. Bajaj Institute of Technology & Management (CGPA: 8/10), with a strong foundation in software engineering and system architecture.",
      "My technical expertise spans Java backend development (Spring Boot, REST APIs, Hibernate, JPA, JWT, MySQL) and software quality engineering (Selenium WebDriver, REST Assured, Apache JMeter, Jenkins, Jira, Postman).",
      "Currently serving as a Graduate Engineer Trainee (GET) at Coforge, my primary work centers on manual and automated testing, API testing, performance testing, and integrating automated suites into CI/CD release pipelines.",
      "Beyond backend engineering and testing automation, I actively work on AI/ML projects and am expanding my capabilities in Python data analysis tools like Pandas, NumPy, PySpark, and Power BI."
    ]
  },

  aboutCards: [
    {
      id: "software-dev",
      title: "Software Development",
      description: "Building reliable applications using Java, Spring Boot, REST APIs, and object-oriented architecture.",
      icon: "Code2",
      highlight: true
    },
    {
      id: "testing-auto",
      title: "Testing & Automation",
      description: "Automating API, UI, and performance tests using Selenium, REST Assured, JMeter, and Jenkins CI/CD.",
      icon: "CheckCircle2",
      highlight: true
    },
    {
      id: "backend-db",
      title: "Backend & Database",
      description: "Designing RESTful services, database schemas, and persistence tiers with MySQL, Hibernate, & JPA.",
      icon: "Server",
      highlight: false
    },
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      description: "Integrating ML models into practical applications for inventory forecasting and ocean hazard intelligence.",
      icon: "Sparkles",
      highlight: false
    },
    {
      id: "dsa",
      title: "Problem Solving",
      description: "Solved 400+ Data Structures & Algorithms challenges with efficient time and space complexity.",
      icon: "Brain",
      highlight: false
    },
    {
      id: "learning",
      title: "Data Tools (Learning)",
      description: "Actively building proficiency in Python data tools including Pandas, NumPy, PySpark, and Power BI.",
      icon: "Database",
      highlight: false
    }
  ],

  skillCategories: [
    {
      category: "Software Development",
      isPrimary: true,
      description: "Core Application Engineering",
      skills: [
        { name: "Java", featured: true },
        { name: "Spring Boot", featured: true },
        { name: "REST APIs", featured: true },
        { name: "Spring Security", featured: true },
        { name: "JWT Authentication", featured: true },
        { name: "Spring Data JPA", featured: true },
        { name: "Hibernate", featured: true },
        { name: "JDBC", featured: false }
      ]
    },
    {
      category: "Testing & Automation",
      isPrimary: true,
      description: "Quality Engineering & CI/CD",
      skills: [
        { name: "Selenium WebDriver", featured: true },
        { name: "REST Assured", featured: true },
        { name: "Apache JMeter", featured: true },
        { name: "Jenkins", featured: true },
        { name: "Jira", featured: true },
        { name: "Postman", featured: true },
        { name: "API Testing", featured: true },
        { name: "Performance Testing", featured: true }
      ]
    },
    {
      category: "Programming Languages",
      isPrimary: false,
      skills: [
        { name: "Java", featured: true },
        { name: "Python", featured: true },
        { name: "C", featured: false }
      ]
    },
    {
      category: "Database Engineering",
      isPrimary: false,
      skills: [
        { name: "MySQL", featured: true },
        { name: "MySQL Workbench", featured: false }
      ]
    },
    {
      category: "Data & AI — Currently Learning",
      isPrimary: false,
      isLearning: true,
      description: "Expanding Data & Analytics Capabilities",
      skills: [
        { name: "Pandas", featured: true },
        { name: "NumPy", featured: true },
        { name: "PySpark", featured: true },
        { name: "Power BI", featured: true },
        { name: "Machine Learning", featured: false }
      ]
    },
    {
      category: "Development Tools & CI/CD",
      isPrimary: false,
      skills: [
        { name: "Git", featured: true },
        { name: "GitHub", featured: true },
        { name: "Maven", featured: true },
        { name: "IntelliJ IDEA", featured: true },
        { name: "VS Code", featured: false },
        { name: "Eclipse", featured: false }
      ]
    },
    {
      category: "Core Computer Science",
      isPrimary: false,
      skills: [
        { name: "Data Structures & Algorithms", featured: true },
        { name: "Object-Oriented Programming (OOP)", featured: true },
        { name: "Database Management Systems (DBMS)", featured: true },
        { name: "Operating Systems", featured: false },
        { name: "Computer Networks", featured: false }
      ]
    }
  ],

  currentlyLearning: [
    {
      name: "Pandas",
      category: "Data Manipulation",
      description: "Data cleaning, transformation, and structured analysis",
      level: "Currently Learning"
    },
    {
      name: "NumPy",
      category: "Scientific Computing",
      description: "Array processing and numerical operations",
      level: "Currently Learning"
    },
    {
      name: "PySpark",
      category: "Big Data Processing",
      description: "Distributed data processing and analytics engines",
      level: "Currently Learning"
    },
    {
      name: "Power BI",
      category: "Business Intelligence",
      description: "Interactive data visualization and business dashboards",
      level: "Currently Learning"
    }
  ],

  experience: [
    {
      id: "exp-coforge",
      role: "Graduate Engineer Trainee (GET)",
      company: "Coforge",
      location: "India",
      period: "June 2026 – Present",
      status: "Current Role",
      domainType: "Testing & Automation Focus",
      responsibilities: [
        "Performed manual and automation testing for enterprise web applications using Selenium WebDriver, REST Assured, Apache JMeter, and Jenkins.",
        "Automated RESTful API testing suites and executed performance load testing to evaluate system behavior under high concurrency.",
        "Integrated automated test execution flows into Continuous Integration/Continuous Deployment (CI/CD) pipelines for seamless release validation.",
        "Utilized Jira for Agile project management, defect tracking, sprint planning, and cross-functional team collaboration.",
        "Utilized Git/GitHub for version control, branch management, and collaborative code reviews across release iterations.",
        "Gained hands-on experience executing Functional, Regression, Smoke, API, and End-to-End (E2E) testing adhering to SDLC and STLC best practices.",
        "Building working knowledge of Python-based data tools (Pandas, NumPy, PySpark, Power BI) alongside core testing responsibilities."
      ],
      technologies: ["Selenium WebDriver", "REST Assured", "Apache JMeter", "Jenkins", "Jira", "Git", "API Testing", "CI/CD", "SDLC / STLC", "Python Data Tools"]
    }
  ],

  projects: [
    {
      id: "smartshelfx",
      title: "SmartShelfX",
      subtitle: "AI-Based Inventory Forecast & Auto Restock System",
      category: "Full-Stack & AI/ML",
      featured: true,
      technologies: ["Java", "Spring Boot", "Spring Security", "REST APIs", "MySQL", "React", "Python / ML"],
      summary: "Full-stack AI-driven inventory management system designed to automate stock tracking, demand forecasting, and automated restocking decisions.",
      problemStatement: "Manual inventory monitoring leads to inaccurate stock tracking, overstocking, and costly stockouts during demand peaks.",
      solution: "Engineered a full-stack platform combining Java Spring Boot REST microservices, JWT authentication, React UI, and Python ML demand forecasting models.",
      backendArchitecture: "Built with a modular Spring Boot REST architecture featuring JWT Spring Security filters, custom JPA repository patterns, and real-time stock processing APIs.",
      features: [
        "Designed and developed a full-stack AI-driven inventory management system to automate stock tracking and restocking decisions",
        "Built secure RESTful APIs with JWT-based authentication and role-based access control for multi-user access",
        "Integrated machine learning models for demand forecasting and inventory optimization",
        "Designed backend services handling CRUD operations and real-time data processing",
        "Interactive React dashboard interface for warehouse managers"
      ],
      myContribution: "Architected the backend Java Spring Boot REST microservice, implemented JWT security filters, designed MySQL schema relations, and integrated ML forecasting endpoints.",
      challenges: "Synchronizing real-time database updates with async Python ML forecasting model outputs while maintaining transactional integrity.",
      learnings: "Gained hands-on experience in Spring Security filter chains, JPA query optimization, and integrating ML models with Java REST services.",
      github: "https://github.com/naveensppandey",
      liveDemo: "",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "ocean-hazard",
      title: "Ocean Hazard Intelligence Platform",
      subtitle: "Social Media Hazard Detection Platform",
      category: "Backend & Data Analytics",
      featured: true,
      technologies: ["Java", "Spring Boot", "Spring Scheduler", "Spring Data JPA", "MySQL", "React", "Python / ML"],
      summary: "Backend platform for ingesting, analyzing, and visualizing real-time social media data streams for early detection of ocean-related environmental hazards.",
      problemStatement: "Coastal hazard monitoring relies heavily on delayed physical sensors, missing rapid crowdsourced social signals during maritime emergencies.",
      solution: "Engineered a backend system to ingest and analyze real-time social media data, driving automated recurring data-collection workflows and React analytics visualizations.",
      backendArchitecture: "Leverages Spring Scheduler for automated data polling, Spring Data JPA / Hibernate for optimized database persistence, and analytics REST endpoints.",
      features: [
        "Engineered a backend system to ingest and analyze real-time social media data for early detection of ocean-related hazards",
        "Designed and exposed REST APIs, with Spring Scheduler driving automated, recurring data-collection and analysis workflows",
        "Applied Spring Data JPA (Hibernate) for efficient persistence and optimized query performance against the hazard dataset",
        "Built a React dashboard translating backend alerts and analytics into real-time visual insights for decision-makers"
      ],
      myContribution: "Engineered automated Spring Scheduler cron tasks, designed MySQL database schemas, optimized JPA queries, and built React dashboard visualizations.",
      challenges: "Managing scheduled thread execution without blocking web server requests while handling bulk data writes safely.",
      learnings: "Mastered background thread scheduling in Spring, transactional boundary isolation, and building resilient data pipelines.",
      github: "https://github.com/pandeynaveen360",
      liveDemo: "",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "backend-placeholder-3",
      title: "Scalable API Gateway & Automation Test Runner",
      subtitle: "Enterprise Infrastructure & Quality Engineering (Extensible Template)",
      category: "Systems & Testing",
      featured: false,
      isPlaceholder: true,
      technologies: ["Java", "Spring Boot", "Selenium", "REST Assured", "Jenkins", "MySQL"],
      summary: "High-performance backend gateway service paired with automated REST Assured API test suites integrated into Jenkins CI/CD pipelines.",
      problemStatement: "Manual verification of microservices across staging environments creates release bottlenecks and undetected regressions.",
      solution: "Built an automated API testing harness integrated into CI/CD pipelines alongside a Spring Gateway microservice.",
      backendArchitecture: "Spring Boot gateway filters with Redis rate-limiting and automated REST Assured test runner execution hooks.",
      features: [
        "Automated API testing harness with REST Assured",
        "Centralized JWT validation pipeline",
        "CI/CD pipeline test execution via Jenkins",
        "Unified logging and request tracing headers"
      ],
      myContribution: "Designed gateway filter chains and automated API testing scripts.",
      challenges: "Minimizing test suite execution duration while maintaining comprehensive coverage.",
      learnings: "Deepened knowledge in test automation architecture and CI/CD integration.",
      github: "https://github.com/naveensppandey",
      liveDemo: "",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
    }
  ],

  education: [
    {
      id: "btech",
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
      institution: "G. L. Bajaj Institute of Technology & Management",
      location: "Greater Noida, Uttar Pradesh",
      period: "2023 – Present",
      grade: "CGPA: 8/10",
      isPrimary: true,
      highlights: [
        "Focus on Core CS: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and OOP.",
        "Specialization in Artificial Intelligence and Machine Learning applications.",
        "Active contributor to software development, automated testing, and competitive programming."
      ]
    },
    {
      id: "class12",
      degree: "Senior Secondary (Class XII – CBSE)",
      field: "Science Stream (PCM)",
      institution: "Kachhawa Christian School, Mirzapur",
      period: "2021 – 2022",
      grade: "86%",
      isPrimary: false
    },
    {
      id: "class10",
      degree: "Secondary (Class X – CBSE)",
      field: "General Academics",
      institution: "Kachhawa Christian School, Mirzapur",
      period: "2019 – 2020",
      grade: "76%",
      isPrimary: false
    }
  ],

  certifications: [
    {
      id: "cert-infosys-java",
      name: "Java Foundation Certification",
      issuer: "Infosys Springboard",
      date: "Certified",
      credentialUrl: "",
      skills: ["Java OOP", "Collections Framework", "Exception Handling", "Basic Data Structures"]
    },
    {
      id: "cert-cisco-python",
      name: "Python Essentials 1",
      issuer: "Cisco Networking Academy",
      date: "Certified",
      credentialUrl: "",
      skills: ["Python Fundamentals", "Data Types", "Control Structures", "Functions"]
    },
    {
      id: "cert-cisco-ai",
      name: "Introduction to Modern Artificial Intelligence",
      issuer: "Cisco",
      date: "Certified",
      credentialUrl: "",
      skills: ["AI Fundamentals", "Machine Learning Concepts", "Neural Networks Overview"]
    },
    {
      id: "cert-coforge-ai",
      name: "AI Spark 2.0",
      issuer: "Coforge",
      date: "Certified",
      credentialUrl: "",
      skills: ["Enterprise AI Tools", "Generative AI Foundations", "Software Productivity"]
    }
  ],

  achievements: {
    dsaHeadline: "400+ DSA Problems Solved",
    dsaSubtext: "Demonstrated strong algorithmic problem-solving skills across arrays, strings, trees, graphs, dynamic programming, and recursion.",
    stats: [
      { label: "DSA Problems Solved", value: "400+", icon: "Code", highlight: true },
      { label: "LeetCode Solved", value: "Active", isPlaceholder: false, icon: "Terminal" },
      { label: "Coding Contests", value: "Active", isPlaceholder: false, icon: "Trophy" },
      { label: "GitHub Projects", value: "Active", isPlaceholder: false, icon: "GitCommit" }
    ]
  },

  socialLinks: {
    github: "https://github.com/naveensppandey",
    githubSecondary: "https://github.com/pandeynaveen360",
    linkedin: "https://www.linkedin.com/in/naveen-pandey-1a8b44282",
    leetcode: "",
    email: "mailto:naveenppandey8080@gmail.com",
    twitter: "",
    kaggle: "",
    hackerrank: ""
  }
};
