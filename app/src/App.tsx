import Starfield from './components/Starfield';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Achievement from './components/Achievement';
import Journey from './components/Journey';
import Plans from './components/Plans';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-cosmic-black text-text-bright">
      <Starfield />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Achievement />
        <Journey />
        <Plans />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
