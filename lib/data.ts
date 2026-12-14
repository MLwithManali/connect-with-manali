
// ======================================================
// MANALI 360° — PORTFOLIO DATA
// ======================================================


// ======================================================
// 01. TECHNICAL SKILLS
// ======================================================

export const SKILL_GROUPS = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    description:
      "Building intelligent systems through machine learning, research and data-driven solutions.",
    color: "bg-sage",
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "PyTorch",
      "ResNet-101",
      "BiLSTM",
      "Attention Mechanisms",
      "LLM Integration",
      "Model Training & Evaluation",
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Creating responsive, accessible and engaging digital experiences.",
    color: "bg-peach",
    skills: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "Developing scalable application logic and reliable API integrations.",
    color: "bg-white",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "API Integration",
    ],
  },
  {
    id: "database",
    title: "Database",
    description:
      "Managing structured data and database-driven applications.",
    color: "bg-sage",
    skills: [
      "SQL",
      "SQL Server",
      "Oracle",
      "PostgreSQL",
    ],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    description:
      "Working with modern development tools, AI platforms and programming languages.",
    color: "bg-white",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Google Colab",
      "Streamlit",
      "Groq LLM",
      "Tavily API",
      "C",
      "C++",
      "Blockchain",
      "Cloud Computing",
    ],
  },
] as const;


// ======================================================
// 02. PROFESSIONAL EXPERIENCE
// ======================================================

export const EXPERIENCE = [
  {
    id: "assistant-professor",
    role: "Assistant Professor",
    company: "Uka Tarsadia University",
    location: "Bardoli, Gujarat, India",
    period: "Nov 2023 – Apr 2025",
    category: "Academia",
    color: "bg-sage",

    description:
      "Combining academic teaching, technical mentorship and practical software engineering to support the next generation of computer engineers.",

    responsibilities: [
      "Delivered undergraduate computer engineering lectures and practical sessions.",
      "Supervised technical projects and guided students in software development.",
      "Mentored students in programming, problem-solving and career development.",
      "Supported practical learning through project-based education.",
    ],

    achievements: [
      {
        value: "150+",
        label: "Students annually",
      },
      {
        value: "20+",
        label: "Projects supervised",
      },
      {
        value: "50+",
        label: "Learners mentored",
      },
    ],

    skills: [
      "Teaching",
      "Technical Mentorship",
      "Research",
      "Programming",
      "Leadership",
    ],
  },

  {
    id: "lecturer",
    role: "Ad Hoc Lecturer",
    company: "Jayvantrai Harrai Desai Polytechnic",
    location: "Palsana, Gujarat, India",
    period: "Dec 2020 – Aug 2021",
    category: "Academia",
    color: "bg-peach",

    description:
      "Delivered technical education to diploma engineering students with a focus on programming fundamentals and practical implementation.",

    responsibilities: [
      "Delivered computer engineering lectures and laboratory sessions.",
      "Conducted practical programming workshops.",
      "Guided students in technical problem-solving.",
      "Supported academic development and assessments.",
    ],

    achievements: [
      {
        value: "100+",
        label: "Students taught",
      },
      {
        value: "10+",
        label: "Coding workshops",
      },
      {
        value: "3+",
        label: "Subjects taught",
      },
    ],

    skills: [
      "Computer Engineering",
      "Programming",
      "Technical Training",
      "Communication",
    ],
  },

  {
    id: "full-stack-developer",
    role: "Full Stack Developer",
    designation: "Principal Designer",
    company: "Opus Technologies",
    location: "Surat, Gujarat, India",
    period: "2015 – 2020",
    category: "Industry",
    color: "bg-white",

    description:
      "Five years of industry experience designing, developing and maintaining full stack web applications, responsive interfaces and database-driven solutions.",

    responsibilities: [
      "Developed and maintained full stack web applications.",
      "Designed responsive and user-friendly interfaces.",
      "Implemented database modules and application functionality.",
      "Coordinated developers and supported software delivery.",
      "Optimised application performance and loading efficiency.",
    ],

    achievements: [
      {
        value: "15+",
        label: "Web applications",
      },
      {
        value: "20+",
        label: "Responsive interfaces",
      },
      {
        value: "10+",
        label: "Database modules",
      },
      {
        value: "5+",
        label: "Developers coordinated",
      },
    ],

    skills: [
      "Full Stack Development",
      "UI/UX Design",
      "JavaScript",
      "Database Management",
      "Software Engineering",
      "Team Coordination",
    ],
  },
] as const;
