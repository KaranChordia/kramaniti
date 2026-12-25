'use client';
import React from 'react';
import styles from './Workflows.module.css';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { AnimatedHeading } from '../ui/AnimatedHeading';


const steps = [
  {
    title: 'Understand',
    copy: 'See how the work actually happens today.'
  },
  {
    title: 'Find the bottleneck',
    copy: 'Choose the one delay, handoff, or decision worth fixing first.'
  },
  {
    title: 'Design',
    copy: 'Shape the simplest useful system around the real work.'
  },
  {
    title: 'Build',
    copy: 'Create the workflow, tools, and clear instructions.'
  },
  {
    title: 'Put it into use',
    copy: 'Help the team use it, review it, and know when to step in.'
  },
  {
    title: 'Story',
    copy: 'Explain the value in language customers can understand.'
  },
  {
    title: 'Improve',
    copy: 'Learn from real use and make the system better over time.'
  }
];

export function Workflows() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  return (
    <section className={styles.workflows} id="workflows" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="micro-label">Process</span>
          <AnimatedHeading isVisible={isVisible}>A clear path from stuck work to a useful system.</AnimatedHeading>
          <p className="text-secondary">We start with how the work really happens, not with a tool we want to sell.</p>
        </div>

        <ol data-path className={styles.path}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <span data-stop className={styles.stop} aria-hidden="true" />
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p className="text-secondary">{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
