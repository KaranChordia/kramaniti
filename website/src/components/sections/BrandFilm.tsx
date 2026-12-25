'use client';

import React, { useState } from 'react';
import { AnimatedHeading } from '../ui/AnimatedHeading';
import styles from './BrandFilm.module.css';

const YOUTUBE_VIDEO_ID = 'M-X2wtTJLHQ';

export function BrandFilm() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className={styles.brandFilm} id="brand-film">
      <div className={styles.layout}>
        <div data-film className={styles.frame}>
          <div className={styles.screen}>
            {playing ? (
              <iframe
                src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1`}
                title="Clarity Before Scale | Introducing Kramaniti"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <a className={styles.poster}
                href={`https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`}
                target="_blank" rel="noreferrer"
                aria-label="Play Clarity Before Scale"
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  setPlaying(true);
                }}>
                <span className={styles.title}>Clarity <em>Before</em> Scale</span>
                <span className={styles.play}>Watch the film</span>
              </a>
            )}
          </div>
        </div>
        <div className={styles.copy}>
          <span className="micro-label">Short film</span>
          <AnimatedHeading isVisible>Why clarity comes first.</AnimatedHeading>
          <p className="text-secondary">
            See why Kramaniti starts with the work, chooses the right system, and communicates only after the direction is clear.
          </p>
          <a className={styles.inlineLink} href="#contact">Start with a workflow audit</a>
        </div>
      </div>
    </section>
  );
}
