import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Apps from "./components/Apps";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import WhatsAppButton from "./components/WhatsAppButton";
import Footer from "./components/Footer";

const App = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <Apps />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </main>
    <Footer />
    <WhatsAppButton />
  </>
);

export default App;
