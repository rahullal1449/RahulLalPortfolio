import { SkillGroup } from '@/types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    kanji: '言語',
    description: 'Core languages utilized across systems, algorithms, and application logic.',
    skills: [
      { name: 'Java', category: 'Object-Oriented & Core Logic' },
      { name: 'JavaScript', category: 'Full-Stack & Asynchronous Web' },
      { name: 'Python', category: 'AI, Computer Vision & Scripting' },
      { name: 'C', category: 'Low-level Systems & Memory Management' },
      { name: 'SQL', category: 'Relational Database Queries & Schema' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    kanji: 'フロントエンド',
    description: 'Modern, component-driven user interfaces, state management, and accessible styling.',
    skills: [
      { name: 'React.js', category: 'Component Architecture & Hooks' },
      { name: 'HTML5', category: 'Semantic Markup & Accessibility' },
      { name: 'CSS3', category: 'Responsive Layouts & Keyframes' },
      { name: 'Bootstrap', category: 'Rapid Grid & UI Prototyping' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    kanji: 'バックエンド',
    description: 'Scalable server-side architecture, HTTP services, and middleware.',
    skills: [
      { name: 'Node.js', category: 'Event-driven Runtime' },
      { name: 'Express.js', category: 'RESTful Routing & Middleware' },
      { name: 'REST APIs', category: 'API Contract Design & Integration' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    kanji: 'データベース',
    description: 'Document and relational data stores, schema design, and cloud instances.',
    skills: [
      { name: 'MongoDB', category: 'NoSQL Document Store' },
      { name: 'MongoDB Atlas', category: 'Managed Cloud Clustering' },
      { name: 'MySQL', category: 'Relational Schema & Normalization' },
    ],
  },
  {
    id: 'ai-cv',
    title: 'AI & Computer Vision',
    kanji: '人工知能・視覚',
    description: 'Computer vision pipelines, landmark extraction, and applied machine learning models.',
    skills: [
      { name: 'Machine Learning Fundamentals', category: 'Feature Extraction & Classification' },
      { name: 'OpenCV', category: 'Image Processing & Frame Manipulation' },
      { name: 'MediaPipe', category: 'Real-time Landmark Solutions' },
      { name: 'Hand-landmark Processing', category: 'Spatial Coordinate Normalization' },
      { name: 'Gesture Recognition', category: 'Confidence-based Classification' },
    ],
  },
  {
    id: 'cs-core',
    title: 'Computer Science Core',
    kanji: '理論基礎',
    description: 'Academic engineering principles underpinning robust software development.',
    skills: [
      { name: 'Data Structures & Algorithms', category: 'Complexity Analysis & Problem Solving' },
      { name: 'Object-Oriented Programming', category: 'Encapsulation, Polymorphism & Design' },
      { name: 'Database Management Systems', category: 'ACID Properties, Indexing & Transactions' },
      { name: 'Operating Systems', category: 'Concurrency, Process Lifecycle & Memory' },
      { name: 'Computer Networks', category: 'TCP/IP, HTTP/S, Sockets & Protocols' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    kanji: '開発ツール',
    description: 'Version control, developer environments, and collaborative workflows.',
    skills: [
      { name: 'Git', category: 'Version Control & Branching Workflows' },
      { name: 'GitHub', category: 'Repository Collaboration & CI/CD' },
      { name: 'VS Code', category: 'Developer Environment & Tooling' },
    ],
  },
];
