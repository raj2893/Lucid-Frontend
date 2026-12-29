'use client';

// Scroll-driven: the reader travels through the red O of the logo and comes
// out in the shampoo section. Static without JavaScript or with reduced motion.

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './hairoshine.module.css';

export default function ThroughTheO() {
  const section = useRef<HTMLElement>(null);
  const mark = useRef<SVGGElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.dataset.live = 'true';
    let frame = 0;
    const draw = () => {
      frame = 0;
      const room = el.offsetHeight - window.innerHeight;
      if (room <= 0) return;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room));
      const z = Math.min(1, p / 0.62);
      const portrait = window.innerHeight / window.innerWidth;
      const scale = Math.pow(20 * Math.max(1, portrait * 1.5), z * z * 0.55 + z * 0.45);
      mark.current?.setAttribute('transform', `rotate(${z * -14}) scale(${scale})`);
      if (copy.current) copy.current.style.opacity = String(Math.max(0, 1 - p * 4.5));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={section} className={styles.through} aria-labelledby="scalp-first">
      <div className={styles.throughStage}>
        <Image
          src="/images/hairoshine/hairoshine-bubbles.webp"
          alt=""
          width={1240}
          height={1280}
          sizes="100vw"
          className={styles.throughBubbles}
        />
        <svg viewBox="-455 -200 910 400" className={styles.throughMark} aria-hidden="true">
          <g ref={mark}>
            {/* Dark wall with an O-shaped window */}
            <path
              fill="#14060e"
              fillRule="evenodd"
              d="M-4000-4000H4000V4000H-4000ZM8.6-42.8A32 44 -11.5 0 0 -31.4 6.4 32 44 -11.5 0 0 -8.6 42.8 32 44 -11.5 0 0 31.4 -6.4 32 44 -11.5 0 0 8.6-42.8Z"
            />
            <path
              fill="url(#o-red)"
              fillRule="evenodd"
              d="M0-50A50 50 0 1 0 0 50 50 50 0 1 0 0-50ZM8.6-42.8A32 44 -11.5 0 0 -31.4 6.4 32 44 -11.5 0 0 -8.6 42.8 32 44 -11.5 0 0 31.4 -6.4 32 44 -11.5 0 0 8.6-42.8Z"
            />
            <text x="-54" y="48" textAnchor="end" className={styles.throughText}>Hair</text>
            <text x="54" y="48" className={styles.throughText}>Shine</text>
          </g>
          <defs>
            <linearGradient id="o-red" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#ff4b8d" />
              <stop offset="1" stopColor="#c20f35" />
            </linearGradient>
          </defs>
        </svg>
        <div ref={copy} className={styles.throughCopy}>
          <h2 id="scalp-first">Shine is what people see. The scalp is where it starts.</h2>
          <p>Go through the O. We begin there.</p>
        </div>
      </div>
    </section>
  );
}
