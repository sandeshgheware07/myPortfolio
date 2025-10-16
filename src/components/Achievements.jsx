
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Achievements = () => {
  const achievementsRef = useScrollAnimation();

  const achievementsData = [
    {
      id: 1,
      image: '/assets/Nirman.png',
      title: 'Nirman 2025',
      description: 'Q for the offline round of Nirman 2025 at Amity University, Mumbai.',
      date: 'January(28-30), 2025'
    },
    {
      id: 2,
      image: '/assets/TRYST.png',
      title: 'TRYST\'25',
      description: 'Qualified and secured a position in top 15 at Indian Institute of Technology, Delhi.',
      date: 'March(10-12), 2025'
    },
    {
      id: 3,
      image: '/assets/IIITD.png',
      title: 'Hack For Impact',
      description: 'Ranked in top 30 out of 2000 participants at prestigious IIIT Delhi.',
      date: 'March(21-22), 2025'
    },
    {
      id: 4,
      image: '/assets/Ignite.png',
      title: 'Ignite\'25',
      description: 'Top 05 finalist at a pitching competition at SVKM\'s UPG College, Mumbai.',
      date: 'March 05, 2025'
    }
  ];

  return (
    <section id="achievements" className="section bg-light">
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        <div className="achievements-grid" ref={achievementsRef}>
          {achievementsData.map((achievement) => (
            <div key={achievement.id} className="achievement-item">
              <img src={achievement.image} alt={achievement.title} className="achievement-img" />
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
              <span className="achievement-date">{achievement.date}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;