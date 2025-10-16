import  { useEffect, useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Skills = () => {
  const skillsRef = useScrollAnimation();

  const skillsData = {
    frontend: [
      { name: 'HTML/CSS', level: '65%' },
      { name: 'JavaScript', level: '60%' },
      { name: 'React', level: '40%' }
    ],
    backend: [
      { name: 'Node.js', level: '40%' },
      { name: 'Python', level: '70%' },
      { name: 'PHP', level: '60%' },
      { name: 'MongoDB', level: '30%' }
    ],
    tools: [
      { name: 'Git', level: '45%' },
      { name: 'Docker', level: '20%' },
      { name: 'AWS', level: '35%' },
      { name: 'UI/UX Design', level: '80%' }
    ]
  };

  useEffect(() => {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillBar = entry.target;
            const width = skillBar.getAttribute('data-width');
            setTimeout(() => {
              skillBar.style.width = width;
            }, 200);
            skillObserver.unobserve(skillBar);
          }
        });
      },
      { threshold: 0.5 }
    );

    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar) => skillObserver.observe(bar));

    return () => {
      skillBars.forEach((bar) => skillObserver.unobserve(bar));
    };
  }, []);

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid" ref={skillsRef}>
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="skill-category">
              <h3>{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
              {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <span>{skill.name}</span>
                  <div className="skill-bar">
                    <div 
                      className="skill-progress" 
                      data-width={skill.level}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;