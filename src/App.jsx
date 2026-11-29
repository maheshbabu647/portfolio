import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectJourney from './components/ProjectJourney';
import TechStack from './components/TechStack';
import Background from './components/Background';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <ProjectJourney />
        <TechStack />
        <Background />
      </main>
      <Footer />
    </div>
  );
}
