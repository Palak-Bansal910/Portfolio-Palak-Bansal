import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import Contact from './sections/Contact.jsx';
import { motion } from 'framer-motion';

const App = () => {
  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-400 selection:text-slate-950"
      style={{
        backgroundImage:
          'radial-gradient(circle at top, rgba(34,211,238,0.16), transparent 25%), radial-gradient(circle at bottom right, rgba(56,189,248,0.07), transparent 18%)',
      }}
    >
      <Navbar />
      <main className="scroll-smooth">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      />
    </div>
  );
};

export default App;
