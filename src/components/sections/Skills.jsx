
import { motion } from "framer-motion";
import SkillCard from "../ui/SkillCard";
import { skillsData } from "../../data/skillsData";

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-32 px-6 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-3">
            MY EXPERTISE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Technologies, Security Tools
            <span className="block text-cyan-400">
              & Areas of Focus
            </span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-relaxed">
            Building practical cybersecurity knowledge through hands-on
            projects, continuous learning, and real-world tools across
            offensive security, networking, development, and threat
            intelligence.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
          {skillsData.map((category, index) => (
            <SkillCard
              key={category.id}
              index={index}
              icon={category.icon}
              title={category.title}
              description={category.description}
              skills={category.skills}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;