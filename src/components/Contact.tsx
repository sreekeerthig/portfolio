import { motion } from 'framer-motion';
import { Github, Mail, MapPin, Phone } from 'lucide-react';
import { Section, childVariants } from './Section';

const links = [
  { icon: Mail, label: 'Email', value: 'sreekeerthig93@gmail.com', href: 'mailto:sreekeerthig93@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9177034233', href: 'tel:+919177034233' },
  { icon: Github, label: 'GitHub', value: 'github.com/Keerthi', href: 'https://github.com/Keerthi' },
  { icon: MapPin, label: 'Location', value: 'Visakhapatnam, India', href: undefined },
];

export default function Contact() {
  return (
    <Section id="contact" number="06 / Contact" title="Get in touch">
      <motion.p
        variants={childVariants}
        className="max-w-2xl font-serif text-3xl font-light leading-snug tracking-tight text-paper md:text-4xl"
      >
        Open to <span className="text-ember">SDE-1</span> and new-grad backend engineering roles.
      </motion.p>

      <motion.ul variants={childVariants} className="mt-14 divide-y divide-hairline border-y border-hairline">
        {links.map((l) => (
          <li key={l.label}>
            <div className="flex items-center justify-between py-5">
              <span className="flex items-center gap-3 text-sm text-muted">
                <l.icon size={16} strokeWidth={1.5} className="text-muted" />
                {l.label}
              </span>
              {l.href ? (
                <a
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel={l.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="font-mono text-sm text-paper transition-colors hover:text-ember"
                >
                  {l.value}
                </a>
              ) : (
                <span className="font-mono text-sm text-paper">{l.value}</span>
              )}
            </div>
          </li>
        ))}
      </motion.ul>

      <motion.p variants={childVariants} className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        Sree Keerthi Gattu — Visakhapatnam, India — 2026
      </motion.p>
    </Section>
  );
}
