import { PortfolioData } from '@/types';

/**
 * SINGLE SOURCE OF TRUTH FOR PORTFOLIO CONTENT
 *
 * Synced with Rahul Lal's verified details & general resume PDF.
 * Empty strings ("") or empty arrays ([]) automatically hide those UI elements.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Rahul Lal',
    kanjiName: 'ラル・ラフル',
    initials: 'RL',
    photoUrl: '/assets/rahul-lal.jpg',
    role: 'Computer Science Engineering Student | Aspiring Software Engineer',
    branch: 'B.E. in Computer Science Engineering',
    college: 'Chitkara University, Himachal Pradesh',
    location: 'Himachal Pradesh, India',
    period: '2024 – 2028',
    graduationYear: '2028',
    level: 'Third-year undergraduate',
    cgpa: '8.78',
    careerObjective: 'Software Development Engineer (SDE) / Software Development Intern',
    headline: 'Building Intelligent Experiences. Engineering What Comes Next.',
    tagline:
      'I build software projects that combine full-stack engineering, intelligent systems, and interactive experiences.',
    bio: 'Computer Science Engineering undergraduate with a strong foundation in Data Structures and Algorithms, Object-Oriented Programming, DBMS, Operating Systems, and Computer Networks. Experienced in building full-stack web applications, REST APIs, and machine learning solutions through projects in Java, Python, C++, and JavaScript/TypeScript, with strong problem-solving and debugging skills.',
    philosophy:
      'Focus on maintainable code architecture, strict data integrity, intuitive user experiences, and bridging algorithmic rigor into practical applications.',
    learningFocus:
      'Deepening real-time computer vision inference, edge/IoT low-latency pipelines, advanced graph algorithms, and scalable backend systems.',
    interests: [
      'Full-Stack Development',
      'AI-Powered Applications',
      'Computer Vision & Gesture Recognition',
      'IoT & Real-Time Systems',
      'Data Structures & Algorithms',
    ],
  },

  socials: {
    email: 'rahullal798628@gmail.com',
    github: 'https://github.com/rahullal1449',
    linkedin: 'https://www.linkedin.com/in/rahullal-softwaredeveloper/',
    phone: '+91 7986289131',
  },

  resume: {
    fileName: 'Rahul_Lal_Resume.pdf',
    filePath: '/resume/Rahul_Lal_Resume.pdf',
    isAvailable: true,
    lastUpdated: '2026-12',
  },

  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      accent: 'blue',
      description: 'Core languages utilized across systems, algorithms, and application logic.',
      skills: [
        { name: 'Java', detail: 'Object-Oriented & Core Logic', matchTokens: ['java'] },
        { name: 'C++', detail: 'DSA & High-Performance Logic', matchTokens: ['c++', 'embedded c/c++'] },
        { name: 'Python', detail: 'AI, Computer Vision & Scripting', matchTokens: ['python'] },
        { name: 'C', detail: 'Low-level Systems & Embedded', matchTokens: ['c', 'embedded c/c++'] },
        { name: 'JavaScript', detail: 'Full-Stack & Asynchronous Web', matchTokens: ['javascript', 'react', 'node', 'express', 'next.js'] },
        { name: 'TypeScript', detail: 'Typed Full-Stack Engineering', matchTokens: ['typescript', 'react', 'next.js'] },
      ],
    },
    {
      id: 'web-backend',
      title: 'Web & Backend',
      accent: 'coral',
      description: 'Modern component-driven interfaces, real-time sockets, and RESTful backends.',
      skills: [
        { name: 'React.js', detail: 'Component Architecture & Hooks', matchTokens: ['react.js', 'react'] },
        { name: 'Next.js', detail: 'Full-Stack React Framework', matchTokens: ['next.js', 'next'] },
        { name: 'Vite', detail: 'Fast Frontend Build Tooling', matchTokens: ['vite'] },
        { name: 'Node.js', detail: 'Event-driven Runtime', matchTokens: ['node.js', 'node'] },
        { name: 'Express.js', detail: 'RESTful Routing & Middleware', matchTokens: ['express.js', 'express'] },
        { name: 'Socket.IO', detail: 'Real-Time Bidirectional Events', matchTokens: ['socket.io', 'real-time'] },
        { name: 'REST APIs', detail: 'API Design & Integration', matchTokens: ['rest apis', 'rest', 'api integration'] },
        { name: 'HTML5', detail: 'Semantic Markup & Accessibility', matchTokens: ['html5', 'html'] },
        { name: 'CSS3', detail: 'Responsive Layouts & Motion', matchTokens: ['css3', 'css', 'css modules'] },
        { name: 'Three.js', detail: 'Interactive 3D Web Graphics', matchTokens: ['three.js'] },
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Cloud',
      accent: 'mint',
      description: 'Relational, document, and real-time cloud data stores.',
      skills: [
        { name: 'SQL', detail: 'Relational Queries & Schema', matchTokens: ['sql', 'mysql'] },
        { name: 'MySQL', detail: 'Relational Schema & Normalization', matchTokens: ['mysql', 'sql'] },
        { name: 'MongoDB', detail: 'NoSQL Document Store', matchTokens: ['mongodb'] },
        { name: 'MongoDB Atlas', detail: 'Managed Cloud Clustering', matchTokens: ['mongodb atlas', 'mongodb'] },
        { name: 'Firebase', detail: 'Real-Time Cloud Sync & Auth', matchTokens: ['firebase'] },
      ],
    },
    {
      id: 'ai-cv-iot',
      title: 'AI, CV & Embedded IoT',
      accent: 'sun',
      description: 'Computer vision pipelines, ML classifiers, and low-latency edge sensors.',
      skills: [
        { name: 'Machine Learning (ML)', detail: 'Preprocessing & Evaluation', matchTokens: ['machine learning', 'ml', 'scikit-learn', 'random forest'] },
        { name: 'OpenCV', detail: 'Image Processing & Frame Capture', matchTokens: ['opencv'] },
        { name: 'MediaPipe', detail: 'Real-Time Hand Landmarks', matchTokens: ['mediapipe'] },
        { name: 'Scikit-Learn', detail: 'Random Forest & Classification', matchTokens: ['scikit-learn', 'random forest'] },
        { name: 'NumPy', detail: 'Numerical Vector Processing', matchTokens: ['numpy'] },
        { name: 'Embedded C/C++ (ESP32)', detail: 'Edge Sensor Processing & Alerts', matchTokens: ['esp32', 'embedded c/c++', 'max30100', 'mpu6050'] },
      ],
    },
    {
      id: 'cs-core',
      title: 'CS Fundamentals & Concepts',
      accent: 'violet',
      description: 'Academic engineering principles and real-time system concepts.',
      skills: [
        { name: 'Data Structures & Algorithms', detail: 'Complexity & Problem Solving', matchTokens: ['algorithms', 'dsa', 'competitive', 'codebattlearena'] },
        { name: 'Object-Oriented Programming', detail: 'Encapsulation & Design', matchTokens: ['oop', 'java', 'c++', 'python'] },
        { name: 'DBMS', detail: 'ACID, Indexing & Transactions', matchTokens: ['mongodb', 'mysql', 'dbms', 'sql'] },
        { name: 'Operating Systems', detail: 'Concurrency & Memory', matchTokens: ['operating systems'] },
        { name: 'Computer Networks', detail: 'TCP/IP, Subnetting & Protocols', matchTokens: ['computer networks', 'rest apis', 'socket.io'] },
        { name: 'Real-Time Systems', detail: 'Low-Latency Alerts & Sockets', matchTokens: ['real-time', 'socket.io', 'esp32'] },
        { name: 'Debugging & Performance', detail: 'Profiling & Optimization', matchTokens: ['debugging', 'optimization'] },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      accent: 'ink',
      description: 'Version control, developer environments, and collaborative workflows.',
      skills: [
        { name: 'Git', detail: 'Version Control & Branching', matchTokens: ['git'] },
        { name: 'GitHub', detail: 'Repository Collaboration', matchTokens: ['github'] },
        { name: 'VS Code', detail: 'Developer Environment', matchTokens: ['vs code', 'visual studio code'] },
      ],
    },
  ],

  projects: [
    {
      id: 'resqfood-ai',
      title: 'ResQFood AI',
      tagline: 'AI-Powered Food Redistribution Platform',
      category: 'Full Stack',
      status: 'Integrated & Verified',
      problem:
        'Commercial kitchens, restaurants, hotels, and event organizers regularly generate surplus food while NGOs and communities in need lack real-time visibility and coordinated pickup.',
      solution:
        'Developed a full-stack web platform connecting food donors with NGOs and people in need using React, Vite, Node.js/Express.js, MongoDB, Socket.IO, and REST APIs with modular components separating business logic from the UI.',
      verifiedFeatures: [
        'Full-stack React frontend + Node.js/Express.js REST API + MongoDB integration.',
        'System design featuring real-time food listings and intelligent donor–receiver matching logic.',
        'Pickup coordination and delivery tracking powered by Socket.IO and REST APIs.',
        'Modular, reusable React components keeping business logic separate from UI for easy scaling.',
      ],
      result:
        'Built an end-to-end food redistribution platform supporting real-time listings, donor–receiver matching, and coordinated delivery tracking.',
      techStack: [
        'React',
        'Vite',
        'Three.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Socket.IO',
        'REST APIs',
        'AI-Based Matching',
      ],
      skillKeywords: [
        'react',
        'react.js',
        'vite',
        'three.js',
        'node.js',
        'node',
        'express.js',
        'express',
        'mongodb',
        'socket.io',
        'rest apis',
        'rest',
        'javascript',
        'real-time',
        'dbms',
      ],
      plannedFeatures: [
        'Automated geo-proximity routing optimization for volunteer fleets.',
        'ML-based perishability estimation from food category and storage temperature.',
      ],
      technicalChallenges: [
        'Synchronizing real-time listing status updates across asynchronous donor posts and NGO claims.',
        'Structuring Socket.IO events alongside MongoDB state transitions cleanly.',
      ],
      lessonsLearned: [
        'Separated UI presentation from REST/Socket business logic for maintainability.',
        'Designed MongoDB indexing and real-time event flows for food-rescue coordination.',
      ],
      architectureFlow:
        'React + Vite Client -> Express REST + Socket.IO Server -> MongoDB -> Real-Time Donor/NGO Sync',
      demoType: 'interactive-network',
      githubUrl: '',
      demoUrl: '',
    },
    {
      id: 'signbridge-ai',
      title: 'SignBridge AI',
      tagline: 'AI-Based Sign Language Recognition',
      category: 'AI & Computer Vision',
      status: 'Prototype & Active',
      problem:
        'Communication barriers between sign-language users and people unfamiliar with sign language—especially across English, Hindi, and Punjabi contexts—limit everyday accessibility.',
      solution:
        'Developed an AI-powered accessibility solution in Python that extracts hand landmarks using MediaPipe and OpenCV, processes spatial vectors with NumPy, and classifies gestures via a Random Forest classifier (Scikit-learn).',
      verifiedFeatures: [
        'Real-time hand-landmark extraction pipeline built with MediaPipe and OpenCV.',
        'Vector processing with NumPy and supervised Random Forest classification (Scikit-learn).',
        'Accessibility focus spanning English, Hindi, and Punjabi communication contexts.',
        'Data preprocessing and model evaluation workflow improving classification accuracy and consistency.',
      ],
      result:
        'Delivered real-time sign gesture classification with confidence feedback and an evaluated Random Forest dataset-to-inference pipeline.',
      techStack: ['Python', 'OpenCV', 'MediaPipe', 'Scikit-learn', 'Random Forest', 'NumPy'],
      skillKeywords: [
        'python',
        'opencv',
        'mediapipe',
        'scikit-learn',
        'random forest',
        'numpy',
        'machine learning',
        'ml',
        'gesture',
      ],
      plannedFeatures: [
        'Continuous sentence-level gesture sequence modeling (LSTM / Transformer).',
        'Browser-native WebAssembly / WebGL inference.',
      ],
      technicalChallenges: [
        'Normalizing raw landmark coordinates across varying camera distances and lighting.',
        'Balancing preprocessing noise reduction with low-latency frame feedback.',
      ],
      lessonsLearned: [
        'Applied coordinate normalization and Random Forest evaluation on multi-class hand geometry data.',
        'Built reproducible dataset capture, preprocessing, and testing workflows.',
      ],
      architectureFlow:
        'Webcam Frame -> OpenCV -> MediaPipe Landmarks -> NumPy Normalizer -> Random Forest (Scikit-learn)',
      demoType: 'vision-pipeline',
      githubUrl: '',
      demoUrl: '',
    },
    {
      id: 'guardiancare-ai',
      title: 'GuardianCare AI',
      tagline: 'Smart Health Monitoring & Emergency Detection',
      category: 'IoT & Embedded AI',
      status: 'Prototype & Active',
      problem:
        'Patients and elderly individuals at risk of sudden vitals drops, falls, or prolonged inactivity need continuous low-latency monitoring and immediate emergency alerts.',
      solution:
        'Designed an IoT healthcare monitoring system using ESP32 edge processing with MAX30100 (heart rate & SpO2) and MPU6050 (motion/fall detection) sensors, paired with a Next.js and Firebase real-time dashboard design.',
      verifiedFeatures: [
        'On-device sensor data processing on ESP32 in Embedded C/C++ for low-latency alerts.',
        'Vital signs tracking architecture covering heart rate and SpO2 (MAX30100).',
        'Fall detection and abnormal inactivity anomaly detection logic (MPU6050).',
        'Real-time Next.js + Firebase dashboard plan integrating wearable telemetry and status visualization.',
      ],
      result:
        'Engineered an edge-to-cloud health monitoring architecture combining real-time anomaly detection with low-latency emergency alerting.',
      techStack: ['ESP32', 'MAX30100', 'MPU6050', 'Next.js', 'Firebase', 'JavaScript', 'Embedded C/C++'],
      skillKeywords: [
        'esp32',
        'max30100',
        'mpu6050',
        'next.js',
        'next',
        'firebase',
        'javascript',
        'embedded c/c++',
        'c++',
        'c',
        'real-time',
      ],
      plannedFeatures: [
        'Automated caregiver SMS/call escalation gateway.',
        'Longitudinal health anomaly trend analytics.',
      ],
      technicalChallenges: [
        'Filtering raw accelerometer spikes on ESP32 to distinguish real falls from normal motion.',
        'Minimizing alert latency between edge sensor triggers and cloud dashboard updates.',
      ],
      lessonsLearned: [
        'Designed edge-first sensor processing loops on ESP32 in Embedded C/C++.',
        'Integrated hardware telemetry concepts with Next.js and Firebase real-time state.',
      ],
      architectureFlow:
        'MAX30100 + MPU6050 -> ESP32 Edge Filter (C/C++) -> Firebase Real-Time Sync -> Next.js Dashboard',
      demoType: 'none',
      githubUrl: '',
      demoUrl: '',
    },
    {
      id: 'codebattlearena',
      title: 'CodeBattleArena',
      tagline: 'Full-stack competitive coding platform centered on challenge rooms.',
      category: 'Competitive Tech',
      status: 'Integrated & Verified',
      problem:
        'Practicing algorithmic problems is typically isolated; learners benefit from structured challenge rooms where they can test problem-solving speed and track submissions.',
      solution:
        'Developed a full-stack React, Node/Express, and MongoDB Atlas platform with user authentication, problem catalogs, submission tracking, user stats, and battle-room state management.',
      verifiedFeatures: [
        'React frontend paired with Node.js/Express REST services.',
        'MongoDB Atlas cloud database storing challenges, test cases, profiles, and submissions.',
        'User authentication and session state handling.',
        'Algorithmic problem catalog with constraints and sample test cases.',
        'Battle-room data structures supporting room creation, participant tracking, and submission history.',
      ],
      result:
        'Built an integrated competitive challenge environment persisting rooms, user stats, and submission records in MongoDB Atlas.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'REST APIs', 'CSS Modules'],
      skillKeywords: [
        'react.js',
        'react',
        'node.js',
        'node',
        'express.js',
        'express',
        'mongodb atlas',
        'mongodb',
        'rest apis',
        'rest',
        'css modules',
        'css3',
        'javascript',
        'algorithms',
        'dsa',
        'competitive',
        'codebattlearena',
        'dbms',
      ],
      plannedFeatures: [
        'Sandboxed Docker code execution runner with strict CPU/memory limits.',
        'Real-time WebSocket multiplayer sync for live opponent status.',
      ],
      technicalChallenges: [
        'Keeping battle-room participant state synchronized across challenge runs.',
        'Designing flexible MongoDB Atlas schemas for varied test cases and submission statuses.',
      ],
      lessonsLearned: [
        'Architected multi-user room models and REST contracts for competitive workflows.',
        'Managed cloud database security and connection pooling with MongoDB Atlas.',
      ],
      architectureFlow:
        'React Editor & Room UI -> Express Room & Submission API -> MongoDB Atlas Cloud -> Evaluator State',
      demoType: 'code-arena-sim',
      githubUrl: '',
      demoUrl: '',
    },
  ],

  experience: [
    {
      id: 'exp-chitkara',
      title: "Bachelor's in Computer Science Engineering",
      organization: 'Chitkara University, Himachal Pradesh',
      period: '2024 – 2028 (Third Year)',
      type: 'Education',
      summary:
        'Pursuing full-time Computer Science Engineering with a cumulative CGPA of 8.78. Core coursework includes DSA, OOP, DBMS, Operating Systems, and Computer Networks.',
      tags: ['CGPA: 8.78', 'B.E. CSE', 'Core CS'],
    },
    {
      id: 'exp-guardiancare',
      title: 'Designed GuardianCare AI Health Monitoring System',
      organization: 'IoT & Embedded AI Project',
      period: '2025 – Present',
      type: 'Core Project',
      summary:
        'Built an ESP32 edge-processing architecture tracking heart rate, SpO2, fall detection, and inactivity anomalies with Next.js and Firebase integration.',
      tags: ['ESP32', 'Embedded C/C++', 'Next.js', 'Firebase'],
    },
    {
      id: 'exp-resqfood',
      title: 'Built ResQFood AI Food Redistribution Platform',
      organization: 'Full-Stack Web Project',
      period: '2025',
      type: 'Core Project',
      summary:
        'Developed a full-stack React, Node/Express, MongoDB, and Socket.IO platform connecting food donors with NGOs through real-time listings and pickup coordination.',
      tags: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
    },
    {
      id: 'exp-signbridge',
      title: 'Developed SignBridge AI Gesture Recognition',
      organization: 'AI & Computer Vision Project',
      period: '2025',
      type: 'Core Project',
      summary:
        'Created a Python accessibility solution using MediaPipe, OpenCV, NumPy, and a Random Forest classifier (Scikit-learn) across English, Hindi, and Punjabi contexts.',
      tags: ['Python', 'OpenCV', 'MediaPipe', 'Scikit-learn'],
    },
    {
      id: 'exp-codebattlearena',
      title: 'Designed & Built CodeBattleArena Platform',
      organization: 'Competitive Coding Project',
      period: '2025 – Present',
      type: 'Core Project',
      summary:
        'Engineered a full-stack competitive coding platform featuring authentication, problem catalogs, battle-room tracking, and MongoDB Atlas cloud persistence.',
      tags: ['React.js', 'Node.js', 'MongoDB Atlas', 'REST APIs'],
    },
    {
      id: 'exp-dsa',
      title: 'DSA & Systems Problem Solving',
      organization: 'Continuous Technical Practice',
      period: '2024 – Present',
      type: 'Technical Milestone',
      summary:
        'Consistent problem solving in Data Structures & Algorithms (trees, graphs, dynamic programming) in Java, C++, Python, C, and SQL.',
      tags: ['DSA', 'Java', 'C++', 'Python'],
    },
  ],

  certificates: [
    {
      id: 'cert-infosys-network-fundamentals',
      title: 'Network Fundamentals',
      issuer: 'Infosys',
      date: '',
      verifyUrl: '',
    },
    {
      id: 'cert-infosys-network-plus',
      title: 'Computer Network+: IP Addressing Schemes and Subnetting',
      issuer: 'Infosys',
      date: '',
      verifyUrl: '',
    },
    {
      id: 'cert-infosys-swe',
      title: 'Software Engineering Fundamentals – Software Development and Testing',
      issuer: 'Infosys',
      date: '',
      verifyUrl: '',
    },
    {
      id: 'cert-udemy-cyber',
      title: 'Cyber Security: Information Security, Threats, ChatGPT Combat Cyber',
      issuer: 'Udemy',
      date: '',
      verifyUrl: '',
    },
  ],
};
