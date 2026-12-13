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
      'Task management app automating deadline tracking, recurring reminders, and multi-channel notifications, with AI-powered task creation and prioritization.',
      'APScheduler-based notification engine checking pending tasks every 60 seconds using timezone-aware deadline checks and configurable reminder intervals.',
      'Brevo email integration with retry logic up to 5 attempts, one-click snoozing, recurring task scheduling, plus SMS and WhatsApp support.',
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
      'Built a 6-stage CI/CD pipeline automating source integration, testing, building, and deployment of a serverless CRUD API from GitHub to production.',
      'Provisioned infrastructure with CloudFormation and SAM, configuring Lambda, API Gateway, and DynamoDB across isolated staging and production environments.',
      'Automated testing with pytest (80% coverage) and SAM template validation in CodeBuild, blocking deployment on failed checks.',
    ],
    github: 'https://github.com/Keerthi421/task-api',
  },
  {
    name: 'URL Shortener',
    index: 'P.03',
    tagline: 'Base62-encoded URL shortening with redirect analytics and QR codes.',
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    bullets: [
      'URL-shortening microservice using Base62 encoding for unique URL generation.',
      'Redirect analytics, QR code generation, and structured error responses for reliability and UX.',
    ],
    github: 'https://github.com/Keerthi421/URL-Shortener',
  },
];

function ProjectRow({ project, isOpen, onToggle }: { project: Featured; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div variants={childVariants} className="border-b border-hairline">
      <button
        onClick={onToggle}
        className="group flex w-full items-center gap-6 py-8 text-left transition-colors md:py-10"
      >
        <span className="font-mono text-xs text-muted md:text-sm">{project.index}</span>
        <h3 className="flex-1 font-serif text-3xl tracking-tight text-paper transition-colors group-hover:text-ember md:text-5xl lg:text-6xl">
          {project.name}
        </h3>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-hairline text-xl text-paper md:h-12 md:w-12"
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
            <div className="grid gap-8 pb-10 md:grid-cols-12 md:gap-10 md:pb-14">
              <p className="font-serif text-xl italic text-paper/80 md:col-span-4">
                {project.tagline}
              </p>
              <div className="md:col-span-8">
                <ul className="space-y-3">
                  {project.bullets.map((b, i) => (
                    <li key={i} className="text-sm leading-relaxed text-muted md:text-base">
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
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
