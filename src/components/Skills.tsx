import { motion } from 'framer-motion';
import { Section, TiltCard, childVariants } from './Section';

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
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {groups.map((g) => (
          <motion.div key={g.label} variants={childVariants} className="mb-5 break-inside-avoid">
            <TiltCard className="group">
              <div className="border border-hairline bg-surface p-6 transition-colors duration-300 group-hover:border-ember/40">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  {g.label}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-hairline bg-ink px-3 py-1.5 font-mono text-xs text-paper/85 transition-all duration-200 hover:border-paper hover:bg-paper hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
