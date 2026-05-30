import SectionWrapper from '../components/SectionWrapper.jsx';

const About = () => {
  return (
    <SectionWrapper id="about" title="About">
      <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-soft backdrop-blur-xl sm:p-10">
          <div className="space-y-6 text-slate-300">
            <p>
              I am a B.Tech Computer Science and Applied Mathematics student at VIPS Technical Campus, building AI-powered full-stack applications, secure backend systems, and cybersecurity-aware solutions.
            </p>
            <p>
              My focus is on real-world problem solving through hackathon-driven rapid prototyping, intelligent automation, and resilient engineering. I bring AI, NLP, and backend workflows together to make systems easier to use and more reliable.
            </p>
            <p>
              I enjoy working on cross-functional projects that require strong debugging, collaborative product thinking, and a clean delivery mindset for internship-ready software.
            </p>
          </div>
        </div>
        <div className="space-y-5 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-soft backdrop-blur-xl sm:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Education</p>
            <h3 className="mt-3 text-xl font-semibold text-slate-100">B.Tech in Computer Science & Applied Mathematics</h3>
            <p className="mt-2 text-slate-300">Vivekananda Institute of Professional Studies, IP University • 2024–2028</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Core strengths</p>
            <ul className="mt-4 space-y-3 text-slate-300">
              <li>AI / ML product engineering and prompt-driven workflows</li>
              <li>Secure backend systems with API integration and database design</li>
              <li>Hackathon MVP development and rapid prototyping</li>
              <li>Cybersecurity-aware design, automation, and debugging</li>
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
