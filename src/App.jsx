import Navbar from './components/Navbar';
import About from './components/About';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-[#111113] min-h-screen text-white font-sans selection:bg-[#ffdf00] selection:text-black">
      <Navbar />
      <main>
        <About />
        <Education />
        <Certifications />
        <Projects />
        <Skills />
        <Services />
      </main>
      <Contact />
    </div>
  );
}

export default App;
