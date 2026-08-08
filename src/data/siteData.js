// ============================================================
// PORTFOLIO DATA — edit this file to update your website.
// All text and links live here so you don't need to touch the
// component code.
// ============================================================

export const siteInfo = {
  name: 'K Mukesh Kumar',
  logo: 'MK',
  title: 'Computer Science & Design Student | AI/ML Enthusiast',
  tagline:
    'Building practical solutions across AI, web development, backend systems and emerging technologies.',
  about:
    "I'm a third-year Computer Science and Design student passionate about Artificial Intelligence, Machine Learning, backend development, and building practical technology solutions. I enjoy turning ideas into working projects and exploring technologies across AI, web development, IoT, and software engineering. I'm continuously learning and looking for opportunities to apply my skills to real-world problems.",
  location: 'Chennai, India',
  email: 'mukeshkumar.k0628@gmail.com',
  github: 'https://github.com/mukeshkumark2806-eng',
  linkedin: 'https://www.linkedin.com/in/k-mukesh-kumar-264604402',
  resumeUrl: '/resume.pdf',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

// ---------- Skills ----------
export const skillCategories = [
  {
    category: 'Programming',
    skills: ['Java', 'Python', 'JavaScript'],
  },
  {
    category: 'Web Development',
    skills: ['React', 'HTML', 'CSS', 'REST API', 'Web Development'],
  },
  {
    category: 'Backend',
    skills: ['Spring Boot', 'Java'],
  },
  {
    category: 'AI/ML',
    skills: ['Artificial Intelligence', 'Machine Learning', 'LLM', 'RAG'],
  },
  {
    category: 'Database',
    skills: ['SQL', 'SQLite', 'Database Management'],
  },
  {
    category: 'Other',
    skills: ['Git', 'GitHub', 'IoT', 'Arduino', 'Figma', 'Canva', 'Blender', 'Unreal Engine 5'],
  },
]

// ---------- Projects ----------
// Filter categories: 'All', 'AI/ML', 'Web Dev', 'Backend'
export const projects = [
  {
    id: 'sportshield-ai',
    name: 'SportsShield AI',
    tagline: 'AI Anti-Piracy System for Live Media',
    category: 'AI/ML',
    description:
      'AI-powered anti-piracy system designed for live sports media broadcasting. Protects rights holders and content creators from illegal redistribution of live streams through real-time stream fingerprinting and digital content identification.',
    technologies: ['JavaScript', 'Python', 'AI/ML', 'REST API', 'Computer Vision'],
    github: 'https://github.com/mukeshkumark2806-eng/sportshield-ai',
    demo: 'https://sportshield-ai-gfnt.vercel.app/',
    featured: true,
    highlights: ['Live Stream Fingerprinting', 'Real-Time Takedown System', 'Broadcaster Protection Portal'],
    stats: { protectionRate: '99.4%', detectionSpeed: '< 1.2s' },
  },
  {
    id: 'promptcraft-ai',
    name: 'PromptCraft AI',
    tagline: 'AI-Powered Prompt Architecture Generator',
    category: 'AI/ML',
    description:
      'Advanced prompt engineering workbench built with Google Gemini API. Transforms raw user intent into structured, optimized system prompts, RAG instructions, and agent system persona definitions.',
    technologies: ['TypeScript', 'React', 'Gemini API', 'LLM', 'RAG'],
    github: 'https://github.com/mukeshkumark2806-eng/PromptCraftAI',
    demo: 'https://lnkd.in/g84jFrPw',
    featured: true,
    highlights: ['Gemini Pro Integration', 'Context Window Estimator', 'System Persona Templates'],
    stats: { optimizationGain: '4.2x', modelsSupported: '10+' },
  },
  {
    id: 'votewise-elite',
    name: 'VoteWise Elite',
    tagline: 'Smart Biometric & Secure Digital Voting System',
    category: 'Web Dev',
    description:
      'Next-generation digital voting ecosystem featuring secure user verification, real-time voter analytics, and anti-fraud tamper detection. Built for institutional and college elections.',
    technologies: ['Java', 'Spring Boot', 'SQL', 'React', 'REST API'],
    github: 'https://github.com/mukeshkumark2806-eng/VoteWise_Elite',
    demo: 'https://lnkd.in/gmxPGhr9',
    featured: false,
    highlights: ['Anti-Fraud Verification', 'Real-Time Analytics Dashboard', 'Encrypted Ballot Receipts'],
    stats: { securityRating: 'A+', latency: '45ms' },
  },
  {
    id: 'ecomirror-ai',
    name: 'EcoMirror AI',
    tagline: 'Environmental Intelligence & Carbon Diagnostics',
    category: 'AI/ML',
    description:
      'Environmental monitoring software leveraging machine learning models to analyze carbon footprint metrics, energy consumption patterns, and recommend actionable green efficiency strategies.',
    technologies: ['JavaScript', 'Machine Learning', 'Python', 'Chart.js'],
    github: 'https://github.com/mukeshkumark2806-eng/EcoMirror-AI',
    demo: 'https://lnkd.in/gWYEsE_D',
    featured: false,
    highlights: ['Carbon Diagnostics', 'Predictive Energy Model', 'Eco Insights Generator'],
    stats: { accuracy: '94.8%', energySaved: '~22%' },
  },
  {
    id: 'istudent',
    name: 'iStudent Portal',
    tagline: 'Comprehensive Academic Management Engine',
    category: 'Web Dev',
    description:
      'All-in-one student productivity and academic tracking web application. Features live attendance tracking, GPA calculator, course material hub, and instant notifications.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'SQLite', 'REST API'],
    github: 'https://github.com/mukeshkumark2806-eng/iStudent',
    demo: 'https://istudent.onrender.com/',
    featured: false,
    highlights: ['Live Attendance Matrix', 'Semester GPA Predictor', 'Course Resource Vault'],
    stats: { dailyUsers: '500+', uptime: '99.9%' },
  },
  {
    id: 'gdg-rmkec',
    name: 'GDG RMKEC Portal',
    tagline: 'Community Hub for Google Developer Student Club',
    category: 'Web Dev',
    description:
      'Official community portal for Google Developer Group (GDG) RMKEC chapter. Facilitates event registrations, hackathon project submissions, speaker announcements, and community leaderboards.',
    technologies: ['TypeScript', 'React', 'Tailwind', 'REST API'],
    github: 'https://github.com/mukeshkumark2806-eng/gdg-rmkec',
    demo: '',
    featured: false,
    highlights: ['Event Registration Engine', 'Hackathon Leaderboard', 'Speaker Showcase'],
    stats: { activeMembers: '1,200+', eventsHosted: '18+' },
  },
]

// ---------- Experience ----------
export const experience = [
  {
    role: 'AI & IoT Project Developer',
    organization: 'Academic Project Competitions & Research',
    duration: '2025 – Present',
    description: [
      'Engineered a Smart Traffic Management System integrating computer vision AI and IoT sensors to optimize urban traffic signal timings.',
      'Constructed a IoT Weather Station Model using Arduino microcontrollers and atmospheric sensors for smart agriculture monitoring.',
      'Developed Python data processing scripts and embedded system logic for real-time sensor telemetry.',
    ],
    technologies: ['Python', 'IoT', 'Arduino', 'OpenCV', 'Embedded C++'],
  },
  {
    role: 'AI & Machine Learning Developer',
    organization: 'Self-Directed & Open Source Projects',
    duration: '2024 – Present',
    description: [
      'Built end-to-end Machine Learning pipelines, integrating LLM APIs (Gemini, RAG) for specialized prompt generation and media protection.',
      'Explored backend engineering with Java Spring Boot and REST API architectures for high-throughput microservices.',
      'Participated in multiple competitive hackathons (MSME Hackathon, college tech symposiums) building functional prototypes under strict deadlines.',
    ],
    technologies: ['LLM', 'RAG', 'Spring Boot', 'JavaScript', 'SQL'],
  },
]

// ---------- Internship ----------
export const internship = {
  title: 'Networking Intern',
  organization: 'Insight Business Machines Pvt. Ltd.',
  location: 'Mumbai, India',
  duration: '16 May 2026 – 15 June 2026',
  description:
    'Hands-on internship in the Networking Domain. Gained practical experience in enterprise network topology, Cisco router configurations, subnetting, TCP/IP protocol stacks, firewall rules, and enterprise infrastructure troubleshooting.',
  skillsAcquired: ['Network Subnetting', 'Router & Switch Configuration', 'Cisco Packet Tracer', 'TCP/IP Diagnostics', 'Firewall Management'],
}

// ---------- Education ----------
export const education = [
  {
    college: 'R.M.K. Engineering College',
    degree: 'B.E. Computer Science & Design',
    year: '3rd Year Student',
    graduation: 'Expected 2028',
    cgpa: '8.06 CGPA',
    location: 'Chennai, India',
    coursework: ['Data Structures & Algorithms', 'Database Systems', 'Software Engineering', 'AI & Machine Learning', 'UI/UX Design Principles', 'Object Oriented Programming'],
  },
]

// ---------- Accomplishments ----------
export const accomplishments = [
  {
    title: 'MSME Hackathon Participant',
    category: 'Hackathon',
    desc: 'Selected to present innovation project solutions targeting micro, small, and medium enterprise challenges.',
    icon: 'Trophy',
  },
  {
    title: 'SportsShield AI Protection System',
    category: 'Innovation',
    desc: 'Architected live stream anti-piracy detection tool deployed live on Vercel platform.',
    icon: 'ShieldCheck',
  },
  {
    title: 'VoteWise Elite & iStudent Platforms',
    category: 'Full-Stack Project',
    desc: 'Designed and deployed dual digital voting and campus academic management engines.',
    icon: 'Code',
  },
  {
    title: 'College Technical Symposium Winner',
    category: 'Academic Competition',
    desc: 'Achieved recognition in project presentation & code debugging competitions across intra-college tech events.',
    icon: 'Award',
  },
]