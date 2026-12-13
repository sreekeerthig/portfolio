import { motion } from 'framer-motion';
import { Section, childVariants } from './Section';

const bullets = [
  'Diagnosed and resolved UI inconsistencies, backend issues, and rendering problems to improve application reliability.',
  'Analyzed API responses and data flow to identify and resolve integration issues between frontend and backend components.',
  'Tested fixes across environments, reported issues, and verified functional correctness before deployment.',
];

export default function Experience() {
  return (
    <Section id="experience" number="02 / Experience" title="Where I've worked">
      <div className="grid gap-8 md:grid-cols-12">
        <motion.div variants={childVariants} className="md:col-span-3">
          <p className="font-mono text-sm text-ember">Jan 2026 – May 2026</p>
        </motion.div>
        <div className="md:col-span-9">
          <motion.h3 variants={childVariants} className="font-serif text-2xl text-paper">
            SDE Intern — Fluentgrid Limited
          </motion.h3>
          <motion.ul variants={childVariants} className="mt-6 space-y-4 border-l border-hairline pl-6">
            {bullets.map((b, i) => (
              <li key={i} className="relative text-base leading-relaxed text-muted">
                <span className="absolute -left-[27px] top-2.5 h-1.5 w-1.5 rounded-full bg-graphite" />
                {b}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </Section>
  );
}
