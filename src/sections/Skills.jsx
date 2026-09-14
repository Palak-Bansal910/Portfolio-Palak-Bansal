import SectionWrapper from '../components/SectionWrapper.jsx';
import skills from '../data/skills.js';

const Skills = () => {
  return (
    <SectionWrapper id="skills" title="Toolkit">
      <div className="skills-intro"><p className="display-copy">The tools I use to <span>make things work.</span></p><p className="body-copy">A practical stack shaped by projects, experiments, and a habit of learning by building.</p></div>
      <div className="skills-grid">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="skill-card">
            <h3>{category}</h3>
            <div className="skill-pills">
              {items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;
