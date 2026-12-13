import { motion } from 'framer-motion';
import { Section, childVariants } from './Section';

const groups: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'C++', 'SQL'] },
  {
    label: 'Frameworks / Libraries',
    items: ['FastAPI', 'SQLAlchemy', 'Pydantic', 'APScheduler', 'scikit-learn', 'Streamlit'],
  },
  { label: 'Databases', items: ['PostgreSQL', 'MySQL'] },
  {
    label: 'Cloud',
    items: ['AWS (Lambda, CloudFormation, SAM, CodePipeline, DynamoDB, API Gateway)'],
  },
  { label: 'Tools', items: ['Git', 'GitHub', 'REST APIs'] },
];

export default function Skills() {
  return (
    <Section id="skills" number="05 / Stack" title="Skills">
      <motion.p
        variants={childVariants}
        className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-muted"
      >
        Stack:
      </motion.p>
      <div className="space-y-8">
        {groups.map((g) => (
          <motion.div key={g.label} variants={childVariants} className="grid gap-3 md:grid-cols-12 md:gap-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:col-span-3 md:pt-1">
              {g.label}
            </h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-9">
              {g.items.map((item) => (
                <li key={item} className="font-mono text-sm text-paper/85">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
