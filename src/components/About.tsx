import { motion } from 'framer-motion';
import { Section, childVariants } from './Section';

const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'System Design',
  'Database Management Systems',
  'Operating Systems',
  'Machine Learning',
];

const competitive = [
  { site: 'Codeforces', title: 'Specialist' },
  { site: 'CodeChef', title: '4-star' },
  { site: 'LeetCode', title: 'Knight' },
];

export default function About() {
  return (
    <Section id="about" number="01 / About">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <motion.p variants={childVariants} className="text-lg leading-relaxed text-paper/90">
            2026 B.Tech graduate in Electrical Engineering from NIT Rourkela (Nov 2022 – May 2026),
            working on backend systems — serverless pipelines, CI/CD automation, and real-time
            services.
          </motion.p>
          <motion.p variants={childVariants} className="mt-6 text-base leading-relaxed text-muted">
            AWS Certified Cloud Practitioner (2026). Core stack: Python, C++, SQL, FastAPI,
            PostgreSQL, SQLAlchemy, AWS.
          </motion.p>

          <motion.h3
            variants={childVariants}
            className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-muted"
          >
            Coursework
          </motion.h3>
          <motion.ul variants={childVariants} className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {coursework.map((c) => (
              <li key={c} className="text-sm text-paper/80">
                {c}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <motion.h3
            variants={childVariants}
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted"
          >
            Competitive programming
          </motion.h3>
          <motion.dl variants={childVariants} className="mt-4 divide-y divide-hairline border-y border-hairline">
            {competitive.map((c) => (
              <div key={c.site} className="flex items-baseline justify-between py-3">
                <dt className="text-sm text-muted">{c.site}</dt>
                <dd className="font-mono text-sm text-paper">{c.title}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </Section>
  );
}
