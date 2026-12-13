import { motion, type Variants } from 'framer-motion';
import { useRef, useState, type ReactNode } from 'react';

export const EASE = [0.16, 1, 0.3, 1] as const;

export const sectionVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

export const childVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

interface SectionProps {
  id: string;
  number: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, number, title, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`border-t border-hairline ${className}`}>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32"
      >
        <div className="mb-14 md:mb-20">
          <motion.p variants={childVariants} className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {number}
          </motion.p>
          {title && (
            <motion.h2
              variants={childVariants}
              className="mt-4 font-serif text-4xl font-light tracking-tight text-paper md:text-5xl"
            >
              {title}
            </motion.h2>
          )}
        </div>
        {children}
      </motion.div>
    </section>
  );
}

/** Subtle 3D tilt following the cursor, spring-damped back to rest. */
export function TiltCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(1200px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTransform('')}
      style={{ transform, transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
      className={className}
    >
      {children}
    </div>
  );
}
