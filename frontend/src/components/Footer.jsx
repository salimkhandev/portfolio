import {
  faGithub,
  faLinkedin,
  faTwitter,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { HiArrowUpRight } from "react-icons/hi2";

const Footer = () => {
  const email = "salimkhandev@gmail.com";
  const isMobile =
    typeof navigator !== "undefined" &&
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const emailHref = isMobile
    ? `mailto:${email}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  const links = [
    {
      label: "Email",
      value: email,
      href: emailHref,
      icon: faEnvelope,
    },
    {
      label: "GitHub",
      value: "github.com/salimkhandev",
      href: "https://github.com/salimkhandev",
      icon: faGithub,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/salimkhandev",
      href: "https://www.linkedin.com/in/salimkhandev",
      icon: faLinkedin,
    },
    {
      label: "WhatsApp",
      value: "+92 320 1970604",
      href: "https://wa.me/923201970604",
      icon: faWhatsapp,
    },
    {
      label: "X / Twitter",
      value: "@SalimKhandev",
      href: "https://x.com/SalimKhandev",
      icon: faTwitter,
    },
  ];

  return (
    <footer id="contact" className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="rounded-2xl bg-slate-950 text-white p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue-400 font-semibold">
                Contact
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Let&apos;s build something reliable together.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                Open to full-stack engineering roles, product builds, and technical
                consulting. Reach out directly via email or connect on GitHub and
                LinkedIn.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={emailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-slate-950 hover:bg-slate-100 text-sm font-semibold transition-colors"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
                  <span>Send an Email</span>
                </a>
                <a
                  href="https://github.com/salimkhandev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/10 text-sm font-medium transition-colors"
                >
                  <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-slate-200 flex-shrink-0">
                      <FontAwesomeIcon icon={item.icon} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">
                        {item.label}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-white truncate">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <HiArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white flex-shrink-0 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Salim Khan. All rights reserved.</p>
          <p className="font-mono">
            Engineered with React, Tailwind CSS &amp; Node.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
