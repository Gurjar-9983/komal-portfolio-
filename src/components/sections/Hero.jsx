
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

import BackgroundGlow from "../effects/BackgroundGlow";
import ScrollIndicator from "../effects/ScrollIndicator";

function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center px-8">

      <BackgroundGlow />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <HeroContent />
        <HeroImage />
      </div>

      <ScrollIndicator />

    </section>
  );
}

export default Hero;