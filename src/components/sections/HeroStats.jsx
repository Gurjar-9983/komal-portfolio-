
import { motion } from "framer-motion";
import { stats } from "../../data/portfolioData";

function HeroStats() {
  return (
    <div className="flex flex-wrap gap-4 mt-10">
      {stats.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{
            y: -8,
            scale: 1.03,
          }}
          transition={{
            duration: 0.3,
          }}
          className="bg-slate-800/60 border border-slate-700 rounded-xl px-6 py-5 text-center min-w-[150px] hover:border-cyan-400 transition duration-300"
        >
          <h3 className="text-2xl font-bold text-cyan-400">
            {item.number}
          </h3>

          <p className="text-slate-300 text-sm mt-2">
            {item.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

export default HeroStats;