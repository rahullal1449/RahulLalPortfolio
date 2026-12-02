import { PortfolioData } from '@/types';

/**
 * SINGLE SOURCE OF TRUTH FOR PORTFOLIO CONTENT
 *
 * All personal details, skills, projects, timeline milestones, certificates,
 * social URLs, and resume configuration live here, completely separate from UI.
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
    bio: "I'm a Computer Science Engineering undergraduate at Chitkara University, focused on building practical software solutions through full-stack development, AI-powered applications, and computer vision. I enjoy turning ideas into working products and continuously improving my engineering skills.",
    philosophy:
      'Focus on maintainable code architecture, strict data integrity, intuitive user experiences, and bridging algorithmic rigor into practical applications.',
    learningFocus:
      'Deepening real-time computer vision inference on web clients, advanced graph algorithms, and distributed microservices architecture.',
    interests: [
      'Full-Stack Development',
      'AI-Powered Applications',
      'Computer Vision & Gesture Recognition',
      'Software Engineering Architecture',
      'Data Structures & Algorithms',
    ],
  },

  // Leave empty until verified URLs/addresses are ready; UI hides empty items automatically.
  socials: {
    email: 'rahullal798628@gmail.com',
    github: 'https://github.com/rahullal1449',
    linkedin: 'https://www.linkedin.com/in/rahullal-softwaredeveloper/',
  },

  resume: {
    fileName: 'Rahul_Lal_Resume.pdf',
    filePath: '/resume/Rahul_Lal_Resume.pdf',
    isAvailable: false,
    lastUpdated: '2026-10',
  },

  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      accent: 'blue',
      description: 'Core languages utilized across systems, algorithms, and application logic.',
      skills: [
        { name: 'Java', detail: 'Object-Oriented & Core Logic', matchTokens: ['java'] },
        { name: 'JavaScript', detail: 'Full-Stack & Asynchronous Web', matchTokens: ['javascript', 'react', 'node', 'express'] },
        { name: 'Python', detail: 'AI, Computer Vision & Scripting', matchTokens: ['python'] },
        { name: 'C', detail: 'Low-level Systems & Memory', matchTokens: ['c'] },
        { name: 'SQL', detail: 'Relational Queries & Schema', matchTokens: ['sql', 'mysql'] },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      accent: 'coral',
      description: 'Modern component-driven interfaces, state management, and responsive styling.',
      skills: [
        { name: 'React.js', detail: 'Component Architecture & Hooks', matchTokens: ['react.js', 'react'] },
        { name: 'HTML5', detail: 'Semantic Markup & Accessibility', matchTokens: ['html5', 'react.js'] },
        { name: 'CSS3', detail: 'Responsive Layouts & Motion', matchTokens: ['css3', 'css modules'] },
        { name: 'Bootstrap', detail: 'Rapid Grid & UI Prototyping', matchTokens: ['bootstrap'] },
      ],
    },
    {
      id: 'backend',
      title: 'Backend & APIs',
      accent: 'violet',
      description: 'Scalable server-side architecture, HTTP services, and middleware.',
      skills: [
        { name: 'Node.js', detail: 'Event-driven Runtime', matchTokens: ['node.js', 'node'] },
        { name: 'Express.js', detail: 'RESTful Routing & Middleware', matchTokens: ['express.js', 'express'] },
        { name: 'REST APIs', detail: 'API Contract Design & Integration', matchTokens: ['rest apis', 'rest'] },
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Storage',
      accent: 'mint',
      description: 'Document and relational data stores, schema design, and cloud instances.',
      skills: [
        { name: 'MongoDB', detail: 'NoSQL Document Store', matchTokens: ['mongodb'] },
        { name: 'MongoDB Atlas', detail: 'Managed Cloud Clustering', matchTokens: ['mongodb atlas', 'mongodb'] },
        { name: 'MySQL', detail: 'Relational Schema & Normalization', matchTokens: ['mysql', 'sql'] },
      ],
    },
    {
      id: 'ai-cv',
      title: 'AI & Computer Vision',
      accent: 'sun',
      description: 'Computer vision pipelines, landmark extraction, and applied ML models.',
      skills: [
        { name: 'Machine Learning Fundamentals', detail: 'Feature Extraction & Classification', matchTokens: ['machine learning', 'scikit-learn'] },
        { name: 'OpenCV', detail: 'Image Processing & Frame Capture', matchTokens: ['opencv'] },
        { name: 'MediaPipe', detail: 'Real-time Landmark Solutions', matchTokens: ['mediapipe'] },
        { name: 'Hand-landmark Processing', detail: 'Spatial Coordinate Normalization', matchTokens: ['mediapipe', 'hand-landmark'] },
        { name: 'Gesture Recognition', detail: 'Confidence-based Classification', matchTokens: ['gesture', 'mediapipe', 'opencv'] },
      ],
    },
    {
      id: 'cs-core',
      title: 'CS Fundamentals',
      accent: 'blue',
      description: 'Academic engineering principles underpinning robust software development.',
      skills: [
        { name: 'Data Structures & Algorithms', detail: 'Complexity & Problem Solving', matchTokens: ['algorithms', 'competitive', 'codebattlearena'] },
        { name: 'Object-Oriented Programming', detail: 'Encapsulation & Design', matchTokens: ['oop', 'java', 'python'] },
        { name: 'Database Management Systems', detail: 'ACID, Indexing & Transactions', matchTokens: ['mongodb', 'mysql', 'dbms'] },
        { name: 'Operating Systems', detail: 'Concurrency & Memory', matchTokens: ['operating systems'] },
        { name: 'Computer Networks', detail: 'TCP/IP, HTTP/S & Protocols', matchTokens: ['rest apis', 'networks'] },
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Workflow',
      accent: 'ink',
      description: 'Version control, developer environments, and collaborative workflows.',
      skills: [
        { name: 'Git', detail: 'Version Control & Branching', matchTokens: ['git'] },
        { name: 'GitHub', detail: 'Repository Collaboration', matchTokens: ['github'] },
        { name: 'VS Code', detail: 'Developer Environment', matchTokens: ['vs code'] },
      ],
    },
  ],

  projects: [
    {
      id: 'resqfood-ai',
      title: 'ResQFood AI',
      tagline: 'Bridging surplus food to communities in need through coordinated dispatch.',
      category: 'Full Stack',
      status: 'Integrated & Verified',
      problem:
        'Commercial kitchens, events, and food outlets regularly discard excess edible food, while local relief organizations often lack real-time visibility and coordinated dispatch to collect it safely before spoilage.',
      solution:
        'Built an integrated React, Node/Express, and MongoDB application connecting surplus food donors with community relief partners via structured listings, claim locks, and RESTful lifecycle tracking.',
      verifiedFeatures: [
        'Full-stack integration connecting React SPA with Node.js/Express REST APIs and MongoDB.',
        'Surplus food listing creation with quantity, perishability window, and collection details.',
        'Organization claim workflow enabling verified partners to reserve available listings.',
        'RESTful lifecycle state management across Active, Claimed, and Completed stages.',
        'MongoDB data persistence and indexing for status-based filtering.',
      ],
      result:
        'Delivered a working end-to-end full-stack platform with synchronized donor-to-partner state transitions and indexed MongoDB persistence.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'CSS3'],
      skillKeywords: ['react.js', 'react', 'node.js', 'node', 'express.js', 'express', 'mongodb', 'rest apis', 'rest', 'css3', 'javascript', 'dbms'],
      plannedFeatures: [
        'Automated geo-proximity matching to alert the closest relief teams.',
        'ML-based perishability estimation from food category and storage temperature.',
        'SMS / Push notification webhooks for urgent pickups.',
      ],
      technicalChallenges: [
        'Synchronizing listing status updates across asynchronous donor submissions and partner claim requests.',
        'Designing MongoDB schemas handling expiration windows and reservation lockouts.',
      ],
      lessonsLearned: [
        'Strengthened practical integration between React state lifecycles and Node/Express REST endpoints.',
        'Applied MongoDB indexing strategies for status-driven queries.',
      ],
      architectureFlow:
        'React SPA Client -> Express REST Middleware & Routes -> MongoDB Models -> Coordinated JSON State',
      demoType: 'interactive-network',
      githubUrl: '',
      demoUrl: '',
    },
    {
      id: 'signbridge-ai',
      title: 'SignBridge AI',
      tagline: 'AI-assisted sign-language learning and real-time gesture recognition.',
      category: 'AI & Computer Vision',
      status: 'Prototype & Active',
      problem:
        'Individuals learning sign language often lack accessible, immediate feedback on whether their hand posture, finger geometry, and orientation match target gestures accurately.',
      solution:
        'Engineered a Python computer vision pipeline combining OpenCV frame processing, MediaPipe 21-point 3D hand-landmark extraction, scale-invariant spatial normalization, and a trained ML classifier.',
      verifiedFeatures: [
        'OpenCV image frame capture and color-space preprocessing pipeline.',
        'MediaPipe Hands integration detecting 21 3D hand landmarks in real time.',
        'Geometric coordinate normalization invariant to hand scale and camera distance.',
        'Supervised ML classifier trained on custom-captured gesture landmark datasets.',
        'Confidence-based feedback engine plus dataset capture & model training scripts.',
      ],
      result:
        'Achieved real-time gesture prediction with confidence feedback and a repeatable dataset-to-training pipeline for sign practice.',
      techStack: ['Python', 'OpenCV', 'MediaPipe', 'Machine Learning', 'NumPy', 'Scikit-Learn'],
      skillKeywords: ['python', 'opencv', 'mediapipe', 'machine learning', 'scikit-learn', 'hand-landmark', 'gesture'],
      plannedFeatures: [
        'Continuous sentence-level gesture sequence modeling (LSTM / Transformer).',
        'Multi-hand simultaneous recognition for complex phrases.',
        'Browser-native WebAssembly / WebGL inference.',
      ],
      technicalChallenges: [
        'Normalizing raw pixel coordinates so recognition holds across varying camera distances.',
        'Reducing landmark jitter in low-light conditions without increasing inference latency.',
      ],
      lessonsLearned: [
        'Applied vector normalization and spatial geometry math to 3D hand landmarks.',
        'Built end-to-end CV feature engineering, dataset collection, and model validation workflows.',
      ],
      architectureFlow:
        'Webcam Frame -> OpenCV -> MediaPipe 21 Landmarks -> Spatial Normalizer -> ML Classifier -> Confidence UI',
      demoType: 'vision-pipeline',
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
      skillKeywords: ['react.js', 'react', 'node.js', 'node', 'express.js', 'express', 'mongodb atlas', 'mongodb', 'rest apis', 'rest', 'css modules', 'css3', 'javascript', 'algorithms', 'competitive', 'codebattlearena', 'dbms'],
      plannedFeatures: [
        'Sandboxed Docker code execution runner with strict CPU/memory limits.',
        'Real-time WebSocket multiplayer sync for live opponent status.',
        'Automated Elo rating and global leaderboard matchmaking.',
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

  // Verified milestones only — no fabricated internships or hackathons.
  experience: [
    {
      id: 'exp-chitkara',
      title: 'B.E. in Computer Science & Engineering',
      organization: 'Chitkara University, Himachal Pradesh',
      period: '2024 – 2028 (Third Year)',
      type: 'Education',
      summary:
        'Pursuing full-time Computer Science Engineering with a cumulative CGPA of 8.78. Core coursework includes Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networks.',
      tags: ['CGPA: 8.78', 'B.E. CSE', 'Core CS'],
    },
    {
      id: 'exp-codebattlearena',
      title: 'Designed & Built CodeBattleArena Platform',
      organization: 'Independent Engineering Project',
      period: '2025 – Present',
      type: 'Core Project',
      summary:
        'Engineered a full-stack competitive coding platform featuring authentication, problem catalogs, battle-room tracking, and MongoDB Atlas cloud persistence.',
      tags: ['React.js', 'Node.js', 'MongoDB Atlas', 'REST APIs'],
    },
    {
      id: 'exp-signbridge',
      title: 'Developed SignBridge AI Computer Vision Pipeline',
      organization: 'Independent AI / CV Project',
      period: '2025',
      type: 'Core Project',
      summary:
        'Created an AI-assisted gesture-recognition app with Python, OpenCV, and MediaPipe extracting 21 hand landmarks, normalizing spatial geometry, and delivering confidence-based feedback.',
      tags: ['Python', 'OpenCV', 'MediaPipe', 'Machine Learning'],
    },
    {
      id: 'exp-resqfood',
      title: 'Architected ResQFood AI Full-Stack Application',
      organization: 'Independent Full-Stack Project',
      period: '2025',
      type: 'Core Project',
      summary:
        'Built a surplus food-rescue web application integrating React, Express.js, and MongoDB to coordinate donor listings and partner claim workflows.',
      tags: ['React.js', 'Express.js', 'MongoDB', 'Full Stack'],
    },
    {
      id: 'exp-dsa',
      title: 'DSA & Systems Problem Solving',
      organization: 'Continuous Technical Practice',
      period: '2024 – Present',
      type: 'Technical Milestone',
      summary:
        'Consistent practice in Data Structures & Algorithms (trees, graphs, dynamic programming) alongside foundational systems programming in Java, C, and SQL.',
      tags: ['DSA', 'Java', 'C', 'SQL'],
    },
  ],

  // Empty until verified certificates with issuer, date, and verification link are provided.
  certificates: [],
};
