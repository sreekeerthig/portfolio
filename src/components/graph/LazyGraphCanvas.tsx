import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import GraphFallback from './GraphFallback';

const Graph3D = lazy(() => import('./Graph3D'));

interface GraphHostProps {
  scrollProgress: number;
}

/**
 * Chooses between the WebGL scene (desktop) and the 2D canvas fallback
 * (mobile / low-power / reduced motion), deferred until after first paint,
 * and pauses rendering when the hero scrolls out of view.
 */
export default function LazyGraphCanvas({ scrollProgress }: GraphHostProps) {
  const [show, setShow] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [use3D, setUse3D] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReducedMotion(motionMq.matches);
      const isSmall = window.matchMedia('(max-width: 767px)').matches;
      const lowCores = (navigator.hardwareConcurrency ?? 8) <= 4;
      setUse3D(!isSmall && !lowCores);
    };
    update();
    motionMq.addEventListener('change', update);
    window.addEventListener('resize', update);
    const id = window.setTimeout(() => setShow(true), 150);
    return () => {
      motionMq.removeEventListener('change', update);
      window.removeEventListener('resize', update);
      window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.02 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const active = show && inView;

  return (
    <div ref={rootRef} className="absolute inset-0" aria-hidden="true">
      {active ? (
        use3D ? (
          <Suspense fallback={null}>
            <Graph3D scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
          </Suspense>
        ) : (
          <GraphFallback scrollProgress={scrollProgress} reducedMotion={reducedMotion} animate={!reducedMotion} />
        )
      ) : null}
    </div>
  );
}
