
import { motion } from "framer-motion";
import SkillBadge from "./SkillBadge";
import {
  Shield,
  Globe,
  Network,
  Wrench,
  Code2,
  Cloud,
} from "lucide-react";

const icons = {
  Shield,
  Globe,
  Network,
  Wrench,
  Code2,
  Cloud,
};

const SkillCard = ({
  icon,
  title,
  description,
  skills,
  index,
}) => {
  const Icon = icons[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      className="h-full rounded-3xl border border-cyan-400/20 bg-white/5 backdrop-blur-md p-6 transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_50px_rgba(34,211,238,0.35)]"
    >
      {/* Icon */}
      <div className="mb-5">
        <Icon size={56} className="text-cyan-400 mb-2" />
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-white mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed mb-5">
        {description}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <SkillBadge key={skill} skill={skill} />
        ))}
      </div>
    </motion.div>
  );
};

export default SkillCard;