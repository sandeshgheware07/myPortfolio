
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Experience = () => {
  const experienceRef = useScrollAnimation();

  const experienceData = [
    {
      id: 1,
      title: 'Full Stack Developer',
      company: 'Novitech R&D Private Limited',
      date: 'July 01, 2025 - August 01, 2025',
      description: 'Developed and maintained multiple web applications using React, Node.js, and various databases',
      responsibilities: [
        'Built responsive web applications',
        'Integrated third-party APIs and payment gateways',
        'Collaborated with design team to implement pixel-perfect UIs'
      ]
    },
    {
      id: 2,
      title: 'Data Science Intern',
      company: 'ShadowFox',
      date: 'June 15, 2024 - July 15, 2024',
      description: 'Assisted in analyzing datasets, identifying trends, and deriving actionable insights to support project outcomes',
      responsibilities: [
        'Applied statistical and machine learning techniques to solve structured data problems',
        'Gained hands-on exposure to supervised and unsupervised learning algorithms for prediction and classification',
        'Collaborated with the team in brainstorming sessions, contributing creative solutions and approaches to assigned tasks'
      ]
    },
    {
      id: 3,
      title: 'Self Employed',
      company: '',
      date: '2023 - till',
      description: 'Started my tech journey developing websites and learning industry prerequisites daily.',
      responsibilities: [
        'Created responsive websites for small businesses',
        'Learned modern development frameworks and tools',
        'Participated in code reviews and agile development processes',
        'Learned and implemented new things daily'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline" ref={experienceRef}>
          {experienceData.map((exp, index) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-icon">
                <i className="fas fa-briefcase"></i>
              </div>
              <div className="timeline-content">
                <h3>{exp.title}</h3>
                {exp.company && <h4>{exp.company}</h4>}
                <span className="timeline-date">{exp.date}</span>
                <p>{exp.description}</p>
                <ul>
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx}>{responsibility}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;