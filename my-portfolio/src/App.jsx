import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import ExperienceTimeline from "./components/ExperienceTimeline";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <ExperienceTimeline />
      <Projects />
      <Contact />
    </main>
  );
}