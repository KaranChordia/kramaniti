'use client';

import type { CSSProperties, RefObject } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import styles from './Hero.module.css';

type HeroProps = { isActive?: boolean };

const headlineLines = [
  [
    { text: 'Clearer', index: 0 },
    { text: 'workflows', index: 1 },
    { text: 'inside.', index: 2, accent: true },
  ],
  [
    { text: 'Coherent', index: 3 },
    { text: 'brand', index: 4 },
    { text: 'outside.', index: 5, accent: true },
  ],
] as const;

const subheading =
  'We find where work gets stuck, build practical AI systems that help, and turn that clarity into a stronger story.';

function revealWords(text: string, delay: number) {
  const words = text.split(' ');

  return words.map((word, index) => (
    <span
      className={styles.revealWord}
      key={`${word}-${index}`}
      style={{
        '--word-index': index,
        '--reveal-delay': `${delay}ms`,
      } as CSSProperties}
    >
      {word}
      {index < words.length - 1 ? '\u00a0' : ''}
    </span>
  ));
}

export function Hero({ isActive = true }: HeroProps) {
  const [heroRef, isInView] = useIntersectionObserver({ threshold: 0.05 });
  const sectionRef = heroRef as RefObject<HTMLElement | null>;
  const shouldReveal = isActive && isInView;

  return (
    <section
      ref={sectionRef}
      className={`${styles.heroSection} ${shouldReveal ? styles.isActive : ''}`}
      id="hero"
      aria-labelledby="hero-heading"
    >
      <div className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.brandName}>{revealWords('Kramaniti', 20)}</p>
          <p className={styles.categoryEyebrow}>
            {revealWords('Human-Led AI Systems & Products', 60)}
          </p>

          <h1 className={styles.headline} id="hero-heading">
            {headlineLines.map((line, lineIndex) => (
              <span className={styles.headlineLine} key={`headline-line-${lineIndex}`}>
                {line.map((word, wordIndex) => (
                  <span
                    className={`${styles.revealWord} ${styles.headlineWord} ${'accent' in word ? styles.headlineAccent : ''}`}
                    key={`${word.text}-${word.index}`}
                    style={{ '--word-index': word.index } as CSSProperties}
                  >
                    {word.text}
                    {wordIndex < line.length - 1 ? '\u00a0' : ''}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className={styles.subheading}>{revealWords(subheading, 580)}</p>

          <div className={styles.actions} aria-label="Hero actions">
            <a href="#contact" className={styles.primaryAction}>
              <span className={styles.actionLabel}>{revealWords('Start with a workflow audit', 700)}</span>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 6l4 4-4 4" /></svg>
            </a>
            <a href="#method" className={styles.secondaryAction}>
              <span className={styles.actionLabel}>{revealWords('See how it works', 820)}</span>
              <span className={styles.directionMark} aria-hidden="true">↘</span>
            </a>
          </div>

        </div>
      </div>

      <a href="#problem" className={styles.scrollCue} aria-label="Why this matters">
        <span>{revealWords('Why this matters', 980)}</span>
        <span className={styles.scrollTrack} aria-hidden="true"><span /></span>
      </a>
    </section>
  );
}
