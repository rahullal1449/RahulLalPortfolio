import { ProjectItem } from '@/types';

export const projectsData: ProjectItem[] = [
  {
    id: 'resqfood-ai',
    title: 'ResQFood AI',
    kanjiSub: '食糧救助',
    tagline: 'Bridging surplus food to communities in need through intelligent coordination.',
    problem: 'Commercial kitchens, events, and food outlets regularly discard excess edible food, while local relief communities and NGOs often lack real-time visibility and coordinated dispatch to collect it safely before spoilage.',
    description: 'A food-rescue application designed to support the connection between surplus food donors and people or organizations that can benefit from it. Integrates donor posting, request tracking, and centralized dispatch management.',
    verifiedFeatures: [
      'Full-stack client-server-database integration connecting React with Node/Express and MongoDB.',
      'Surplus food listing creation with quantity, perishability window, and collection requirements.',
      'Organization claim workflow allowing verified community partners to register requests.',
      'RESTful endpoints for listing lifecycle management (Active, Claimed, Completed).',
      'Data persistence and indexing on MongoDB for food items and location entities.',
    ],
    plannedFeatures: [
      'Automated geo-proximity matching algorithm to alert the closest relief teams.',
      'Machine learning perishability estimation based on temperature and category.',
      'SMS / Push notification webhook dispatch for urgent pickups.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'CSS3'],
    category: 'Full Stack',
    status: 'Integrated & Verified',
    demoType: 'interactive-network',
    architectureDiagram: {
      nodes: [
        { label: 'React SPA Client', type: 'client' },
        { label: 'Express REST API', type: 'server' },
        { label: 'MongoDB Database', type: 'database' },
        { label: 'Dispatch Coordinator', type: 'ai' },
      ],
      flow: 'Client Requests -> Express Middleware & Route Handlers -> MongoDB Mongoose Models -> Coordinated JSON Responses',
    },
    githubUrl: '', // Configured placeholder - update when public repository link is provided
    liveUrl: '', // Configured placeholder - update when deployed URL is provided
    technicalChallenges: [
      'Synchronizing food listing status updates across asynchronous donor submissions and claim requests.',
      'Designing clean MongoDB schema models that handle expiration timestamps and reservation lockouts.',
    ],
    lessonsLearned: [
      'Deepened practical full-stack integration between React state lifecycles and Node/Express backend endpoints.',
      'Gained experience with MongoDB aggregation and indexing strategies for status-based filtering.',
    ],
  },
  {
    id: 'signbridge-ai',
    title: 'SignBridge AI',
    kanjiSub: '手話架橋',
    tagline: 'AI-assisted sign-language learning and real-time gesture recognition.',
    problem: 'Individuals learning sign language often lack accessible, immediate feedback on whether their hand position, finger curvature, and orientation match the target gestures accurately.',
    description: 'An AI-assisted sign-language learning and gesture-recognition application combining computer vision and interactive practice. Captures camera frames, extracts spatial hand landmarks, and evaluates user gestures against trained models.',
    verifiedFeatures: [
      'Computer vision pipeline utilizing OpenCV for image frame extraction and color-space processing.',
      'MediaPipe Hands integration detecting 21 3D hand landmarks in real time.',
      'Geometric coordinate normalization to make gesture recognition invariant to hand distance and scale.',
      'Supervised machine-learning classification model trained on customized gesture datasets.',
      'Confidence-based feedback engine evaluating user accuracy against target sign configurations.',
      'End-to-end dataset capture scripts and model training workflow.',
    ],
    plannedFeatures: [
      'Continuous sentence-level gesture recognition and dynamic grammar parsing.',
      'Multi-hand simultaneous translation with temporal sequence modeling (LSTM / Transformer).',
      'WebAssembly / WebGL browser-native model deployment for low-latency client inference.',
    ],
    techStack: ['Python', 'OpenCV', 'MediaPipe', 'Machine Learning', 'NumPy', 'Scikit-Learn'],
    category: 'AI & Computer Vision',
    status: 'Prototype & Active',
    demoType: 'vision-pipeline',
    architectureDiagram: {
      nodes: [
        { label: 'Webcam Video Stream', type: 'client' },
        { label: 'MediaPipe 21-Landmark Extractor', type: 'ai' },
        { label: 'Coordinate Normalizer', type: 'ai' },
        { label: 'Trained ML Classifier', type: 'server' },
      ],
      flow: 'Video Frame -> MediaPipe 21 Hand Landmarks -> Translation Invariant Normalization -> Classifier Prediction -> Confidence Score Feedback',
    },
    githubUrl: '', // Configured placeholder
    liveUrl: '', // Configured placeholder
    technicalChallenges: [
      'Normalizing raw pixel coordinates so gestures remain identifiable regardless of hand distance from camera.',
      'Filtering jitter and noisy landmark coordinates in low-light environments without degrading response latency.',
    ],
    lessonsLearned: [
      'Understood the mathematics of spatial normalization and vector angle calculations for hand geometry.',
      'Gained deep familiarity with computer vision pipelines, feature engineering, and model validation.',
    ],
  },
  {
    id: 'codearena',
    title: 'CodeArena',
    kanjiSub: '電脳闘技場',
    tagline: 'Full-stack competitive coding platform centered on real-time problem-solving battles.',
    problem: 'Practicing algorithmic problems is often an isolated experience. CodeArena introduces head-to-head competitive challenge rooms where programmers test logic and problem-solving speed against peers.',
    description: 'A full-stack coding-battle platform designed around programming challenges, submissions, and competitive coding experiences. Features user authentication, problem catalogs, submission records, user statistics, and battle-room rooms.',
    verifiedFeatures: [
      'Full-stack architecture utilizing React frontend with Node/Express REST backend.',
      'MongoDB Atlas cloud database integration storing challenge problems, test cases, and user profiles.',
      'User authentication and session state management.',
      'Algorithmic problem catalog with constraints, sample test inputs, and expected outputs.',
      'Battle-room data structures enabling paired or group room creation and participant tracking.',
      'User submission history tracking submission timestamps, status, and completion time.',
    ],
    plannedFeatures: [
      'Sandboxed remote code execution engine (Docker containerized runner with memory/time limits).',
      'Real-time WebSocket multiplayer synchronization for live battle code diffs and opponent status.',
      'Automated competitive Elo rating and global leaderboard matchmaking.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'REST APIs', 'CSS Modules'],
    category: 'Competitive Tech',
    status: 'Integrated & Verified',
    demoType: 'code-arena-sim',
    architectureDiagram: {
      nodes: [
        { label: 'React Code Editor & Battle UI', type: 'client' },
        { label: 'Express Match & Room Service', type: 'server' },
        { label: 'MongoDB Atlas Cloud Cluster', type: 'database' },
        { label: 'Execution & Evaluator Engine', type: 'ai' },
      ],
      flow: 'User Join Room -> Room State Sync -> Code Submission -> Test Case Verification -> Stat & Room Update',
    },
    githubUrl: '', // Configured placeholder
    liveUrl: '', // Configured placeholder
    technicalChallenges: [
      'Structuring battle-room state and participant statuses to prevent desynchronization during challenge runs.',
      'Designing flexible MongoDB document schemas for dynamic test cases and submission outcomes.',
    ],
    lessonsLearned: [
      'Architecting multi-user state synchronization and API contracts for competitive environments.',
      'Handling cloud database connections securely with MongoDB Atlas and environment configurations.',
    ],
  },
];
