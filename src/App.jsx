
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import ThreatFusionCaseStudy from "./components/sections/ThreatFusionCaseStudy";
function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <Navbar />

      <main>
        <section id="home">
          <Hero />
        </section>

        <About />

        <Skills />

        <Projects />
        <ThreatFusionCaseStudy />
        <Contact />
      </main>
    </div>
  );
}

export default App;