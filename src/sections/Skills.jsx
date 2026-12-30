import SectionWrapper from '../components/SectionWrapper.jsx';
import skills from '../data/skills.js';

const Skills = () => {
  return (
    <SectionWrapper id="skills" title="Inventory">
      <div className="skills-intro"><div><p className="section-eyebrow">EQUIPPED / ALWAYS LEARNING</p><p className="display-copy">Useful tools.<br /><em>No fake levels.</em></p></div><p className="body-copy">Pick up a skill tile to see the stack at a glance. No percentage bars—just tools and concepts from my resume and projects.</p></div>
      <div className="skills-grid">
        {Object.entries(skills).map(([category, items], index) => (
          <article key={category} className={`skill-card skill-card-${index + 1}`}>
            <div className="inventory-card-top"><span className="inventory-glyph">{['⌘', '▧', '⌬', '◈', '⚙', '✳'][index]}</span><span className="inventory-type">INVENTORY / 0{index + 1}</span></div>
            <h3>{category}</h3>
            <div className="skill-pills">
              {items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;
