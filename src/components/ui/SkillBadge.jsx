
import { motion } from "framer-motion";

const SkillBadge = ({ skill }) => {
  return (
    <motion.span
      whileHover={{
        scale: 1.08,
        y: -2,
      }}
      transition={{ duration: 0.2 }}
      className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300 backdrop-blur-sm hover:border-cyan-400 hover:bg-cyan-400/20 hover:text-white transition-all duration-300 cursor-default"
    >
      {skill}
    </motion.span>
  );
};

export default SkillBadge;