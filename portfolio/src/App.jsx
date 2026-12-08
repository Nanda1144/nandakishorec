import FluidBackground from "./components/effects/FluidBackground";
import ScrollReveal from "./components/effects/ScrollReveal";
import ScrollProgress from "./components/common/ScrollProgress";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./sections/Home";
import About from "./sections/About";
import Education from "./sections/Education";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Research from "./sections/Research";
import Publications from "./sections/Publications";
import Achievements from "./sections/Achievements";
import Certifications from "./sections/Certifications";
import Leadership from "./sections/Leadership";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <FluidBackground />
      <ScrollProgress />
      <div className="page-grain" aria-hidden="true" />

      <div className="app-shell">
        <Header />
        <main id="main">
          <Home />
          <About />
          <Education />
          <Skills />
          <Experience />
          <Projects />
          <Research />
          <Publications />
          <Achievements />
          <Certifications />
          <Leadership />
          <Contact />
        </main>
        <Footer />
      </div>

      <ScrollReveal />
    </>
  );
}
