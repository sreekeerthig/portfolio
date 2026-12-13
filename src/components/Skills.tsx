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
    items: ['AWS Lambda', 'CloudFormation', 'SAM', 'CodePipeline', 'DynamoDB', 'API Gateway'],
  },
  { label: 'Tools', items: ['Git', 'GitHub', 'REST APIs'] },
];

export default function Skills() {
  return (
    <Section id="skills" number="05 / Stack" title="Skills">
      <div className="divide-y divide-hairline border-y border-hairline">
        {groups.map((g) => (
          <motion.div
            key={g.label}
            variants={childVariants}
            className="grid gap-4 py-7 sm:grid-cols-[200px_1fr] sm:gap-8"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted sm:pt-1.5">
              {g.label}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-hairline bg-ink px-3 py-1.5 font-mono text-xs text-paper/85 transition-all duration-200 hover:border-paper hover:bg-paper hover:text-ink"
                >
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
