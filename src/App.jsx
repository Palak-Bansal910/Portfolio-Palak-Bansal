import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import Experience from './sections/Experience.jsx';
import Achievements from './sections/Achievements.jsx';
import Contact from './sections/Contact.jsx';
import Stats from './sections/Stats.jsx';
import CursorCompanion from './components/CursorCompanion.jsx';

const App = () => {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <CursorCompanion />
      <Analytics />
    </div>
  );
};

export default App;
