'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { washes } from './data';
import { createFoam, wobble } from './foam';
import styles from './face-wash.module.css';

// Streams of water: where they fall, how wide, how far ahead they run.
const STREAMS = [
  [0.04, 0.05, 0.2], [0.13, 0.035, 0.42], [0.22, 0.06, 0.26], [0.34, 0.045, 0.5], [0.45, 0.05, 0.18],
  [0.55, 0.06, 0.34], [0.66, 0.04, 0.52], [0.76, 0.06, 0.24], [0.87, 0.045, 0.44], [0.97, 0.05, 0.28],
];
function streams(u: number) {
  let far = 0;
  for (const [x, w, len] of STREAMS) {
    const d = (u - x) / (w * 1.35);
    far = Math.max(far, len * Math.sqrt(Math.max(0, 1 - d * d)));
  }
  return far;
}

/** Black lather fills the screen. Scrolling rinses it off, drip by drip. */
export default function Rinse() {
  const box = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const p = washes.charcoal;

  useEffect(() => {
    const el = box.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const foam = createFoam(canvas, true);
    if (!foam) return;
    el.dataset.on = 'true';

    let scale = Math.min(window.devicePixelRatio || 1, 1.25);
    const W = 96;
    let H = 60;
    let bytes = new Uint8Array(W * H);
    let raf = 0;
    let shown = -1;
    let near = false;
    let cost = 0;

    const size = () => {
      foam.resize(scale);
      H = Math.max(8, Math.round((W * canvas.clientHeight) / canvas.clientWidth));
      bytes = new Uint8Array(W * H);
      shown = -1;
    };

    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const t = Math.min(1, Math.max(0, -r.top / run));
      if (Math.abs(t - shown) < 0.0005) return;
      shown = t;
      const q = Math.min(1, Math.max(0, (t - 0.12) / 0.66));
      const edge = -0.62 + q * 1.86;
      for (let x = 0; x < W; x++) {
        const u = x / W;
        const drip = streams(u) * Math.min(1, q * 2.4) + 0.05 * wobble(u * 1.4, 7.1);
        for (let y = 0; y < H; y++) {
          const v = y / H;
          bytes[y * W + x] = 255 * Math.min(1, Math.max(0, (v - edge - drip) / 0.15 + 0.5));
        }
      }
      const t0 = performance.now();
      foam.draw(bytes, W, H);
      cost = cost * 0.8 + (performance.now() - t0) * 0.2;
      if (cost > 14 && scale > 0.6) {
        scale = 0.6;
        cost = 0;
        size();
      }
      el.style.setProperty('--first', String(1 - Math.min(1, Math.max(0, (q - 0.02) / 0.2))));
      el.style.setProperty('--second', String(Math.min(1, Math.max(0, (q - 0.55) / 0.25))));
      el.dataset.clean = q > 0.62 ? 'true' : 'false';
    };
    const ask = () => {
      if (!raf && near) raf = requestAnimationFrame(draw);
    };
    size();
    const io = new IntersectionObserver(
      ([en]) => {
        near = en.isIntersecting;
        ask();
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    const ro = new ResizeObserver(() => {
      size();
      ask();
    });
    ro.observe(canvas);
    window.addEventListener('scroll', ask, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', ask);
      foam.destroy();
    };
  }, []);

  return (
    <div ref={box} className={styles.rinse}>
      <div className={styles.rinseStage}>
        <canvas ref={canvasRef} className={styles.rinseCanvas} aria-hidden="true" />
        <h2 id="charcoal-title" className={styles.rinseTitle}>
          <span className={styles.rinseFirst}>Black goes on.</span>{' '}
          <span className={styles.rinseSecond}>Clean comes out.</span>
        </h2>
        <Image
          src={p.image}
          alt={p.alt}
          width={p.width}
          height={p.height}
          sizes="(max-width: 900px) 50vw, 26vw"
          className={styles.rinseTube}
        />
      </div>
    </div>
  );
}
