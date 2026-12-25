'use client';
import React from 'react';
import styles from './Story.module.css';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { AnimatedHeading } from '../ui/AnimatedHeading';

const layers = [
  {
    number: '01',
    label: 'Work clarity',
    title: 'See the work clearly',
    description: 'Follow how work really moves, where it slows down, and which problem is worth solving first.',
  },
  {
    number: '02',
    label: 'Useful systems',
    title: 'Build what helps',
    description: 'Simplify the bottleneck, connect the right tools, and automate the repeatable parts with care.',
  },
  {
    number: '03',
    label: 'Coherent brand',
    title: 'Make the value coherent',
    description: 'Let the clearer business show up through a message people can understand, trust, and act on.',
  }
];

export function Story() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section className={styles.story} id="method" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className={styles.container}>
        <div className={`${styles.header} ${isVisible ? styles.visible : ''}`}>
          <span className="micro-label">The method</span>
          <AnimatedHeading isVisible={isVisible}>First understand the work. Then build what helps. Then tell the story clearly.</AnimatedHeading>
          <p className="text-secondary">
            One connected route: strategy, systems and story working together.
          </p>
        </div>

        {/* Layered Orbit Visualization */}
        <div data-assembly className={styles.track}>
        <div className={`${styles.orbitStage} ${isVisible ? styles.stageVisible : ''}`}>
          <div data-dock className={styles.orbitVisual} aria-hidden="true" />

          {/* Text descriptions — no cards, just flowing text */}
          <div className={styles.layerTexts}>
            {layers.map((layer, index) => (
              <div
                key={layer.number}
                className={`${styles.layerRow} ${isVisible ? styles.layerRowVisible : ''}`}
                style={{ '--row-delay': index } as React.CSSProperties}
              >
                <span className={styles.layerNumber}>{layer.number}</span>
                <div className={styles.layerContent}>
                  <span className={styles.layerTitle}>{layer.title}</span>
                  <span className={styles.layerDesc}>{layer.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
