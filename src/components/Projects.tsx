import { AnimatePresence, motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { useState } from 'react';
import { EASE, childVariants, sectionVariants } from './Section';

interface Featured {
  name: string;
  index: string;
  tagline: string;
  stack: string[];
  bullets: string[];
  github: string;
}

const featured: Featured[] = [
  {
    name: 'Deadline Reminder Engine',
    index: 'P.01',
    tagline: 'Task management with AI-powered prioritization and multi-channel reminders.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'APScheduler', 'JWT', 'Brevo'],
    bullets: [
      'Started as a simple reminder app, but the interesting part turned out to be the scheduling logic: a background job wakes up every minute and decides who needs a nudge based on how close their deadline is and how hard the task is.',
      'Reminders get more frequent the closer a deadline gets, hourly in the final day, no matter the task, so nothing slips through on a technicality.',
      'Notifications go out over email, SMS, and WhatsApp, with retries built in so a flaky network does not mean a missed deadline.',
    ],
    github: 'https://github.com/Keerthi421/Task-Remainder-1',
  },
  {
    name: 'Docket',
    index: 'P.02',
    tagline: 'A 6-stage serverless CI/CD pipeline, from GitHub commit to production.',
    stack: [
      'AWS CodePipeline',
      'CodeBuild',
      'CloudFormation',
      'SAM',
      'Lambda',
      'API Gateway',
      'DynamoDB',
      'Python',
    ],
    bullets: [
      'A commit to GitHub triggers a six-stage pipeline that tests, builds, and ships a serverless API without anyone touching a deploy button.',
      'Infrastructure is defined as code with CloudFormation and SAM, so staging and production stay identical and reproducible instead of drifting apart over time.',
      'Nothing reaches production without passing its tests first: a failed pytest run or a broken template stops the deploy cold.',
    ],
    github: 'https://github.com/Keerthi421/task-api',
  },
  {
    name: 'URL Shortener',
    index: 'P.03',
    tagline: 'Base62-encoded URL shortening with redirect analytics and QR codes.',
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    bullets: [
      'Every shortened link gets a compact Base62 code instead of a long random string, so links stay short without sacrificing uniqueness.',
      'Each redirect is logged quietly in the background, building out click counts, referrers, and device breakdowns you can actually look at later.',
    ],
    github: 'https://github.com/Keerthi421/URL-Shortener',
  },
];

function ProjectRow({ project, isOpen, onToggle }: { project: Featured; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      variants={childVariants}
      className={`group/row relative border-b border-hairline transition-colors ${isOpen ? 'bg-paper/[0.03]' : 'hover:bg-paper/[0.02]'}`}
    >
      <motion.span
        aria-hidden
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="pointer-events-none absolute -left-2 top-0 bottom-0 w-[2px] bg-ember md:-left-4"
      />
      <button onClick={onToggle} className="relative flex w-full items-center gap-6 px-2 py-8 text-left md:px-4 md:py-10">
        <span
          className={`font-mono text-xs transition-colors md:text-sm ${isOpen ? 'text-ember' : 'text-muted group-hover/row:text-paper/70'}`}
        >
          {project.index}
        </span>
        <h3 className="flex-1 font-serif text-3xl tracking-tight text-paper transition-colors group-hover/row:text-ember md:text-5xl lg:text-6xl">
          {project.name}
        </h3>
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.15em] text-muted transition-opacity md:inline md:opacity-0 md:group-hover/row:opacity-100">
          {isOpen ? 'close' : 'view'}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border text-xl transition-colors md:h-12 md:w-12 ${
            isOpen ? 'border-ember text-ember' : 'border-hairline text-paper group-hover/row:border-paper/40'
          }`}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 px-2 pb-10 md:grid-cols-12 md:gap-10 md:px-4 md:pb-16">
              <p className="font-serif text-xl italic text-paper/80 md:col-span-4">
                {project.tagline}
              </p>
              <div className="md:col-span-8">
                <ul className="space-y-3">
                  {project.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted md:text-base">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ember/70" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted transition-colors hover:border-ember/50 hover:text-ember"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-paper px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  <Github size={15} strokeWidth={1.5} />
                  View on GitHub
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="projects" className="border-t border-hairline">
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32"
      >
        <div className="mb-14 md:mb-20">
          <motion.p variants={childVariants} className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            03 / Projects
          </motion.p>
          <motion.h2
            variants={childVariants}
            className="mt-4 font-serif text-5xl font-light tracking-tight text-paper md:text-7xl"
          >
            Featured Projects
          </motion.h2>
          <motion.p variants={childVariants} className="mt-4 max-w-lg text-sm text-muted md:text-base">
            Click a project to see what's inside, the stack behind it, and the code.
          </motion.p>
        </div>

        <div className="border-t border-hairline">
          {featured.map((p, i) => (
            <ProjectRow
              key={p.name}
              project={p}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
