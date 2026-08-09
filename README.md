# Naveen Pandey - Software Engineer | Backend Development | Testing & Automation Portfolio

A premium, responsive, multi-tiered dark-themed developer portfolio website built for **Naveen Pandey** (Software Engineer). Designed with a modular architecture and a **centralized single-source-of-truth data engine**, enabling full content updates without touching React UI component code.

---

## 🚀 Key Features & Highlights

- **Multi-Tiered Dark Palette**: Depth-layered section backgrounds (`#090e17`, `#0d1422`, `#111927`, `#0c1320`, `#101726`, etc.) and elevated card surfaces (`#162238`) with visible slate borders.
- **Broad Technical Positioning**: Highlights software engineering capabilities across Java & Spring Boot backend development, software testing & automation (Selenium, REST Assured, JMeter, Jenkins), AI/ML projects, and data tools.
- **Interactive Developer Terminal**: Animated dual-tab visualizer showcasing Java Spring Boot REST controllers (`InventoryController.java`), Selenium / REST Assured test automation scripts (`ApiAutomationTest.java`), and Jenkins CI/CD execution logs.
- **Coforge GET Role Focus**: Clear representation of current Graduate Engineer Trainee role focusing on enterprise manual & automated testing, API testing, performance testing, and CI/CD pipelines.
- **"What I Work With" & "Currently Learning"**: Comprehensive technical expertise categories alongside a dedicated showcase for **Pandas**, **NumPy**, **PySpark**, and **Power BI**.
- **Centralized Data Engine (`src/data/portfolioData.js`)**: Update personal info, projects, skills, experience, certifications, education, stats, and social links instantly from one file.
- **Project Deep-Dive Modal**: Interactive detail view showcasing problem statements, architecture solutions, backend features, contributions, and learnings.
- **Exact GitHub Link**: Integrated [https://github.com/naveensppandey](https://github.com/naveensppandey) across Navbar, Hero, Social Profiles, Contact section, and Projects.
- **Interactive Contact Form**: Client-side validation with a direct `mailto:` fallback.
- **Fully Responsive**: Optimized for desktop, tablet, and mobile with smooth scroll navigation and hamburger drawer menu.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, JavaScript (ES6+)
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS v3, PostCSS, Autoprefixer
- **Animations**: Framer Motion
- **Icons**: React Icons (`Fa`, `Si`, `Hi`), Lucide React

---

## 📁 Complete Folder Structure

```text
portfolio/
├── public/
│   ├── favicon.svg                  # Custom developer icon
│   └── resume/
│       └── Naveen_Pandey_Resume.pdf  # Replace this PDF with your official resume
├── src/
│   ├── assets/                      # Static assets & images
│   ├── components/
│   │   ├── About.jsx                # Engineering bio & 6 focus cards
│   │   ├── Achievements.jsx         # 400+ DSA problem-solving stats
│   │   ├── BackgroundGlow.jsx       # Ambient glowing radial background
│   │   ├── Certifications.jsx       # Verified credential cards
│   │   ├── Contact.jsx              # Form with client validation & mailto fallback
│   │   ├── CurrentlyLearning.jsx    # Pandas, NumPy, PySpark, Power BI showcase
│   │   ├── Education.jsx            # B.Tech degree & schooling timeline
│   │   ├── Experience.jsx           # Coforge GET testing role timeline
│   │   ├── Footer.jsx               # Copyright & back-to-top button
│   │   ├── Hero.jsx                 # Intro section & CTAs
│   │   ├── Navbar.jsx               # Sticky glass nav with active scroll spy
│   │   ├── ProjectModal.jsx         # Detailed project view overlay
│   │   ├── Projects.jsx             # Filterable project cards grid
│   │   ├── Skills.jsx               # "What I Work With" categorized skill badges
│   │   ├── SocialProfiles.jsx       # Dedicated social profile links
│   │   └── TerminalVisual.jsx       # Java Spring Boot & Automation code visualizer
│   ├── data/
│   │   └── portfolioData.js         # CENTRAL DATA SOURCE (Edit everything here!)
│   ├── hooks/
│   │   └── useActiveSection.js      # Custom scroll spy hook
│   ├── index.css                    # Tailwind imports, section depth & card utilities
│   ├── App.jsx                      # Main app container & narrative section flow
│   └── main.jsx                     # Application entry point
├── .gitignore
├── index.html                       # HTML head with SEO tags & Google Fonts
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md                        # Documentation & update guide
```

---

## 💻 How to Run the Project Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
```

---

## 📝 FUTURE CONTENT UPDATE GUIDE

All portfolio content is decoupled from the UI. You can update your portfolio in the future **without editing any React JSX files**!

### 1. Where to Update Personal Info
Open `src/data/portfolioData.js` and modify `personalInfo`:
```javascript
personalInfo: {
  name: "Naveen Pandey",
  title: "Software Engineer | Backend Development | Testing & Automation",
  email: "naveenppandey8080@gmail.com",
  location: "Greater Noida, Uttar Pradesh, India",
  // ...
}
```

### 2. Where to Add New Projects
Open `src/data/portfolioData.js` and add an object to the `projects` array:
```javascript
projects: [
  {
    id: "my-new-project",
    title: "New Project Name",
    subtitle: "Project Tagline",
    category: "Full-Stack / Systems",
    featured: true,
    technologies: ["Java", "Spring Boot", "MySQL", "Selenium"],
    summary: "Short description...",
    problemStatement: "Problem solved...",
    solution: "How you built it...",
    backendArchitecture: "Spring Boot architecture details...",
    features: ["Feature 1", "Feature 2"],
    myContribution: "Your specific contributions...",
    challenges: "Technical challenges overcome...",
    learnings: "Key insights gained...",
    github: "https://github.com/naveensppandey",
    liveDemo: "https://my-demo-link.com",
    image: "https://images.unsplash.com/your-image-link"
  },
  // existing projects...
]
```

### 3. Where to Add New Experience
Open `src/data/portfolioData.js` and add an entry to the `experience` array.

### 4. Where to Update Social Links
In `src/data/portfolioData.js`, update `socialLinks`:
```javascript
socialLinks: {
  github: "https://github.com/naveensppandey",
  linkedin: "https://www.linkedin.com/in/naveen-pandey-1a8b44282",
  leetcode: "",
  // ...
}
```

---

## 🌐 How to Deploy to GitHub & Vercel / Netlify

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Naveen Pandey portfolio"
   git branch -M main
   git remote add origin https://github.com/naveensppandey/portfolio.git
   git push -u origin main
   ```
2. Deploy on [Vercel](https://vercel.com) by linking your GitHub repo for instant live hosting.
