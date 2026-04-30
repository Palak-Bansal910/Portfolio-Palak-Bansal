import SectionWrapper from '../components/SectionWrapper.jsx';

const About = () => {
  return (
    <SectionWrapper id="about" title="About">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-soft backdrop-blur-xl sm:p-10">
        <div className="space-y-6 text-slate-300">
          <p>
            I&apos;m a dedicated Computer Science student with a passion for creating practical AI systems and secure software architectures. My focus is on bringing machine learning, natural language processing, and resilient backend design together to solve meaningful problems.
          </p>
          <p>
            I enjoy exploring the intersection between cybersecurity and AI, building solutions that are both intelligent and robust. My goal is to design end-to-end systems that make complex workflows easier, more reliable, and more secure.
          </p>
          <p>
            Specialties include AI research, NLP with transformer models, backend development with Node.js, database design, and security-first engineering practices.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
