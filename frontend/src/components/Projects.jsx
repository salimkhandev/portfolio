import { useMemo, useState } from "react";
import { HiArrowRight } from "react-icons/hi";
import { useProjects } from "../context/ProjectsContext";
import Project from "./Project";

const FILTER_TABS = [
  "Featured",
  "All",
  "AI & SaaS",
  "Full-Stack Apps",
  "Developer Tools",
  "Client & Web",
  "Systems & Experiments",
];

const Projects = () => {
  const { projects, loading, error } = useProjects();
  const [activeFilter, setActiveFilter] = useState("Featured");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "Featured") {
      const featured = projects.filter((p) => p.featured);
      return featured.length > 0 ? featured : projects.slice(0, 6);
    }
    if (activeFilter === "All") {
      return projects;
    }
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 md:py-24 bg-[#FAFAFA] border-b border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue-600 font-semibold">
              Selected Work
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-950">
              Production systems &amp; shipped products.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              A curated selection of full-stack platforms, AI tooling, and client
              deliverables, built for performance, maintainability, and real users.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              const label = tab === "All" ? `All (${projects.length})` : tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* States */}
        {loading && (
          <div className="py-16 text-center text-sm text-slate-500">
            Loading projects...
          </div>
        )}

        {error && (
          <div className="py-16 text-center text-sm text-red-600">
            Error: {error}
          </div>
        )}

        {!loading && !error && filteredProjects.length === 0 && (
          <div className="py-16 text-center text-sm text-slate-500">
            No projects found in this category.
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredProjects.map((proj, index) => (
              <Project
                key={proj._id || proj.title || index}
                title={proj.title || ""}
                category={proj.category || ""}
                featured={Boolean(proj.featured)}
                description={proj.description || ""}
                link={proj.deployedUrl || ""}
                githubLink={proj.githubLink || ""}
                technologies={proj.tools || []}
                features={proj.features || []}
                duration={proj.duration || ""}
                challenges={proj.challenges || ""}
                cloudinaryVideoUrl={proj.cloudinaryVideoUrl || ""}
                cloudinaryThumbnailUrl={proj.cloudinaryThumbnailUrl || ""}
                index={index}
              />
            ))}
          </div>
        )}

        {/* Footer CTA to view all when on Featured */}
        {!loading && !error && activeFilter === "Featured" && projects.length > filteredProjects.length && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-sm font-medium text-slate-800 hover:text-slate-950 shadow-xs transition-colors"
            >
              <span>View all {projects.length} projects &amp; experiments</span>
              <HiArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
