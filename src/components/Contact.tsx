import { motion, useInView } from 'framer-motion';
import { Github, Mail, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Section, TiltCard, childVariants } from './Section';

const CALENDLY_URL = 'https://calendly.com/sreekeerthig04/30min';

const links = [
  { icon: Mail, label: 'Email', value: 'sreekeerthig04@gmail.com', href: 'mailto:sreekeerthig04@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9177034233', href: 'tel:+919177034233' },
  { icon: Github, label: 'GitHub', value: 'github.com/Keerthi421', href: 'https://github.com/Keerthi421' },
];

function CalendlyWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '200px' });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (!document.querySelector('script[src*="calendly.com/assets/external/widget.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }

    const el = ref.current;
    if (!el) return;
    const observer = new MutationObserver(() => {
      if (el.querySelector('iframe')) {
        setLoaded(true);
        observer.disconnect();
      }
    });
    observer.observe(el, { childList: true, subtree: true });

    // Calendly's embed needs third-party storage access, which some browsers
    // (or non-HTTPS origins like localhost) refuse silently. Fall back to a
    // direct link if the iframe never shows up.
    const timeout = setTimeout(() => observer.disconnect(), 6000);
    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, [inView]);

  return (
    <div ref={ref} className="h-[700px] w-full">
      {inView && (
        <>
          <div
            className="calendly-inline-widget h-full w-full"
            data-url={`${CALENDLY_URL}?background_color=0a0a0b&text_color=ededee&primary_color=ffffff`}
          />
          {!loaded && (
            <div className="-mt-[700px] flex h-[700px] w-full flex-col items-center justify-center gap-4 bg-surface px-6 text-center">
              <p className="max-w-sm text-sm text-muted">
                The scheduler couldn't load here, often due to browser privacy settings. Open it
                directly instead.
              </p>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-paper px-5 py-2 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                Open scheduler ↗
              </a>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function Contact() {
  return (
    <Section id="contact" number="06 / Contact" title="Get in touch">
      <motion.p
        variants={childVariants}
        className="max-w-2xl font-serif text-3xl font-light leading-snug tracking-tight text-paper md:text-4xl"
      >
        Skills, experience, and projects, all in one place. Reach out directly or book time below.
      </motion.p>

      <div className="mt-14 grid gap-5 sm:grid-cols-3">
        {links.map((l) => (
          <motion.div key={l.label} variants={childVariants}>
            <TiltCard className="group h-full">
              <div className="flex h-full flex-col gap-4 border border-hairline bg-surface p-6 transition-colors duration-300 group-hover:border-ember/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ember transition-colors duration-300 group-hover:border-ember">
                  <l.icon size={17} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    {l.label}
                  </p>
                  <a
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="mt-2 block font-mono text-base text-paper transition-colors hover:text-ember"
                  >
                    {l.value}
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <motion.div variants={childVariants} className="mt-16">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Schedule a call
          </h3>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-ember underline-offset-8 transition-colors hover:text-paper hover:underline"
          >
            Open in new tab ↗
          </a>
        </div>
        <div className="overflow-hidden border border-hairline bg-surface">
          <CalendlyWidget />
        </div>
      </motion.div>
    </Section>
  );
}
