import { useEffect, useState } from "react";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const NAV_ITEMS = [
  { href: "#home", label: "Overview", id: "home" },
  { href: "#skills", label: "Stack", id: "skills" },
  { href: "#projects", label: "Work", id: "projects" },
  { href: "#contact", label: "Contact", id: "contact" },
];

const Header = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      if (window.scrollY < 100) {
        setActiveSection("home");
        return;
      }

      const sections = ["home", "skills", "projects", "contact"];
      const viewportCenter = window.innerHeight / 2;
      let current = "home";
      let minDistance = Infinity;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const center = rect.top + rect.height / 2;
          const dist = Math.abs(viewportCenter - center);
          if (dist < minDistance) {
            minDistance = dist;
            current = id;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#FAFAFA]/85 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          : "bg-[#FAFAFA]/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="w-8 h-8 rounded-lg bg-slate-900 text-white font-mono text-xs font-semibold flex items-center justify-center tracking-tight group-hover:bg-blue-600 transition-colors">
            SK
          </span>
          <span className="text-sm sm:text-base font-semibold tracking-tight text-slate-900">
            Salim Khan
          </span>
        </a>

        {/* Navigation Links */}
        <ul className="flex items-center gap-1 sm:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-slate-900/5 text-slate-950"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-900/[0.03]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Quick Actions (Desktop) */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="https://github.com/salimkhandev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-950 hover:border-slate-300 flex items-center justify-center transition-colors"
          >
            <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/salimkhandev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-blue-600 hover:border-slate-300 flex items-center justify-center transition-colors"
          >
            <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="ml-1 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
