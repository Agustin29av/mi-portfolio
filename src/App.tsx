// src/App.tsx
import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Preloader } from './components/layout/Preloader';
import { Cursor } from './components/motion/Cursor';
import { Walker } from './components/motion/Walker';
import { About } from './components/sections/About';
import { Ai } from './components/sections/Ai';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Ticker } from './components/sections/Ticker';
import { startSmoothScroll } from './lib/scroll';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function App() {
  // Con movimiento reducido no hay telón de entrada: la portada aparece directamente.
  const [intro] = useState(() => !reducedMotion());
  const [ready, setReady] = useState(!intro);
  const onIntroDone = useCallback(() => setReady(true), []);

  useEffect(() => startSmoothScroll(), []);

  return (
    <MotionConfig reducedMotion="user">
      {intro && <Preloader onDone={onIntroDone} />}
      <Cursor />
      <Walker />
      <Navbar ready={ready} />
      <Hero ready={ready} />
      <main>
        <Ticker />
        <About />
        <Projects />
        <Ai />
        <div data-hideout className="rounded-[clamp(24px,3.4vw,56px)] bg-bone text-ink">
          <Experience />
          <Skills />
        </div>
      </main>
      <Contact />
    </MotionConfig>
  );
}

export default App;
