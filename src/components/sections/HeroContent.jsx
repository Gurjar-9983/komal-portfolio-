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
        <Button>Download Resume</Button>
        <button className="px-6 py-3 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-500/10 transition">
    🚀 View Projects
</button>
      </div>

      <HeroStats />
    </div>
  );
}

export default HeroContent;