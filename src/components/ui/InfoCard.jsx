import { motion } from "framer-motion";

function InfoCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] transition-all duration-300"
    >
      <div className="text-cyan-400 text-3xl mb-4">
        {icon}
      </div>

      <h3 className="text-xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-slate-400 leading-7">
        {description}
      </p>
    </motion.div>
  );
}

export default InfoCard;
