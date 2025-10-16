
import { useTypingEffect } from '../hooks/useTypingEffect';

const Hero = () => {
  const displayText = useTypingEffect([
    'Full Stack Developer',
    'Web Designer',
    'Problem Solver',
    'Tech Enthusiast'
  ]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hello, I'm <span className="highlight">Sandesh Gheware.</span></h1>
          <h2 className="typing-text">{displayText}</h2>
          <p>Passionate about creating innovative web solutions and bringing ideas to life through code.</p>
          <div className="hero-buttons">
            <a 
              href="#contact" 
              className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            >
              Get In Touch
            </a>
            <a 
              href="#projects" 
              className="btn btn-secondary"
              onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
            >
              View My Work
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-pic">
            <img src="./assets/MyImg03.jpg" alt="Sandesh Gheware" />
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <a 
          href="#about"
          onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
        >
          <i className="fas fa-chevron-down"></i>
        </a>
      </div>
    </section>
  );
};

export default Hero;