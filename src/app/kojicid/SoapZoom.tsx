'use client';

// Scroll-driven zoom into the soap bar. The picture is scaled from the
// reader's own scrolling, so it never moves by itself. With reduced
// motion (or no JavaScript) it stays a normal, static section.

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './kojicid.module.css';

export default function SoapZoom() {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const flood = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    el.dataset.live = 'true';
    let frame = 0;

    const draw = () => {
      frame = 0;
      const room = el.offsetHeight - window.innerHeight;
      if (room <= 0) return;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room));
      const z = Math.min(1, p / 0.62);
      const scale = Math.pow(11, z * z * 0.35 + z * 0.65);
      if (bar.current) bar.current.style.transform = `scale(${scale})`;
      if (flood.current) {
        flood.current.style.opacity = String(Math.min(1, Math.max(0, (p - 0.44) / 0.18)));
      }
      if (copy.current) {
        copy.current.style.opacity = String(Math.max(0, 1 - p * 5));
      }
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
    <section ref={section} className={styles.zoom} aria-labelledby="closer">
      <div className={styles.zoomStage}>
        <div ref={copy} className={styles.zoomCopy}>
          <h2 id="closer">Look a little closer</h2>
          <p>
            Four products, one ingredient at the heart of them. Kojic acid goes
            to work where skin makes too much pigment.
          </p>
        </div>
        <div ref={bar} className={styles.zoomBar}>
          <Image
            src="/images/kojicid/kojicid-soap-bar.webp"
            alt="Yellow Kojicid kojic acid soap bar with the Kojicid name pressed into it"
            width={2162}
            height={1324}
            sizes="(max-width: 800px) 86vw, 1100px"
          />
        </div>
        <div ref={flood} className={styles.zoomFlood} aria-hidden="true" />
      </div>
    </section>
  );
}
