
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Projects = () => {
  const projectsRef = useScrollAnimation();

  const projectsData = [
    {
      id: 1,
      icon: 'fas fa-shopping-cart',
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with HTML, CSS and JavaScript. Features include user authentication, payment integration, and admin dashboard.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      demoLink: '#',
      githubLink: '#'
    },
    {
      id: 2,
      icon: 'fas fa-tasks',
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates and drag-and-drop functionality.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      demoLink: '#',
      githubLink: '#'
    }
  ];

  return (
    <section id="projects" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid" ref={projectsRef}>
          {projectsData.map((project) => (
            <div key={project.id} className="project-item">
              <div className="project-image">
                <i className={project.icon}></i>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.demoLink} className="btn btn-small">Live Demo</a>
                  <a href={project.githubLink} className="btn btn-outline btn-small">GitHub</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;