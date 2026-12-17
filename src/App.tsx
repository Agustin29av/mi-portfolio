// src/App.tsx
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main className="bg-page">
        <Projects />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </>
  );
}

export default App;
