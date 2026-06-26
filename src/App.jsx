import { BrowserRouter } from "react-router-dom";
import Navbar       from "./components/Navbar";
import Hero         from "./components/Hero";
import About        from "./components/About";
import Experience   from "./components/Experience";
import Projects     from "./components/Projects";
import Skills       from "./components/Skills";
import Testimonials from "./components/Testimonials";
import Contact      from "./components/Contact";
import Footer       from "./components/Footer";
import StarsCanvas  from "./components/canvas/Stars";

const App = () => (
  <BrowserRouter>
    {/* Persistent 3D starfield behind everything */}
    <StarsCanvas />

    <div className="relative z-0 bg-[#050816] min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Hero — full-bleed with its own background treatment */}
      <div className="bg-[#050816]">
        <Hero />
      </div>

      {/* Main Sections */}
      <About />

      {/* Subtle gradient divider */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent pointer-events-none" />
        <Experience />
      </div>

      <Projects />

      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-950/10 to-transparent pointer-events-none" />
        <Skills />
      </div>

      <Testimonials />

      {/* Contact with separate dark bg */}
      <div className="relative z-0 bg-[#050816]">
        <Contact />
        <Footer />
      </div>
    </div>
  </BrowserRouter>
);

export default App;
