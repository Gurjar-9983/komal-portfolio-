
import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaBullseye,
  FaMapMarkerAlt,
  FaBookOpen,
} from "react-icons/fa";
import InfoCard from "../ui/InfoCard";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-950 text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Small Heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-cyan-400 uppercase tracking-[0.3em] text-center font-semibold"
        >
          ABOUT ME
        </motion.p>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mt-4"
        >
          About Me
        </motion.h2>

        {/* Description */}
        <p className="text-slate-400 text-center mt-6 max-w-3xl mx-auto leading-8">
          Passionate about cybersecurity, threat intelligence, secure software
          development, and building practical security solutions through
          real-world projects. Constantly learning new technologies and
          improving problem-solving skills.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">

          <InfoCard
            icon={<FaUserGraduate />}
            title="Education"
            description="B.Tech Computer Science Engineering at Global Institute of Technology, Jaipur."
          />

          <InfoCard
            icon={<FaBullseye />}
            title="Career Goal"
            description="Become a SOC Analyst and Threat Intelligence professional while building impactful cybersecurity solutions."
          />

          <InfoCard
            icon={<FaMapMarkerAlt />}
            title="Location"
            description="Jaipur, Rajasthan, India."
          />

          <InfoCard
            icon={<FaBookOpen />}
            title="Currently Learning"
            description="CEH v13, Threat Intelligence, Web Security, React, and Cloud Security."
          />

        </div>

      </div>
    </section>
  );
}

export default About;