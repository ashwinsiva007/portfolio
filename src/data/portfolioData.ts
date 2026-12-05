import { Project, SkillCategory, ExperienceItem, AchievementItem, ServiceItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Ashwin Sivaram',
  headline: 'AI & Data Science Developer | Problem Solver | Technology Enthusiast',
  tagline: 'Minimal in appearance. Powerful in identity. Intelligent in execution.',
  introduction: "Hey, I'm Ashwin Sivaram — AI & Data Science developer passionate about transforming ideas into intelligent, practical, and impactful technology solutions. I enjoy exploring emerging technologies, solving challenging problems, and building applications that make a difference.",
  education: {
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    institution: 'Sri Shakthi Institute of Engineering and Technology (SIET)',
    location: 'Coimbatore, Tamil Nadu, India',
    status: 'Second Year | CGPA: 8.50'
  },
  links: {
    github: 'https://github.com/ashwinsiva007',
    linkedin: 'https://linkedin.com/in/ashwin-sivaram-55010836b',
    email: 'ashwinsivaram007@gmail.com'
  },
  contactSheetEndpoint: 'https://script.google.com/macros/s/AKfycbyyh5KBmvRY6Pg35Uxj5ycxQFUEh6jjAUyHQGfjBBYfo2PxU5pLjmVL95dqSbRngb4T/exec',
  avatarVisual: '/assets/images/profile.png'
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    skills: ['Python', 'SQL']
  },
  {
    title: 'Data Science and Analytics',
    skills: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Exploratory Data Analysis',
      'Data Cleaning and Visualization'
    ]
  },
  {
    title: 'Machine Learning and AI',
    skills: [
      'Scikit-learn',
      'Machine Learning',
      'Predictive Modelling',
      'Computer Vision',
      'AI Application Development'
    ]
  },
  {
    title: 'Development and Tools',
    skills: [
      'Git',
      'GitHub',
      'Google Colab',
      'VS Code',
      'Firebase'
    ]
  }
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    company: 'Thiranex',
    role: 'Data Science Intern',
    period: 'Internship Engagement',
    type: 'Practical Industry Experience',
    description: 'Engaged in core data science pipelines, Exploratory Data Analysis, and predictive machine learning models using Python and foundational data analytics libraries.',
    contributions: [
      'Performed robust data cleaning, missing value imputation, and normalization on tabular datasets.',
      'Conducted Exploratory Data Analysis (EDA) and generated statistical visualizations using Matplotlib & Seaborn.',
      'Developed and evaluated predictive machine learning models, including retail sales prediction and classification benchmarks.',
      'Applied Scikit-learn algorithms with cross-validation to assess predictive accuracy.'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'EDA']
  }
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'ai-dashcam-pro',
    title: 'AI-Powered DashCam Pro — Road Safety',
    subtitle: 'Intelligent driver monitoring and road hazard alert system',
    category: 'Computer Vision & AI',
    status: 'Active Project',
    thumbnail: '/assets/images/project-dashcam.png',
    githubUrl: 'https://github.com/ashwinsiva007/ai-powered-dashcam',
    description: 'An intelligent road safety monitoring solution that utilizes computer vision and AI algorithms to analyze driver behaviour in real-time, actively detecting fatigue, inattention, and road risks before accidents occur.',
    features: [
      'Driver drowsiness detection using facial landmark geometry',
      'Eye Aspect Ratio (EAR) and mouth movement monitoring for micro-sleep and yawning',
      'Mobile phone usage and driver distraction detection in the cabin',
      'Seatbelt compliance monitoring concepts',
      'Impact detection and audio-visual alert dispatch',
      'Emergency SOS notifications and ambulance priority golden corridor concepts'
    ],
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'SciPy', 'Firebase']
  },
  {
    id: 'skill-pulse',
    title: 'Skill Pulse — AI Career & Skill Analysis Platform',
    subtitle: 'Career enablement, ATS resume builder and opportunity discovery',
    category: 'Web & AI Platform',
    status: 'Evolving Project',
    isOngoing: true,
    thumbnail: '/assets/images/project-resume.png',
    githubUrl: 'https://github.com/ashwinsiva007/skill_pulse',
    description: 'A career-oriented platform designed to empower job seekers and students to understand their technical skills, bridge domain gaps, build ATS-optimized resumes, and discover relevant job and hackathon opportunities.',
    features: [
      'Comprehensive candidate skill inventory and analysis',
      'Profile-based career discovery and role alignment scoring',
      'ATS-oriented structured questionnaire resume generation',
      'Live job and internship opportunity discovery with cleaned descriptions',
      'Hackathon and student competition ingestion engine',
      'Career development support and personalized opportunity matching'
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase']
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'road-safety-hackathon',
    title: 'Road Safety Hackathon 2026',
    organization: 'AI & Road Safety Hackathon Initiative',
    category: 'Hackathon Participation',
    description: 'Participated in the Road Safety Hackathon 2026 with the AI-Powered DashCam Pro system, focusing on real-time driver fatigue monitoring and accident reduction.',
    highlight: 'Featured Project'
  },
  {
    id: 'msme-ai-solution',
    title: 'MSME AI Solution Development',
    organization: 'Technology Innovation Initiative',
    category: 'Project Development',
    description: 'Explored and engineered practical AI-based solution prototypes designed to solve practical workflows and efficiency challenges.',
    highlight: 'Solution Prototype'
  },
  {
    id: 'thiranex-internship-exp',
    title: 'Data Science Internship Completion',
    organization: 'Thiranex',
    category: 'Industry Experience',
    description: 'Successfully completed the practical Data Science internship focusing on data cleaning, exploratory analysis, and machine learning prediction.',
    highlight: 'Certified'
  },
  {
    id: 'asi-vp-leadership',
    title: 'Vice President — Analytics Society of India (ASI)',
    organization: 'Sri Shakthi Institute of Engineering and Technology Student Chapter',
    category: 'Student Leadership',
    description: 'Serving as the Vice President of the ASI Student Chapter at SIET, organizing analytics sessions, collaborative peer groups, and technical activities.',
    highlight: 'Executive Role'
  },
  {
    id: 'workshops-activities',
    title: 'Technical Workshops & Collaborative Activities',
    organization: 'Academic & Campus Initiatives',
    category: 'Community Engagement',
    description: 'Actively participating in technical coding workshops, study circles, and peer hackathon collaborations to foster hands-on learning.',
    highlight: 'Continuous Learning'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'python-dev',
    number: '01',
    title: 'Python Development',
    description: 'Developing practical, clean, and maintainable Python-based applications and automation scripts tailored to solve specific problem requirements.',
    deliverables: ['Custom Python scripts', 'API integrations', 'Modular backend logic']
  },
  {
    id: 'data-analytics',
    number: '02',
    title: 'Data Analytics',
    description: 'Cleaning, exploring, analyzing, and visualizing complex datasets to extract meaningful patterns, correlations, and actionable insights.',
    deliverables: ['Exploratory Data Analysis (EDA)', 'Data preprocessing & cleaning', 'Visual statistical reporting']
  },
  {
    id: 'machine-learning',
    number: '03',
    title: 'Machine Learning',
    description: 'Building, training, evaluating, and experimenting with predictive machine learning models to solve regression and classification tasks.',
    deliverables: ['Predictive modeling pipelines', 'Feature engineering', 'Model performance evaluation']
  },
  {
    id: 'ai-app-dev',
    number: '04',
    title: 'AI Application Development',
    description: 'Developing intelligent software solutions integrating computer vision, real-time landmark tracking, and AI-enabled decision logic.',
    deliverables: ['Computer vision systems', 'Real-time alert pipelines', 'Intelligent software features']
  },
  {
    id: 'software-prototyping',
    number: '05',
    title: 'Software Prototyping',
    description: 'Transforming technical concepts into functional, interactive application prototypes ready for testing, user feedback, and iteration.',
    deliverables: ['Rapid functional prototypes', 'Proof of concept development', 'Architecture planning']
  }
];
