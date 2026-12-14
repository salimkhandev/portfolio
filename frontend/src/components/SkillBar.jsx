import {
  faReact, faJs, faNodeJs, faHtml5, faCss3Alt, faPython,
  faGit, faDocker, faSass, faAngular, faVuejs, faPhp,
  faAndroid, faAws, faGithub, faLinux, faSwift, faRust
} from '@fortawesome/free-brands-svg-icons';
import {
  faCode, faDatabase, faMobileAlt, faServer, faShieldAlt, faBolt
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { HiChevronDown, HiChevronUp, HiCode, HiSparkles } from 'react-icons/hi';
import { useMemo, useState } from "react";
import { useSkills } from "../context/SkillsContext";

const ICON_MAP = {
  faReact, faJs, faNodeJs, faHtml5, faCss3Alt, faPython,
  faGit, faDocker, faSass, faAngular, faVuejs, faPhp,
  faAndroid, faAws, faGithub, faLinux, faSwift, faRust,
  faCode, faDatabase, faMobileAlt, faServer, faShieldAlt, faBolt,
};

const SkillIcon = ({ skill }) => {
  const iconDef = skill.iconKey && ICON_MAP[skill.iconKey];
  if (iconDef) {
    return (
      <FontAwesomeIcon
        icon={iconDef}
        className="w-5 h-5"
        style={{ color: skill.iconColor || '#0F172A' }}
      />
    );
  }
  if (skill.imageUrl) {
    return (
      <img
        src={skill.imageUrl}
        alt={`${skill.name} icon`}
        className="w-5 h-5 object-contain"
      />
    );
  }
  return <HiCode className="w-5 h-5 text-slate-800" />;
};

const Skills = () => {
  const { skills: skillsData, loading, error } = useSkills();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSkillName, setActiveSkillName] = useState(null);

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(skillsData.map((s) => s.category).filter(Boolean))
    );
    return ['All', ...cats];
  }, [skillsData]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return skillsData;
    return skillsData.filter((s) => s.category === selectedCategory);
  }, [skillsData, selectedCategory]);

  const activeSkill = useMemo(
    () =>
      filteredSkills.find((s) => s.name === activeSkillName) ||
      skillsData.find((s) => s.name === activeSkillName) ||
      null,
    [filteredSkills, skillsData, activeSkillName]
  );

  if (loading) {
    return (
      <div className="py-12 text-center text-sm text-slate-500">
        Loading technical stack...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center text-sm text-red-600">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header + Category Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Core Technologies
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Select any technology to inspect covered topics or ask the AI assistant.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  if (
                    cat !== 'All' &&
                    activeSkillName &&
                    !skillsData.some((s) => s.name === activeSkillName && s.category === cat)
                  ) {
                    setActiveSkillName(null);
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Skills Grid */}
      {filteredSkills.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-500">
          No skills available in this category.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {filteredSkills.map((skill, index) => {
            const isActive = activeSkillName === skill.name;
            const hasTopics = skill.topics && skill.topics.length > 0;
            return (
              <button
                key={skill._id || skill.name || index}
                type="button"
                onClick={() => {
                  if (!hasTopics) return;
                  setActiveSkillName(isActive ? null : skill.name);
                }}
                className={`group flex flex-col items-start p-3.5 rounded-xl border text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-slate-950 border-blue-600 ring-2 ring-blue-600/15 shadow-sm'
                    : 'bg-[#FAFAFA] hover:bg-white text-slate-900 border-slate-200/90 hover:border-slate-300'
                }`}
              >
                <div className="w-full flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                      isActive
                        ? 'bg-blue-50/70 border-blue-200'
                        : 'bg-white border-slate-200/80'
                    }`}
                  >
                    <SkillIcon skill={skill} />
                  </div>
                  {hasTopics && (
                    <span
                      className={`text-xs ${
                        isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'
                      }`}
                    >
                      {isActive ? (
                        <HiChevronUp className="w-4 h-4" />
                      ) : (
                        <HiChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  )}
                </div>

                <span className="text-sm font-semibold truncate w-full">
                  {skill.name}
                </span>
                {hasTopics && (
                  <span
                    className={`font-mono text-[11px] mt-0.5 ${
                      isActive ? 'text-blue-600 font-medium' : 'text-slate-500'
                    }`}
                  >
                    {skill.topics.length} topics
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Non-overlapping Inline Topics Drawer */}
      {activeSkill && activeSkill.topics?.length > 0 && (
        <div className="rounded-xl bg-[#FAFAFA] border border-slate-200 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 pb-3 border-b border-slate-200/80">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                <SkillIcon skill={activeSkill} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  {activeSkill.name}: Core Competencies
                </h4>
                <p className="text-xs text-slate-500">
                  Click any topic below to ask Salim&apos;s AI Assistant about it
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveSkillName(null)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 px-2.5 py-1 rounded-md hover:bg-slate-200/60 transition-colors"
            >
              Close
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeSkill.topics.map((topic, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent('openChatTopic', { detail: { topic } })
                  );
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 text-xs font-medium text-slate-700 hover:text-slate-950 transition-colors"
              >
                <span className="font-mono text-[10px] text-slate-400">
                  {(idx + 1).toString().padStart(2, '0')}
                </span>
                <span>{topic}</span>
                <HiSparkles className="w-3 h-3 text-blue-500 opacity-70" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Skills;
