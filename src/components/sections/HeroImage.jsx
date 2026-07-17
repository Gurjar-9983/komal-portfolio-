
import { motion } from "framer-motion";

function HeroImage() {
  return (
    <div className="flex justify-center">
      <div className="relative group">

        {/* Blue Glow */}
        <div className="absolute -inset-3 rounded-[32px] bg-cyan-500 blur-3xl opacity-20 group-hover:opacity-40 transition duration-500"></div>

        {/* Purple Glow */}
        <div className="absolute inset-8 rounded-[32px] bg-purple-500 blur-3xl opacity-20"></div>

        {/* Animated Profile Image */}
        <motion.img
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          src="/images/profile.png"
          alt="Komal Gurjar"
          className="relative w-[390px] h-[520px] object-cover object-top rounded-[30px] border border-cyan-400/40 shadow-2xl"
        />

      </div>
    </div>
  );
}

export default HeroImage;