
import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";

function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-950 px-6 py-32 lg:px-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="pointer-events-none absolute bottom-20 right-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
            MY PROJECTS
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Building Security
            <span className="block text-cyan-400">
              Solutions That Matter
            </span>
          </h2>

          <p className="mt-6 leading-8 text-slate-400">
            A collection of cybersecurity and software projects focused on
            solving practical problems through security engineering,
            threat intelligence, and full-stack development.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-10">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;