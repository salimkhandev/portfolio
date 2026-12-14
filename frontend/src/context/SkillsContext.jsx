import PropTypes from 'prop-types';
import { createContext, useContext } from 'react';

const SkillsContext = createContext();

// Static skill data — replaces backend API fetch.
// Fields match the backend schema consumed by SkillBar.jsx.
const SKILLS = [
  { name: 'JavaScript', order: 1, iconKey: 'faJs', iconColor: '#F7DF1E', topics: ['ES6+', 'Promises/Async', 'DOM Manipulation', 'Closures', 'Event Loop', 'Prototypes', 'Array Methods', 'Destructuring', 'Spread/Rest', 'Modules (ESM)', 'Fetch API', 'Error Handling'] },
  { name: 'TypeScript', order: 2, iconKey: 'faJs', iconColor: '#3178C6', topics: ['Interfaces', 'Generics', 'Type Inference', 'Union & Intersection Types', 'Enums', 'Utility Types', 'Type Guards', 'Optional Chaining', 'Decorators', 'tsconfig'] },
  { name: 'React.js', order: 3, iconKey: 'faReact', iconColor: '#61DAFB', topics: ['Hooks', 'Context API', 'Component Lifecycle', 'useState/useEffect', 'React Router', 'Custom Hooks', 'Props & State', 'Performance (memo/useMemo)', 'Error Boundaries', 'Forms'] },
  { name: 'Next.js', order: 4, iconKey: 'faCode', iconColor: '#0ea5e9', topics: ['SSR', 'SSG', 'App Router', 'API Routes', 'ISR', 'Image Optimization', 'Middleware', 'Server Components', 'Routing', 'Metadata API'] },
  { name: 'Angular.js', order: 5, iconKey: 'faAngular', iconColor: '#DD0031', topics: ['Components', 'Services', 'RxJS', 'Directives', 'Dependency Injection', 'Template-driven Forms', 'Routing', 'Guards', 'Signals', 'HTTP Client'] },
  { name: 'Node.js', order: 6, iconKey: 'faNodeJs', iconColor: '#339933', topics: ['Express', 'REST APIs', 'Middleware', 'Authentication (JWT)', 'File Upload', 'WebSockets', 'Error Handling', 'Environment Config', 'Streams', 'Cluster/Workers'] },
  { name: 'MongoDB', order: 7, iconKey: 'faDatabase', iconColor: '#47A248', topics: ['Aggregation', 'Indexing', 'Mongoose', 'Schema Design', 'CRUD Operations', 'References & Population', 'Text Search', 'Transactions', 'Change Streams', 'Backup/Restore'] },
  { name: 'PostgreSQL', order: 8, iconKey: 'faServer', iconColor: '#336791', topics: ['SQL Queries', 'Joins', 'Indexing', 'Normalization', 'Transactions', 'Views', 'Stored Procedures', 'Query Optimization', 'Constraints', 'pgAdmin/CLI'] },
  { name: 'Redis', order: 9, iconKey: 'faBolt', iconColor: '#DC382D', topics: ['Caching', 'Pub/Sub', 'Data Structures', 'Expiration/TTL', 'Rate Limiting', 'Sessions', 'Queues', 'Persistence (RDB/AOF)', 'RedisJSON', 'Sentinel/Cluster'] },
  { name: 'Docker', order: 10, iconKey: 'faDocker', iconColor: '#2496ED', topics: ['Containers', 'Docker Compose', 'Images', 'Dockerfile', 'Volumes', 'Networking', 'Multi-stage Builds', 'Container Orchestration', 'Registries', 'Logs & Debugging'] },
  { name: 'PWA', order: 11, iconKey: 'faMobileAlt', iconColor: '#8b5cf6', topics: ['Service Workers', 'Web Manifest', 'Push Notifications', 'Offline Support', 'Background Sync', 'App Installation', 'Caching Strategies', 'IndexedDB', 'Workbox', 'Lighthouse Audits'] },
];

export const SkillsProvider = ({ children }) => {
  const getSkillById = (id) =>
    Promise.resolve(SKILLS.find((s) => String(s._id) === String(id)) || null);

  const value = {
    skills: SKILLS,
    loading: false,
    error: null,
    getSkillById,
    refreshSkills: () => {},
  };

  return (
    <SkillsContext.Provider value={value}>
      {children}
    </SkillsContext.Provider>
  );
};

SkillsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useSkills = () => {
  const context = useContext(SkillsContext);

  if (!context) {
    throw new Error('useSkills must be used within a SkillsProvider');
  }

  return context;
};

export default SkillsContext;
