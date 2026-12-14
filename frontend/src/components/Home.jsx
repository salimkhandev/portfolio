import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { HiArrowRight, HiSparkles } from "react-icons/hi";

const Home = () => {
  const openAssistant = () => {
    window.dispatchEvent(new CustomEvent("openChatTopic", { detail: {} }));
  };

  return (
    <section
      id="home"
      className="relative bg-architectural-grid border-b border-slate-200/80 pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 overflow-hidden"
    >
      {/* Subtle top radial wash */}
      <div
        className="absolute inset-x-0 top-0 h-80 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(37, 99, 235, 0.06), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200/90 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[11px] sm:text-xs font-medium text-slate-700">
                Available for Full-Stack &amp; Product Engineering
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue-600 font-semibold">
                Full Stack Software Engineer
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.12]">
                Engineering scalable web systems, AI products &amp; developer tools.
              </h1>
            </div>

            {/* Bio */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              I&apos;m <span className="font-semibold text-slate-900">Salim Khan</span> — an
              experienced full-stack engineer focused on shipping production software
              end-to-end. From visual editors and streaming LLM pipelines in{" "}
              <span className="font-medium text-slate-800">Documentra</span> to local
              network tooling like{" "}
              <span className="font-medium text-slate-800">Sniffle</span>, I care about
              clean architecture, reliability, and sharp UX.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors shadow-sm"
              >
                <span>View Selected Work</span>
                <HiArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={openAssistant}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 text-sm font-medium transition-colors shadow-sm"
              >
                <HiSparkles className="w-4 h-4 text-blue-600" />
                <span>Ask AI Assistant</span>
              </button>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href="https://github.com/salimkhandev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-950 hover:border-slate-300 transition-colors"
                >
                  <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/salimkhandev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-slate-300 transition-colors"
                >
                  <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
                </a>
                <a
                  href="mailto:salimkhandev@gmail.com"
                  aria-label="Email Salim Khan"
                  className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-950 hover:border-slate-300 transition-colors"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Key Engineering Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 max-w-xl">
              <div>
                <div className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight">
                  20+
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Shipped apps &amp; tools
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight">
                  End-to-End
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  UI, APIs, DB &amp; Infra
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight">
                  AI &amp; Realtime
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  LLM streams &amp; WebSockets
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Profile Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200/90 p-3 shadow-[0_12px_40px_-15px_rgba(15,23,42,0.12)]">
              <div className="relative aspect-[4/4.2] rounded-xl overflow-hidden bg-slate-100">
                <img
                  src="/image-prof-github.webp"
                  alt="Salim Khan — Full Stack Software Engineer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-3 pb-1 px-1.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">Salim Khan</p>
                  <p className="font-mono text-[11px] text-slate-500 whitespace-nowrap truncate">
                    TS · Next.js · Node.js · Python
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 font-mono text-[11px] font-medium text-slate-700 flex-shrink-0">
                  salimkhan.pro
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
