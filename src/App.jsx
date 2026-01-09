import { ThemeProvider } from './theme/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Activity from './components/Activity';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

function App() {
  return (
    <ThemeProvider>
      <Cursor />
      <div className="min-h-screen bg-white dark:bg-[#0B0F19] transition-colors duration-300">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Activity />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
