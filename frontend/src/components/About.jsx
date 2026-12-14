import { HiChip, HiCode, HiDatabase, HiGlobeAlt } from "react-icons/hi";
import SkillBar from "../components/SkillBar";

const CAPABILITIES = [
  {
    icon: HiCode,
    title: "Frontend & Interactive UI",
    description:
      "Production interfaces in React, Next.js, and TypeScript, including complex canvas and drag-and-drop visual editors.",
  },
  {
    icon: HiChip,
    title: "Backend, APIs & AI Pipelines",
    description:
      "Scalable Node.js and Python services, streaming LLM integrations (OpenAI, Gemini), and Stripe/Paddle billing.",
  },
  {
    icon: HiDatabase,
    title: "Data & Real-Time Systems",
    description:
      "Schema design and query optimization across PostgreSQL and MongoDB, Redis caching, and Socket.IO real-time messaging.",
  },
  {
    icon: HiGlobeAlt,
    title: "Infra, PWAs & Automation",
    description:
      "Containerized deployments with Docker, offline-first PWAs, HTTP traffic tooling, and automated browser test suites.",
  },
];

const About = () => {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 md:py-24 border-b border-slate-200/80 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue-600 font-semibold">
            Engineering Capabilities
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-950">
            Full-stack depth across product, data &amp; infrastructure.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Focused on maintainable architecture, type-safe APIs, and responsive user
            experiences that hold up under real production workloads.
          </p>
        </div>

        {/* 4-Pillar Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-5 rounded-xl bg-[#FAFAFA] border border-slate-200/80 hover:border-slate-300 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-800 mb-4 shadow-xs">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Technical Stack */}
        <div className="pt-2">
          <SkillBar />
        </div>
      </div>
    </section>
  );
};

export default About;
