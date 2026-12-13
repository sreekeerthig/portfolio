import { motion } from 'framer-motion';
import { Section, TiltCard, childVariants } from './Section';

const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'System Design',
  'Database Management Systems',
  'Operating Systems',
  'Machine Learning',
];

const competitive = [
  { site: 'Codeforces', title: 'Specialist', href: 'https://codeforces.com/profile/Keerthi21' },
  { site: 'CodeChef', title: '4-star', href: 'https://www.codechef.com/users/keerthi215' },
  { site: 'LeetCode', title: 'Knight', href: 'https://leetcode.com/u/keerthi_54/' },
];

export default function About() {
  return (
    <Section id="about" number="01 / About">
      <div className="grid gap-5 md:grid-cols-12">
        <motion.div variants={childVariants} className="md:col-span-8">
          <TiltCard className="group h-full">
            <div className="h-full border border-hairline bg-surface p-8 transition-colors duration-300 group-hover:border-ember/40 md:p-10">
              <p className="text-lg leading-relaxed text-paper/90">
                I graduated with a B.Tech in Electrical Engineering from NIT Rourkela in 2026, but
                most of my time went into backend work: serverless pipelines, CI/CD automation,
                and systems that need to respond in real time.
              </p>
              <p className="mt-6 text-base leading-relaxed text-muted">
                Python and FastAPI are where I'm most at home, backed by PostgreSQL and
                SQLAlchemy, with AWS for everything that needs to run in production. I'm also an
                AWS Certified Cloud Practitioner.
              </p>

              <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Coursework
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {coursework.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-hairline bg-ink px-3 py-1.5 font-mono text-xs text-paper/85 transition-all duration-200 hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div variants={childVariants} className="md:col-span-4">
          <TiltCard className="group h-full">
            <div className="flex h-full flex-col border border-hairline bg-surface p-8 transition-colors duration-300 group-hover:border-ember/40">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Competitive programming
              </h3>
              <div className="mt-6 flex flex-1 flex-col justify-between divide-y divide-hairline">
                {competitive.map((c) => (
                  <a
                    key={c.site}
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link flex items-baseline justify-between py-4 first:pt-0"
                  >
                    <dt className="text-sm text-muted group-hover/link:text-paper">{c.site}</dt>
                    <dd className="font-serif text-xl text-paper group-hover/link:text-ember">
                      {c.title}
                    </dd>
                  </a>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </Section>
  );
}
