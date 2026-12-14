
export const RESEARCH = [
  {
    id: "speech-emotion-recognition",
    number: "01",
    title: "Two-Stream Speech Emotion Recognition",
    subtitle: "Deep Learning for Speech Emotion Classification",
    qualification: "MSc Artificial Intelligence",
    university: "Heriot-Watt University, Dubai",
    year: "2026",
    icon: "ai",
    color: "bg-forest",
    description:
      "A deep learning research project exploring the recognition of human emotions from speech through a two-stream neural network architecture combining spatial and temporal feature learning.",
    highlight: "83.33%",
    highlightLabel: "Best test accuracy on SAVEE dataset",
    technologies: [
      "Python",
      "PyTorch",
      "ResNet-101",
      "BiLSTM",
      "Attention Mechanism",
      "Log-Mel Spectrograms",
    ],
    contributions: [
      "Designed a two-stream deep learning architecture.",
      "Extracted spatial and temporal features from speech.",
      "Combined ResNet-101 feature extraction with BiLSTM.",
      "Integrated an attention mechanism for feature learning.",
      "Evaluated emotion classification on the SAVEE dataset.",
      "Investigated recognition across seven emotion categories.",
    ],
    architecture: [
      "Speech Audio",
      "Log-Mel Spectrogram",
      "Two-Stream ResNet-101",
      "Feature Fusion",
      "BiLSTM + Attention",
      "Emotion Classification",
    ],
  },
  {
    id: "proof-of-humanity",
    number: "02",
    title: "Proof of Humanity",
    subtitle: "Improved Consensus Algorithm for Leader Selection",
    qualification: "M.Tech Computer Engineering",
    university: "Sarvajanik University, India",
    year: "2023",
    icon: "blockchain",
    color: "bg-peach",
    description:
      "Research investigating blockchain consensus mechanisms and improved leader selection in decentralised peer-to-peer networks, with a focus on network security.",
    highlight: "Blockchain",
    highlightLabel: "Consensus and network security research",
    technologies: [
      "Python",
      "Blockchain",
      "Consensus Algorithms",
      "Distributed Systems",
      "Peer-to-Peer Networks",
    ],
    contributions: [
      "Investigated blockchain consensus mechanisms.",
      "Explored improved leader selection techniques.",
      "Studied decentralised network architecture.",
      "Evaluated approaches to peer-to-peer network security.",
    ],
    architecture: [
      "Peer-to-Peer Network",
      "Participant Evaluation",
      "Leader Selection",
      "Consensus Mechanism",
    ],
  },
] as const;

export const ACHIEVEMENTS = [
  {
    id: "industry",
    value: 5,
    suffix: "+",
    label: "Years of Industry Experience",
    description:
      "Professional experience in full stack software development.",
    icon: "briefcase",
    color: "bg-sage",
  },
  {
    id: "applications",
    value: 15,
    suffix: "+",
    label: "Web Applications Developed",
    description:
      "Building functional and database-driven web solutions.",
    icon: "code",
    color: "bg-peach",
  },
  {
    id: "interfaces",
    value: 20,
    suffix: "+",
    label: "Responsive Interfaces",
    description:
      "Designing accessible and user-friendly digital experiences.",
    icon: "monitor",
    color: "bg-white",
  },
  {
    id: "students",
    value: 150,
    suffix: "+",
    label: "Students Taught Annually",
    description:
      "Supporting undergraduate computer engineering education.",
    icon: "users",
    color: "bg-forest",
  },
  {
    id: "projects",
    value: 20,
    suffix: "+",
    label: "Technical Projects Supervised",
    description:
      "Guiding students through practical software development.",
    icon: "folder",
    color: "bg-peach",
  },
  {
    id: "mentorship",
    value: 50,
    suffix: "+",
    label: "Learners Mentored",
    description:
      "Supporting technical skills and professional development.",
    icon: "graduation",
    color: "bg-sage",
  },
  {
    id: "database",
    value: 10,
    suffix: "+",
    label: "Database Modules",
    description:
      "Implementing database-driven application functionality.",
    icon: "database",
    color: "bg-white",
  },
  {
    id: "masters",
    value: 2,
    suffix: "",
    label: "Master's Degrees",
    description:
      "Advanced qualifications in Computer Engineering and AI.",
    icon: "award",
    color: "bg-forest",
  },
] as const;
