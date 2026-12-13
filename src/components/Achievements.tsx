import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Section, childVariants } from './Section';

function CountUp({ to, duration = 1.6 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return <span ref={ref}>{value.toLocaleString()}</span>;
}

const stats = [
  {
    platform: 'Codeforces',
    metric: '1544',
    label: 'Rating: Specialist',
    extra: 'Rank 117 in a global contest',
    href: 'https://codeforces.com/profile/Keerthi21',
  },
  {
    platform: 'CodeChef',
    metric: '1813',
    label: 'Rating: 4-star (Top 2%)',
    extra: 'Top 20 in national contests',
    href: 'https://www.codechef.com/users/keerthi215',
  },
  {
    platform: 'LeetCode',
    metric: '499',
    label: 'Knight level',
    extra: 'Rank 499 in a global contest',
    href: 'https://leetcode.com/u/keerthi_54/',
  },
];

export default function Achievements() {
  return (
    <Section id="achievements" number="04 / Achievements" title="Competitive programming">
      <div className="grid gap-px bg-hairline md:grid-cols-3">
        {stats.map((s) => (
          <motion.a
            key={s.platform}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            variants={childVariants}
            className="group bg-ink p-8 transition-colors duration-300 hover:bg-surface md:p-10"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted group-hover:text-paper">
              {s.platform}
            </p>
            <p className="mt-6 font-mono text-6xl font-medium tracking-tight text-paper md:text-7xl">
              <CountUp to={Number(s.metric.replace(/,/g, ''))} />
            </p>
            <p className="mt-4 text-sm text-paper/85">{s.label}</p>
            <p className="mt-1 text-sm text-muted">{s.extra}</p>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
