// src/App.tsx
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Project } from './components/sections/Project';
import { Experience } from './components/sections/Experience';
import { Stack } from './components/sections/Stack';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';
import { useScrollSpy } from './hooks/useScrollSpy';
import type { SectionId } from './types';

const SECTIONS: SectionId[] = [
  'inicio',
  'proyecto',
  'experiencia',
  'stack',
  'formacion',
  'contacto',
];

function App() {
  useScrollSpy(SECTIONS);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Project />
        <Experience />
        <Stack />
        <Education />
      </main>
      <Contact />
    </>
  );
}

export default App;
