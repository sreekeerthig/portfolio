import { motion } from 'framer-motion';
import { Section, TiltCard, childVariants } from './Section';

const bullets = [
  'Diagnosed and resolved UI inconsistencies, backend issues, and rendering problems to improve application reliability.',
  'Analyzed API responses and data flow to identify and resolve integration issues between frontend and backend components.',
  'Tested fixes across environments, reported issues, and verified functional correctness before deployment.',
];

export default function Experience() {
  return (
    <Section id="experience" number="02 / Experience" title="Where I've worked">
      <motion.div variants={childVariants}>
        <TiltCard className="group">
          <div className="border border-hairline bg-surface p-8 transition-colors duration-300 group-hover:border-ember/40 md:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="font-serif text-2xl text-paper md:text-3xl">
                SDE Intern, <span className="text-ember">Fluentgrid Limited</span>
              </h3>
              <p className="font-mono text-sm text-muted">Jan 2026 – May 2026</p>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {bullets.map((b, i) => (
                <li
                  key={i}
                  className="border border-hairline bg-ink/40 p-5 text-sm leading-relaxed text-muted"
                >
                  <span className="mb-3 block font-mono text-xs text-ember">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </TiltCard>
      </motion.div>
    </Section>
  );
}
