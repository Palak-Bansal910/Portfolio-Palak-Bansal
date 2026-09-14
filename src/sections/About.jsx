import SectionWrapper from '../components/SectionWrapper.jsx';

const About = () => {
  return (
    <SectionWrapper id="about" title="About me">
      <div className="about-layout">
        <div className="about-lead">
          <p className="display-copy">I like turning complex ideas into <span>useful, thoughtful software.</span></p>
          <p className="body-copy">I&apos;m a B.Tech Computer Science & Applied Mathematics student at Vivekananda Institute of Professional Studies, GGSIPU. I work across full-stack software engineering, machine learning workflows, RESTful APIs, and database-backed systems.</p>
          <p className="body-copy">My projects span AI startup planning, NLP resume analysis, emergency healthcare navigation, satellite anomaly detection, energy forecasting, and DSA practice. I&apos;m seeking an SDE internship or entry-level role where I can keep building reliable, useful software.</p>
        </div>
        <div className="about-card">
          <p className="card-label">Currently studying</p>
          <h3>B.Tech in Computer Science & Applied Mathematics</h3>
          <p className="muted">Vivekananda Institute of Professional Studies – Technical Campus, GGSIPU · 2024—2028</p>
          <div className="card-rule" />
          <p className="card-label">Relevant coursework</p>
          <div className="focus-list"><span>DSA</span><span>OOP</span><span>DBMS</span><span>Operating Systems</span><span>Computer Networks</span><span>Probability & Statistics</span></div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
