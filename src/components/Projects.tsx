import { motion } from 'framer-motion';
import { Section, TiltCard, childVariants } from './Section';

interface Featured {
  name: string;
  index: string;
  stack: string[];
  bullets: string[];
}

const featured: Featured[] = [
  {
    name: 'Deadline Reminder Engine',
    index: 'P.01',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'APScheduler', 'JWT', 'Brevo'],
    bullets: [
      'Task management app automating deadline tracking, recurring reminders, and multi-channel notifications, with AI-powered task creation and prioritization.',
      'APScheduler-based notification engine checking pending tasks every 60 seconds using timezone-aware deadline checks and configurable reminder intervals.',
      'Brevo email integration with retry logic up to 5 attempts, one-click snoozing, recurring task scheduling, plus SMS and WhatsApp support.',
    ],
  },
  {
    name: 'Docket',
    index: 'P.02',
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
  },
  {
    name: 'URL Shortener',
    index: 'P.03',
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    bullets: [
      'URL-shortening microservice using Base62 encoding for unique URL generation.',
      'Redirect analytics, QR code generation, and structured error responses for reliability and UX.',
    ],
  },
];

/** Static faint node-and-line motif for the section corner. */
function CornerMotif() {
  return (
    <svg
      className="pointer-events-none absolute right-0 top-0 hidden h-56 w-56 text-graphite opacity-40 lg:block"
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <line x1="20" y1="180" x2="90" y2="120" stroke="currentColor" strokeWidth="1" />
      <line x1="90" y1="120" x2="160" y2="140" stroke="currentColor" strokeWidth="1" />
      <line x1="90" y1="120" x2="60" y2="60" stroke="currentColor" strokeWidth="1" />
      <line x1="60" y1="60" x2="140" y2="40" stroke="currentColor" strokeWidth="1" />
      <line x1="160" y1="140" x2="140" y2="40" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="180" r="3" fill="currentColor" />
      <circle cx="90" cy="120" r="3" fill="currentColor" />
      <circle cx="160" cy="140" r="3" fill="currentColor" />
      <circle cx="60" cy="60" r="3" fill="currentColor" />
      <circle cx="140" cy="40" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export default function Projects() {
  return (
    <Section id="projects" number="03 / Projects" title="Featured Projects">
      <CornerMotif />
      <div className="grid gap-6 lg:grid-cols-3">
        {featured.map((p) => (
          <motion.article key={p.name} variants={childVariants}>
            <TiltCard className="group h-full">
              <div className="flex h-full flex-col border border-hairline bg-surface p-7 transition-colors duration-300 group-hover:border-ember/40">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-2xl tracking-tight text-paper">{p.name}</h3>
                  <span className="font-mono text-xs text-muted">{p.index}</span>
                </div>
                <ul className="mt-5 flex-1 space-y-3">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="text-sm leading-relaxed text-muted">
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 border-t border-hairline pt-5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-hairline px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
