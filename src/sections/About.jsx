import SectionWrapper from '../components/SectionWrapper.jsx';

const personality = [
  { title: 'Curious by default', detail: 'I keep following a question until the underlying system makes sense.' },
  { title: 'Logic lover', detail: 'Algorithms and mathematical thinking help me break a big problem into smaller ones.' },
  { title: 'Debugging enthusiast', detail: 'Finding the small cause behind the big symptom is part of the fun.' },
  { title: 'Builder at heart', detail: 'I learn by taking ideas from the first sketch to a working project.' },
  { title: 'Problem hunter', detail: 'I like understanding the constraints before reaching for a solution.' },
  { title: 'Always experimenting', detail: 'Each build gives me another pattern, tool, or question to explore.' },
];

const About = () => (
  <SectionWrapper id="about" title="Character profile">
    <div className="about-heading">
      <div><p className="section-eyebrow">PLAYER NOTES / NO. 01</p><h2 className="display-copy">Curious mind.<br /><em>Builder energy.</em></h2></div>
      <p className="about-one-liner">Computer Science & Applied Mathematics undergrad focused on software engineering, practical products, and the logic behind them.</p>
    </div>
    <div className="personality-grid">
      {personality.map((item, index) => (
        <details className={`personality-tile personality-tile-${index + 1}`} key={item.title}>
          <summary><span className="personality-index">0{index + 1}</span><strong>{item.title}</strong><span className="personality-toggle">+</span></summary>
          <p>{item.detail}</p>
        </details>
      ))}
    </div>
  </SectionWrapper>
);

export default About;
