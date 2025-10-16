
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  const aboutRef = useScrollAnimation();

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content" ref={aboutRef}>
          <div className="about-text">
            <p>
              I'm a passionate Full Stack Developer with a year of experience in creating dynamic 
              and user-friendly web applications. I love solving complex problems and turning 
              creative ideas into functional digital solutions.
            </p>
            <p>
              My journey in web development started with curiosity about how websites work, 
              and it has evolved into a deep passion for creating meaningful digital experiences. 
              I'm constantly learning new technologies and improving my skills.
            </p>
          </div>
          <div className="about-image">
            <div className="about-pic">
              <img src="./assets/MyImg02.jpg" alt="Sandesh Gheware" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;