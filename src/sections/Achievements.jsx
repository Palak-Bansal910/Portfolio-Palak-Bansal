import SectionWrapper from '../components/SectionWrapper.jsx';
import genAiCertificate from '../../Certificates/GenAi Certificate.jpeg';
import xylofyCertificate from '../../Certificates/XYlofy AI Internship Certificate.pdf';
import skyHackCertificate from '../../Certificates/Palak_8.pdf';
import lorCertificate from '../../Certificates/LoR.pdf';
import innovexCertificate from '../../Certificates/InnovexStorm.pdf';
import cohortCertificate from '../../Certificates/Cohort Participation Certificate.pdf';
import dsaCertificate from '../../Certificates/DSA Training Certificate.pdf';
import powerBiCertificate from '../../Certificates/certificate.pdf';

const achievements = [
  'Top 10 Finalist (8th Position) – SkyHack Hackathon',
  '2nd Place – Cohort Series Competition',
  '2nd Place – Innovex Storm Hackathon',
];

const certifications = [
  'Python Programming & Libraries Certification',
  'Generative AI Certification',
  'MATLAB with Python Integration Certification',
  'Power BI & Advanced Excel Certification',
  'DSA Placement Ready Certification',
];

const certificateCards = [
  { title: 'Generative AI Certification', file: genAiCertificate, type: 'image' },
  { title: 'XylofyAI Internship', file: xylofyCertificate, type: 'pdf' },
  { title: 'SkyHack Hackathon', file: skyHackCertificate, type: 'pdf' },
  { title: 'Letter of Recommendation', file: lorCertificate, type: 'pdf' },
  { title: 'Innovex Storm Hackathon', file: innovexCertificate, type: 'pdf' },
  { title: 'Cohort Series Competition', file: cohortCertificate, type: 'pdf' },
  { title: 'DSA Placement Ready', file: dsaCertificate, type: 'pdf' },
  { title: 'Power BI & Advanced Excel', file: powerBiCertificate, type: 'pdf' },
];

const Achievements = () => (
  <SectionWrapper id="achievements" title="Achievements">
    <div className="achievement-grid">
      <div>
        <p className="display-copy">Proof of <span>curiosity and consistency.</span></p>
        <p className="body-copy">Hackathons, competitions, and certifications that reflect how I learn: by showing up, solving problems, and shipping.</p>
      </div>
      <div className="achievement-columns">
        <div className="achievement-column"><p className="card-label">Achievements</p>{achievements.map((item, index) => <div className="achievement-item" key={item}><span>0{index + 1}</span><p>{item}</p></div>)}</div>
        <div className="achievement-column"><p className="card-label">Certifications</p>{certifications.map((item) => <div className="certification-item" key={item}><span>✓</span><p>{item}</p></div>)}</div>
      </div>
    </div>
    <div className="certificates-showcase">
      <div className="certificates-heading">
        <div><p className="card-label">Verified learning</p><h3>Certificates & recognition</h3></div>
        <p className="body-copy">A visual record of the programs, competitions, and professional milestones behind the work.</p>
      </div>
      <div className="certificate-grid">
        {certificateCards.map((certificate, index) => (
          <a className="certificate-card" href={certificate.file} target="_blank" rel="noreferrer" key={certificate.title}>
            <div className={`certificate-preview ${certificate.type === 'image' ? 'certificate-image' : ''}`}>
              {certificate.type === 'image' ? <img src={certificate.file} alt={`${certificate.title} certificate`} loading="lazy" /> : <iframe src={`${certificate.file}#toolbar=0&navpanes=0&scrollbar=0&page=1`} title={`${certificate.title} certificate preview`} loading="lazy" />}
              <span className="certificate-open">View ↗</span>
            </div>
            <div className="certificate-card-footer"><span>0{index + 1}</span><strong>{certificate.title}</strong></div>
          </a>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default Achievements;
