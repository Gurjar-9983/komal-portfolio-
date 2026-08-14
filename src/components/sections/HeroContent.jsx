import { TypeAnimation } from "react-type-animation";
import HeroStats from "./HeroStats";
import Button from "../ui/Button";
import { personalInfo } from "../../data/portfolioData";

function HeroContent() {
  return (
    <div>
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">

🛡 Cyberfolio

</div>
      <p className="text-cyan-400 mb-3">👋 Hello, I'm</p>

      <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight">
        {personalInfo.name}
      </h1>
      
<TypeAnimation
  sequence={[
    "Aspiring SOC Analyst",
    1500,
    "Threat Intelligence",
    1500,
    "Web Security",
    1500,
  ]}
  wrapper="h2"
  speed={45}
  repeat={Infinity}
  className="text-2xl text-cyan-400 font-semibold mt-4"
/>
      <p className="mt-6 text-slate-400 leading-8 max-w-xl">
        {personalInfo.intro}
      </p>

      <div className="flex gap-4 mt-8">
        <a
         href="/resume/Komal-Gurjar-Resume.pdf"
          target="_blank"
           rel="noopener noreferrer"
           className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
    >
           Download Resume
       </a>
       <a
           href="#projects"
           className="inline-flex items-center gap-2 rounded-xl border border-cyan-400 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
       >
            🚀 View Projects
         </a>
      </div>

      <HeroStats />
    </div>
  );
}

export default HeroContent;