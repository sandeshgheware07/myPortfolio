
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Education = () => {
  const educationRef = useScrollAnimation();

  const educationData = [
    {
      id: 1,
      title: "Bachelor in Computer Science Engineering",
      institution: "PCET's Pimpri Chinchwad University",
      date: "2023 - 2027",
      description: "Specialized in Software Engineering and Web Technologies."
    },
    {
      id: 2,
      title: "Higher Secondary School Certificate",
      institution: "Jr College Khamgaon",
      date: "2021 - 2023",
      description: "Completed Higher Secondary Schooling (12th)"
    },
    {
      id: 3,
      title: "Secondary School Certificate [CBSE]",
      institution: "Mt. Litera Zee School Latur",
      date: "2019 - 2021",
      description: "Completed Secondary Schooling (10th)"
    },
    {
      id: 4,
      title: "Primary Schooling",
      institution: "Podar International School, Dharashiv",
      date: "",
      description: ""
    }
  ];

  return (
    <section id="education" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="timeline" ref={educationRef}>
          {educationData.map((edu, index) => (
            <div key={edu.id} className="timeline-item">
              <div className="timeline-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="timeline-content">
                <h3>{edu.title}</h3>
                <h4>{edu.institution}</h4>
                {edu.date && <span className="timeline-date">{edu.date}</span>}
                {edu.description && <p>{edu.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;