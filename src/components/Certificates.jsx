
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Certificates = () => {
  const certificatesRef = useScrollAnimation();

  const certificatesData = [
    {
      id: 1,
      image: '/assets/n8n.png',
      title: 'N8N Crash Course: Automate Your Life with AI',
      issuer: 'Lets Upgrade'
    },
    {
      id: 2,
      image: '/assets/Gfg.png',
      title: 'Competitive Programming by GeeksforGeeks',
      issuer: 'GeeksforGeeks'
    },
    {
      id: 3,
      image: '/assets/Hands on Python.png',
      title: 'HANDS-ON DATA DRIVEN PYTHON: WORKING WITH DATABASES',
      issuer: 'IIC, Pimpri Chinchwad University, Pune.'
    },
    {
      id: 4,
      image: '/assets/Modern AI Tools.png',
      title: 'Modern AI Tools- Build Whats Next',
      issuer: 'Saras AI Institute'
    },
    
    {
      id: 5,
      image: '/assets/CopyRight.png',
      title: 'Comprehensive Intellectual Property Right',
      issuer: 'IIC, Pimpri Chinchwad University, Pune.'
    }
  ];

  return (
    <section id="certificates" className="section">
      <div className="container">
        <h2 className="section-title">Certificates</h2>
        <div className="certificates-grid" ref={certificatesRef}>
          {certificatesData.map((certificate) => (
            <div key={certificate.id} className="certificate-item">
              {certificate.image ? (
                <img src={certificate.image} alt={certificate.title} className="certificate-img" />
              ) : (
                <div className="certificate-icon">
                  <i className={certificate.icon}></i>
                </div>
              )}
              <h3>{certificate.title}</h3>
              <p>{certificate.issuer}</p>
              {certificate.date && <span className="certificate-date">{certificate.date}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;