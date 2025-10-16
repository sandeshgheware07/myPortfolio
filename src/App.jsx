
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/index.css';

function App() {
  return (
    <div className="App">
      <Navigation />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Achievements />
      <Certificates />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;