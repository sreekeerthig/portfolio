import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { Section, childVariants } from './Section';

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

const building = [
  {
    name: 'CDC Data Pipeline',
    desc: 'Postgres logical replication → Kafka → multi-sink (S3 Parquet, Elasticsearch, PostgreSQL replica), with schema versioning and exactly-once delivery semantics.',
  },
  {
    name: 'QueueLess',
    desc: 'Real-time queue and appointment management system: booking, digital tokens, live queue position, and wait-time estimates.',
  },
  {
    name: 'Voice Bridge',
    desc: 'Serverless speech-to-speech translator (English ↔ Mandarin) built on AWS SAM (Lambda, DynamoDB, S3 + CloudFront, Transcribe/Translate/Polly).',
  },
];

/** Subtle 3D tilt following the cursor, spring-damped back to rest. */
function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(1200px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTransform('')}
      style={{ transform, transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      {children}
    </div>
  );
}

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
      <circle cx="140" cy="40" r="3" fill="#D97A34" />
    </svg>
  );
}

export default function Projects() {
  return (
    <Section id="projects" number="03 / Projects" title="Featured Projects">
      <CornerMotif />
      <div className="space-y-20">
        {featured.map((p) => (
          <motion.article key={p.name} variants={childVariants}>
            <TiltCard>
              <div className="border border-hairline bg-surface p-8 md:p-10">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-3xl tracking-tight text-paper">{p.name}</h3>
                  <span className="font-mono text-xs text-muted">{p.index}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="max-w-3xl text-base leading-relaxed text-muted">
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 border-t border-hairline pt-6">
                  {p.stack.map((s) => (
                    <span key={s} className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </div>

      <motion.div variants={childVariants} className="mt-24">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Currently building</h3>
        <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
          {building.map((b) => (
            <li key={b.name} className="grid gap-2 py-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <p className="font-serif text-xl text-paper">{b.name}</p>
                <span className="mt-1 inline-block font-mono text-[11px] uppercase tracking-[0.15em] text-ember">
                  in progress
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted md:col-span-8">{b.desc}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}
