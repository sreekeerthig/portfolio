import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import LazyGraphCanvas from './graph/LazyGraphCanvas';
import { EASE } from './Section';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-6 py-3 backdrop-blur-xl transition-all duration-300 md:px-8 ${
          scrolled
            ? 'border-paper/15 bg-ink/60 shadow-[0_8px_30px_rgba(0,0,0,0.3)]'
            : 'border-paper/10 bg-ink/30'
        }`}
      >
        <a href="#top" className="font-serif text-lg tracking-tight text-paper">
          SK
        </a>
        <ul className="hidden gap-8 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors hover:text-ember"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="font-mono text-xs uppercase tracking-[0.15em] text-ember sm:hidden"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}

export function Hero() {
  const { scrollYProgress } = useScroll();
  const [graphProgress, setGraphProgress] = useState(0);

  useEffect(
    () => scrollYProgress.on('change', (v) => setGraphProgress(Math.min(v * 3, 1))),
    [scrollYProgress],
  );

  return <HeroInner graphProgress={graphProgress} />;
}

function HeroInner({ graphProgress }: { graphProgress: number }) {
  const { scrollYProgress } = useScroll();
  const textY = useTransform(scrollYProgress, [0, 0.25], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section id="top" className="relative flex min-h-screen items-end overflow-hidden">
      <LazyGraphCanvas scrollProgress={graphProgress} />
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 md:px-10 md:pb-32"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          className="pointer-events-auto"
        >
          <motion.h1
            variants={heroChild}
            className="text-balance mt-6 font-serif text-5xl font-light leading-[1.05] tracking-tight text-paper sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Sree Keerthi <span className="italic text-ember">Gattu</span>
          </motion.h1>
          <motion.p variants={heroChild} className="mt-6 text-lg text-paper/90 md:text-xl">
            Backend &amp; Distributed Systems Engineer
          </motion.p>
          <motion.p variants={heroChild} className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            I build serverless pipelines, CI/CD systems, and real-time backends that hold up
            under load.
          </motion.p>
          <motion.div variants={heroChild} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full border border-paper bg-paper px-6 py-3 font-mono text-sm text-ink transition-colors hover:bg-transparent hover:text-paper"
            >
              View Projects →
            </a>
            <a
              href="/Sree_Keerthi_Gattu_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-paper/40 px-6 py-3 font-mono text-sm text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              Resume ↓
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}

const heroChild = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
