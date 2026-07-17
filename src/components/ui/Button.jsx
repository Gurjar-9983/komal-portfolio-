
import { motion } from "framer-motion";

function Button({ children }) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 25px rgba(34,211,238,0.5)",
      }}
      whileTap={{ scale: 0.95 }}
      className="px-8 py-4 rounded-xl bg-cyan-500 text-white font-semibold transition duration-300"
    >
      {children}
    </motion.button>
  );
}

export default Button;