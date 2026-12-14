import PropTypes from 'prop-types';
import { createContext, useContext } from 'react';

const ProjectsContext = createContext();

// Static project data — replaces backend API fetch.
// Fields match the backend schema consumed by Projects.jsx / Project.jsx.
const PROJECTS = [
  {
    title: 'Documentra',
    category: 'AI & SaaS',
    featured: true,
    description:
      'Flagship AI-powered document generation platform in active development for over a year. Features a visual drag-and-drop editor, streaming LLM pipelines (OpenAI, Gemini), DOCX/PDF export, and subscription billing.',
    features: [
      'Visual drag-and-drop document editor (GrapesJS + Fabric.js)',
      'Streaming AI generation with OpenAI and Gemini',
      'DOCX/PDF export pipeline and Paddle subscription payments',
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'GrapesJS', 'Fabric.js', 'Node.js', 'MongoDB', 'OpenAI', 'Gemini', 'Paddle', 'Docker'],
    deployedUrl: 'https://documentra.app',
    githubLink: '',
    duration: '2025 – Present',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Sniffle',
    category: 'Developer Tools',
    featured: true,
    description:
      'Local HTTP(S) traffic inspector built as a mitmproxy addon: live request/response viewing, request editing and replay, intercept mode, filtering, export to JSON/CSV/cURL, and an auto-launched browser workspace.',
    features: [
      'Live traffic capture via mitmproxy addon hooks',
      'Request editing, replay, and side-by-side comparison',
      'Local web UI with token auth, auto-launches Chrome/Edge',
    ],
    tools: ['Python', 'mitmproxy', 'http.server'],
    deployedUrl: '',
    githubLink: '',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Courses Management System',
    category: 'Full-Stack Apps',
    featured: true,
    description:
      'Platform to upload and manage courses, enroll students, and manage access for paying users.',
    features: [
      'Course creation and content management',
      'Student enrollment and paid access control',
    ],
    tools: ['Next.js', 'TypeScript', 'Payments'],
    deployedUrl: 'https://sunrise-english-language-and-skill.onrender.com',
    githubLink: 'https://github.com/salimkhandev/Courses-Management-System',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'TuneFlow — A Modern Music App',
    category: 'Full-Stack Apps',
    featured: false,
    description:
      'Web-based music app built with Next.js and the Saavn API, delivered as an installable PWA.',
    features: [
      'Music streaming via Saavn API',
      'Installable PWA experience',
    ],
    tools: ['Next.js', 'JavaScript', 'Saavn API', 'PWA'],
    deployedUrl: 'https://tune-flow-a-music-app.vercel.app',
    githubLink: 'https://github.com/salimkhandev/TuneFlow-a-music-web-app-PWA',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'ZaiqaNow',
    category: 'Full-Stack Apps',
    featured: true,
    description:
      'Full-stack MERN restaurant food ordering system with customer ordering, staff order management, admin panel, Stripe payments, and a Gemini AI chatbot — built mobile-first.',
    features: [
      'Customer ordering and staff management',
      'Stripe payments and Gemini AI chatbot',
      'Mobile-first responsive design',
    ],
    tools: ['MongoDB', 'Express', 'React', 'Node.js', 'Stripe', 'Gemini API'],
    deployedUrl: '',
    githubLink: '',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'GHSS Luqman Banda Management System',
    category: 'Client & Web',
    featured: false,
    description:
      'Official management website for GHSS Luqman Banda, with Robot Framework/Selenium test automation coverage.',
    features: [
      'School management website',
      'Automated test suite with Robot Framework + Selenium',
    ],
    tools: ['JavaScript', 'Robot Framework', 'Selenium'],
    deployedUrl: 'https://ghss-management.vercel.app',
    githubLink: 'https://github.com/salimkhandev/GHSS-Management',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'ChattersSocket - Real-Time Chat App',
    category: 'Full-Stack Apps',
    featured: true,
    description:
      'Real-time chat application with socket-based messaging, private/group chats, and an installable PWA experience.',
    features: [
      'Real-time private & group chat with Socket.IO',
      'Installable PWA',
    ],
    tools: ['JavaScript', 'Node.js', 'Socket.IO'],
    deployedUrl: 'https://chatters-socket-frontend.vercel.app',
    githubLink: 'https://github.com/salimkhandev/ChattersSocket',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Portfolio Website',
    category: 'Client & Web',
    featured: false,
    description:
      'Personal portfolio website built with React, featuring dynamic skills/projects management and admin panel.',
    features: [
      'Dynamic skills and projects showcase',
      'Admin panel for content management',
    ],
    tools: ['React', 'JavaScript', 'Node.js/Express', 'MongoDB'],
    deployedUrl: 'https://salimkhan.pro',
    githubLink: 'https://github.com/salimkhandev/portfolio',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Background Remover',
    category: 'AI & SaaS',
    featured: false,
    description:
      'Web app that removes image backgrounds via the remove.bg API, with separate frontend and Node.js/Express backend handling uploads.',
    features: [
      'Image upload and background removal via remove.bg API',
      'Separate frontend and Express backend',
    ],
    tools: ['JavaScript', 'Node.js', 'Express', 'remove.bg API'],
    deployedUrl: '',
    githubLink: '',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Zakir Tahmeel — Delivery Order System',
    category: 'Full-Stack Apps',
    featured: true,
    description:
      'Logistics delivery order management and printing system with customer invoice views, QR generation, and admin user management.',
    features: [
      'Delivery order creation and printing',
      'Customer invoice views with QR codes',
      'Admin user management',
    ],
    tools: ['Next.js', 'TypeScript', 'Supabase', 'PWA'],
    deployedUrl: 'https://amr-tameel-invoice.vercel.app',
    githubLink: 'https://github.com/salimkhandev/zakir-tahmeel-delivery-order-system',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Fast.Taxi100',
    category: 'Client & Web',
    featured: false,
    description:
      'Official website for a motorcycle ride-hailing service.',
    features: ['Service showcase website'],
    tools: ['TypeScript', 'Next.js'],
    deployedUrl: 'https://fast-taxi100.vercel.app',
    githubLink: 'https://github.com/salimkhandev/fast.taxi100',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Home Sofa',
    category: 'Client & Web',
    featured: false,
    description:
      'E-commerce site showcasing and selling physical shop materials.',
    features: ['Product showcase and sales'],
    tools: ['JavaScript', 'React'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/Home-Sofa',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Alamdar Online English Academy',
    category: 'Client & Web',
    featured: false,
    description: 'Website for an online English academy.',
    features: ['Academy showcase website'],
    tools: ['TypeScript', 'Next.js'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/alamdar-online-english-academy',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Al Imran Lab',
    category: 'Client & Web',
    featured: false,
    description: 'Lab test report management system.',
    features: ['Lab report management'],
    tools: ['JavaScript', 'Node.js'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/al-imran-lab',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Dr. Haider Ali Khan — Neurosurgeon',
    category: 'Client & Web',
    featured: false,
    description: 'Medical practice website.',
    features: ['Medical practice showcase'],
    tools: ['TypeScript', 'Next.js'],
    deployedUrl: 'https://dr-haider-ali-khan-neurosurgeon.vercel.app',
    githubLink: 'https://github.com/salimkhandev/Health-Next-Dr.-Haider-Ali-Khan-Neurosurgeon',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Dr. Javeed Khan',
    category: 'Client & Web',
    featured: false,
    description: 'Medical website.',
    features: ['Medical website'],
    tools: ['HTML', 'CSS', 'JavaScript'],
    deployedUrl: 'https://dr-javeed-khan.vercel.app',
    githubLink: 'https://github.com/salimkhandev/dr-javeed-khan',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Brave Tyres',
    category: 'Client & Web',
    featured: false,
    description: 'Business website.',
    features: ['Business showcase website'],
    tools: ['JavaScript'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/Brave-Tyres',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Machine Learning',
    category: 'Systems & Experiments',
    featured: false,
    description: 'AI/ML, ANN and CNN experiments.',
    features: ['ANN/CNN model experiments'],
    tools: ['Python', 'Jupyter', 'TensorFlow/PyTorch'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/Machine-Learning',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Computer Graphics',
    category: 'Systems & Experiments',
    featured: false,
    description: 'OpenGL graphics projects and experiments.',
    features: ['OpenGL graphics experiments'],
    tools: ['C', 'OpenGL'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/ComputerGraphics',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Travel Destinations',
    category: 'Client & Web',
    featured: false,
    description: 'App to search places and discover top attractions.',
    features: ['Place search and attraction discovery'],
    tools: ['TypeScript', 'Next.js'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/Travel-Destinations',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'ICP GPA Calculator',
    category: 'Systems & Experiments',
    featured: false,
    description: 'PWA for GPA calculation.',
    features: ['GPA calculation tool'],
    tools: ['JavaScript', 'PWA'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/ICP-GPA-Calculator-PWA',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Snake Game Offline PWA',
    category: 'Systems & Experiments',
    featured: false,
    description: 'Offline-capable snake game PWA.',
    features: ['Offline play via service worker'],
    tools: ['HTML', 'CSS', 'JavaScript', 'Service Worker'],
    deployedUrl: 'https://snake-game-pwa.vercel.app',
    githubLink: 'https://github.com/salimkhandev/offline-snake-game',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Python Selenium Learning',
    category: 'Systems & Experiments',
    featured: false,
    description: 'Web automation examples with Selenium and Python.',
    features: ['Web automation examples'],
    tools: ['Python', 'Selenium'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/python-selenium-learning',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
  {
    title: 'Stop & Wait Protocol',
    category: 'Systems & Experiments',
    featured: false,
    description: 'Python networking protocol implementation.',
    features: ['Stop-and-wait ARQ implementation'],
    tools: ['Python'],
    deployedUrl: '',
    githubLink: 'https://github.com/salimkhandev/StopAndWait-Python',
    duration: '',
    challenges: '',
    cloudinaryVideoUrl: '',
    cloudinaryThumbnailUrl: '',
  },
];

export const ProjectsProvider = ({ children }) => {
  const getProjectById = (id) =>
    Promise.resolve(PROJECTS.find((p) => String(p._id) === String(id)) || null);

  const value = {
    projects: PROJECTS,
    loading: false,
    error: null,
    getProjectById,
    refreshProjects: () => {},
  };

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
};

ProjectsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Custom hook to use the projects context
export const useProjects = () => {
  const context = useContext(ProjectsContext);

  if (!context) {
    throw new Error('useProjects must be used within a ProjectsProvider');
  }

  return context;
};

export default ProjectsContext;
