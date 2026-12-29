'use client';

// A curtain of hair, drawn strand by strand on a canvas. It parts once when
// the page opens. The band of shine follows the pointer (or the scroll on a
// phone). It stops drawing when off screen, and stays still for people who
// ask their device for reduced motion.

import { useEffect, useRef } from 'react';
import styles from './hairoshine.module.css';

interface Strand {
  side: number;
  at: number;
  width: number;
  tone: number;
  phase: number;
  wave: number;
  lock: number;
  shift: number;
}

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export default function HairCurtain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    const host = canvas?.parentElement;
    if (!canvas || !ctx || !host) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let strands: Strand[] = [];
    let frame = 0;
    let visible = true;
    let shine = 0.34;
    let shineTo = 0.34;
    let tilt = 0;
    let tiltTo = 0;
    let cost = 0;
    let skip = false;
    const born = performance.now();

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rand = seeded(77);
      const locks = 11;
      const perSide = w < 700 ? 100 : 185;
      strands = [];
      for (const side of [-1, 1]) {
        for (let i = 0; i < perSide; i++) {
          const lock = Math.floor(rand() * locks);
          const inLock = (rand() + rand()) / 2;
          strands.push({
            side,
            lock,
            at: (lock + inLock * 1.25) / locks,
            width: 0.7 + rand() * rand() * 4.2,
            tone: rand(),
            phase: lock * 1.7 + side,
            wave: 0.6 + rand() * 0.6,
            shift: (rand() - 0.5) * 0.12,
          });
        }
      }
      strands.sort((a, b) => a.tone - b.tone);
    };

    const draw = (now: number) => {
      frame = 0;
      // On slower devices, draw every second frame.
      skip = !skip;
      if (cost > 8 && skip && !still) {
        if (visible) frame = requestAnimationFrame(draw);
        return;
      }
      const started = performance.now();
      const t = still ? 0 : (now - born) / 1000;
      const intro = still ? 1 : 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - 0.15) / 1.9)), 4);
      const scroll = Math.min(1, Math.max(0, -host.getBoundingClientRect().top / h));
      shine += (shineTo - shine) * 0.07;
      tilt += (tiltTo - tilt) * 0.05;

      const small = w < 700;
      const open = (small ? 0.4 : 0.285) * w * intro + scroll * w * 0.2;
      const spread = small ? w * 0.42 : w * 0.34;

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      const pts = 7;

      for (const s of strands) {
        const sway = still ? 0 : Math.sin(t * 0.7 + s.phase) * 5 + tilt * 16 * (0.4 + s.at);
        const xs: number[] = [];
        for (let k = 0; k <= pts; k++) {
          const u = k / pts;
          const fall = 0.5 + 0.5 * Math.sin((Math.min(1, u * 1.25 + 0.12) - 0.5) * Math.PI);
          const gap = open * (0.46 + 0.54 * fall) - u * u * w * 0.03;
          const curl = Math.sin(u * 5.2 * s.wave + s.phase) * (small ? 5 : 13) * u;
          xs.push(w / 2 + s.side * (gap + s.at * spread) + curl + sway * u * u);
        }
        const c = Math.min(0.94, Math.max(0.04, shine + s.shift + Math.sin(s.phase * 2.1) * 0.05));
        const warm = s.lock % 4;
        const light =
          warm === 0 ? '255,166,150' : warm === 1 ? '255,214,170' : warm === 2 ? '236,120,170' : '255,196,186';
        const base = `rgb(${18 + s.tone * 26},${6 + s.tone * 9},${12 + s.tone * 16})`;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, base);
        g.addColorStop(Math.max(0, c - 0.2), base);
        g.addColorStop(c, `rgba(${light},${0.16 + s.tone * s.tone * 0.78})`);
        g.addColorStop(Math.min(1, c + 0.24), base);
        const c2 = Math.min(1, c + 0.46);
        if (c2 < 0.98) g.addColorStop(c2, `rgba(${light},${0.05 + s.tone * 0.2})`);
        g.addColorStop(1, base);
        ctx.strokeStyle = g;
        ctx.lineWidth = s.width;
        ctx.beginPath();
        ctx.moveTo(xs[0], -10);
        for (let k = 1; k < pts; k++) {
          const y = (k / pts) * (h + 20) - 10;
          const y2 = ((k + 1) / pts) * (h + 20) - 10;
          ctx.quadraticCurveTo(xs[k], y, (xs[k] + xs[k + 1]) / 2, (y + y2) / 2);
        }
        ctx.lineTo(xs[pts], h + 10);
        ctx.stroke();
      }
      cost += (performance.now() - started - cost) * 0.1;
      if (!still && visible) frame = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      shineTo = Math.min(0.92, Math.max(0.08, (e.clientY - r.top) / r.height));
      tiltTo = ((e.clientX - r.left) / r.width - 0.5) * 2;
    };
    const onScroll = () => {
      if (window.matchMedia('(hover: none)').matches) {
        shineTo = 0.3 + Math.min(1, window.scrollY / Math.max(1, h)) * 0.75;
      }
    };
    const onResize = () => {
      build();
      wake();
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });

    build();
    wake();
    watch.observe(host);
    window.addEventListener('resize', onResize);
    if (!still) {
      host.addEventListener('pointermove', onMove);
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      host.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} className={styles.curtain} aria-hidden="true" />;
}
