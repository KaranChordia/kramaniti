'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './KoshPreview.module.css';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import { KOSH_URL, SPASHT_URL } from '@/lib/seo';

const KOSH_SHELF = [
  { type: 'Agent', title: 'Research & synthesis' },
  { type: 'Skill', title: 'Workflow diagnostic' },
  { type: 'Plugin guide', title: 'Evaluate before connecting' },
  { type: 'Governance', title: 'Human review gate' },
];

const ECOSYSTEM_SURFACES = [
  {
    code: '[01/PARTNER]',
    name: 'Kramaniti',
    role: 'Clarity-to-systems partner',
    copy: 'Understand where the work gets stuck, build what genuinely helps, and make the value easier to explain.',
    href: '#services',
    cta: 'See how we work',
  },
  {
    code: '[02/PATTERN]',
    name: 'Kosh',
    role: 'Practical working library',
    copy: 'Find a useful guide, checklist or AI setup for the problem in front of you—and adapt it to the way you work.',
    href: KOSH_URL,
    cta: 'Explore Kosh',
  },
  {
    code: '[03/NEXT MOVE]',
    name: 'Spasht',
    role: 'Private clarity workspace',
    copy: 'Bring an unfinished idea or project, work through the context, and keep the next useful move in sight.',
    href: SPASHT_URL,
    cta: 'Make a next move clearer',
  },
];

export function KoshPreview() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.12 });

  return (
    <section className={styles.kosh} id="kosh" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className="micro-label">One family · Three ways to begin</span>
          <AnimatedHeading isVisible={isVisible}>
            Start with the kind of clarity you need.
          </AnimatedHeading>
          <p className="text-secondary">
            Kramaniti is the partner behind the system. <strong>Kosh</strong> gives you a useful pattern for the work in front of you. <strong>Spasht</strong> gives you a private place to turn an unfinished idea into a clearer next move.
          </p>
          <div className={styles.primaryActions}>
            <Link href={KOSH_URL} className={styles.link}>
              Explore Kosh
              <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <Link href={SPASHT_URL} className={styles.secondaryLink}>
              Open Spasht Workspace
              <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={styles.libraryObject} aria-label="A preview of the Kramaniti Kosh library">
          <div className={styles.objectHeader}>
            <span>Kramaniti Kosh</span>
            <span>Working library · 25+ patterns</span>
          </div>
          <div className={styles.shelf}>
            {KOSH_SHELF.map((item, index) => (
              <div className={styles.shelfItem} key={item.type}>
                <span className={styles.index}>0{index + 1}</span>
                <span className={styles.itemTitle}>{item.title}</span>
                <span className={styles.itemType}>{item.type}</span>
              </div>
            ))}
          </div>
          <p className={styles.objectNote}>Built to be useful before it is impressive.</p>
        </div>
      </div>

      <div className={styles.flywheelContainer}>
        <div className={styles.flywheelHeader}>
          <span className="micro-label">The Kramaniti family</span>
          <p className={styles.flywheelLead}>
            One belief, expressed at three levels: understand the work, use a useful pattern, and move forward with more clarity.
          </p>
        </div>

        <ul className={styles.ecosystemGrid} role="list" aria-label="Kramaniti product and service ecosystem">
          {ECOSYSTEM_SURFACES.map((surface) => (
            <li key={surface.name} className={styles.ecosystemCard}>
              <div className={styles.cardTop}>
                <span className={styles.cardCode}>{surface.code}</span>
                <span className={styles.cardRole}>{surface.role}</span>
              </div>
              <h3>{surface.name}</h3>
              <p>{surface.copy}</p>
              <Link href={surface.href} className={styles.cardLink}>
                <span>{surface.cta}</span>
                <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
