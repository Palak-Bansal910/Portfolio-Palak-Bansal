import SectionWrapper from '../components/SectionWrapper.jsx';

const Experience = () => (
  <SectionWrapper id="experience" title="Experience">
    <div className="experience-layout">
      <div>
        <p className="display-copy">Learning from <span>real data.</span></p>
        <p className="body-copy">A focused internship where I applied machine learning and statistical thinking to complex datasets and automated analytical workflows.</p>
      </div>
      <article className="experience-card">
        <div className="experience-heading">
          <div><p className="card-label">Data Scientist Intern</p><h3>XylofyAI</h3></div>
          <span className="experience-duration">1 Month</span>
        </div>
        <ul>
          <li>Developed and evaluated predictive machine learning models using Python, Scikit-learn, and Pandas.</li>
          <li>Implemented feature engineering, classification algorithms, and data preprocessing pipelines.</li>
          <li>Applied NLP and statistical modelling to structure unstructured data and improve analytical workflows.</li>
        </ul>
        <div className="skill-pills"><span>Python</span><span>Scikit-learn</span><span>Pandas</span><span>NLP</span></div>
      </article>
    </div>
  </SectionWrapper>
);

export default Experience;
