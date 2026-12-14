import "../App.css";
import SkillBar from "../components/SkillBar";

const About = () => {
  return (
    <section
      id="skills"
      className="relative py-8 md:py-12 pb-6 md:pb-10"
    >

      <div className="container mx-auto px-2 sm:px-4 relative z-40">
        <div className="max-w-full sm:max-w-6xl mx-auto md:border md:border-white/10 rounded-3xl overflow-visible">
          {/* About Section Header */}
          {/* <div className="text-center p-8">
            <h2
              className="text-4xl md:text-5xl font-bold text-black"
            >
              About Me
            </h2>
          </div> */}

          {/* Content Container */}
          <div className="p-2 sm:p-4 md:p-8 space-y-4 md:space-y-8 rounded-b-3xl">

            {/* Skills Section */}
            <div className="space-y-2 md:space-y-6">
              <div className="skill-bar -mb-8">
                <SkillBar />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
