'use client';

import { useEffect, useRef } from 'react';
import { createFoam, wobble } from './foam';
import styles from './face-wash.module.css';

/**
 * The hero starts covered in lather. An invisible hand wipes it off and
 * shows the three tubes. After that, rubbing the page makes new lather.
 */
export default function HeroFoam() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    if (!canvas || !hero) return;
    const foam = createFoam(canvas, false);
    if (!foam) return;
    canvas.dataset.on = 'true';

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let scale = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0;
    let H = 0;
    let m = new Float32Array(0);
    let rest = new Float32Array(0);
    let bytes = new Uint8Array(0);
    let raf = 0;
    let last = 0;
    let clock = 0;
    let slow = 0;
    let quiet = 0;
    let visible = true;

    const setup = (keep: boolean) => {
      foam.resize(scale);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      const w = 72;
      const h = Math.max(8, Math.round((w * ch) / cw));
      if (keep && w === W && h === H) return;
      W = w;
      H = h;
      m = new Float32Array(w * h);
      rest = new Float32Array(w * h);
      bytes = new Uint8Array(w * h);
      const stage = hero.querySelector<HTMLElement>('[data-stage]');
      const top = stage ? stage.offsetTop / ch : 0.45;
      const px = 1 / ch;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const u = (x + 0.5) / w;
          const v = (y + 0.5) / h;
          const edge = top + (10 + 58 * wobble(u, 1.7) ** 2) * px;
          const heap = 1 - (8 + 62 * wobble(u, 5.2) ** 1.6) * px;
          const a = Math.min(1, Math.max(0, (edge - v) / (46 * px) + 0.5));
          const b = Math.min(1, Math.max(0, (v - heap) / (50 * px) + 0.42));
          const i = y * w + x;
          rest[i] = Math.max(a, b);
          m[i] = keep || still ? rest[i] : 1;
        }
      }
    };

    const brush = (cx: number, cy: number, r: number, add: boolean, power: number) => {
      const aspect = canvas.clientHeight / canvas.clientWidth;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const dx = (x + 0.5) / W - cx;
          const dy = ((y + 0.5) / H - cy) * aspect;
          const d = (dx * dx + dy * dy) / (r * r);
          if (d > 1) continue;
          const i = y * W + x;
          const k = (1 - d) * power;
          m[i] = add ? Math.min(1, m[i] + k) : Math.max(rest[i], m[i] - k);
        }
      }
    };

    const paint = () => {
      for (let i = 0; i < m.length; i++) bytes[i] = m[i] * 255;
      foam.draw(bytes, W, H);
    };

    const WIPE0 = 0.35;
    const WIPE1 = 2.0;
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.3, (now - (last || now)) / 1000);
      // Drop the resolution on slower phones instead of dropping frames.
      if (last && now - last > 30 && now - last < 400) slow++;
      last = now;
      if (slow > 14 && scale > 0.6) {
        scale = Math.max(0.6, scale * 0.72);
        slow = 0;
        foam.resize(scale);
      }
      const before = clock;
      clock += dt;
      if (clock > WIPE0 && before < WIPE1) {
        const parts = Math.max(3, Math.ceil(dt / 0.01));
        for (let s = 0; s < parts; s++) {
          const t = Math.min(1, (before + ((s + 1) / parts) * dt - WIPE0) / (WIPE1 - WIPE0));
          const e = t * t * (3 - 2 * t);
          brush(0.02 + e * 0.96, 0.7 + 0.15 * Math.sin(e * 15), 0.2, false, 0.6);
        }
      }
      let change = 0;
      const settle = clock > WIPE1 ? 1 - Math.exp(-dt * 1.15) : 0;
      for (let i = 0; i < m.length; i++) {
        const d = (rest[i] - m[i]) * settle;
        m[i] += d;
        change = Math.max(change, Math.abs(rest[i] - m[i]));
      }
      paint();
      quiet = clock > WIPE1 && change < 0.012 ? quiet + 1 : 0;
      if (visible && quiet < 3) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf || !visible || still) return;
      last = 0;
      quiet = 0;
      raf = requestAnimationFrame(tick);
    };

    let lx = -1;
    let ly = -1;
    const rub = (e: PointerEvent) => {
      if (still || clock < WIPE1) return;
      const b = canvas.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width;
      const y = (e.clientY - b.top) / b.height;
      const tap = e.type === 'pointerdown';
      const moved = Math.hypot((x - lx) * b.width, (y - ly) * b.height);
      lx = x;
      ly = y;
      if (!tap && moved > 260) return;
      brush(x, y, (tap ? 110 : 62) / b.width, true, tap ? 0.9 : Math.min(0.34, moved / 90));
      wake();
    };

    setup(false);
    if (still) paint();
    else wake();

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) wake();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      setup(true);
      paint();
      wake();
    });
    ro.observe(canvas);
    hero.addEventListener('pointermove', rub, { passive: true });
    hero.addEventListener('pointerdown', rub, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      hero.removeEventListener('pointermove', rub);
      hero.removeEventListener('pointerdown', rub);
      foam.destroy();
    };
  }, []);

  return <canvas ref={ref} className={styles.heroFoam} aria-hidden="true" />;
}
