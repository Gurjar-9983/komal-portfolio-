
import { FiChevronDown } from "react-icons/fi";

function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
      <p className="text-cyan-400 text-sm uppercase tracking-[0.3em] mb-2">
        Explore More
      </p>

      <FiChevronDown
        size={28}
        className="text-cyan-400"
      />
    </div>
  );
}

export default ScrollIndicator;