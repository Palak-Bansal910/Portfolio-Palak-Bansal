import SectionWrapper from '../components/SectionWrapper.jsx';
import skills from '../data/skills.js';

const Skills = () => {
  return (
    <SectionWrapper id="skills" title="Skills">
      <div className="grid gap-6 md:grid-cols-2">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
            <h3 className="mb-4 text-xl font-semibold text-slate-100">{category}</h3>
            <div className="space-y-3 text-slate-300">
              {items.map((skill) => (
                <div
                  key={skill}
                  className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 transition hover:border-cyan-300 hover:bg-slate-900"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;
