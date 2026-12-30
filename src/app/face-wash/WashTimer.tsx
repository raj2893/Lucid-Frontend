'use client';

import { useEffect, useRef, useState } from 'react';
import { timer } from './data';
import styles from './face-wash.module.css';

const TOTAL = 60;
// Bubble clusters for each part of the face: x, y, radius.
const ZONES: Record<string, [number, number, number][]> = {
  forehead: [[150,118,15],[172,106,19],[200,101,21],[228,106,19],[250,118,15],[186,122,13],[214,121,14],[163,128,9],[238,129,9],[200,127,9]],
  nose: [[200,196,11],[192,212,12],[209,211,12],[200,224,10],[186,226,8],[215,226,8],[200,288,14],[185,284,10],[215,284,10],[200,302,9]],
  cheeks: [[146,214,17],[163,226,15],[144,238,13],[158,246,11],[134,224,9],[254,214,17],[237,226,15],[256,238,13],[242,246,11],[266,224,9]],
  jaw: [[136,264,11],[148,281,12],[163,297,12],[180,309,10],[264,264,11],[252,281,12],[237,297,12],[220,309,10],[124,152,9],[276,152,9],[122,170,8],[278,170,8]],
};

export default function WashTimer() {
  const [left, setLeft] = useState<number | null>(null);
  const end = useRef(0);
  const running = left !== null && left > 0;
  const done = left === 0;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setLeft(Math.max(0, Math.ceil((end.current - Date.now()) / 1000)));
    }, 200);
    return () => window.clearInterval(id);
  }, [running]);

  const start = () => {
    end.current = Date.now() + TOTAL * 1000;
    setLeft(TOTAL);
  };

  const gone = left === null ? 0 : TOTAL - left;
  const step = running ? Math.min(3, Math.floor(gone / 15)) : -1;

  return (
    <section id="how-to-use" className={styles.timer} aria-labelledby="timer-title">
      <div className={styles.timerGrid}>
        <div className={styles.faceBox}>
          <svg viewBox="70 20 260 330" className={styles.face} role="img" aria-label="Drawing of a face showing where to massage the lather">
            <circle className={styles.ring} cx="200" cy="196" r="126" pathLength={60} strokeDasharray="60" strokeDashoffset={left === null ? 60 : left} transform="rotate(-90 200 196)" />
            <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M126 170C122 108 154 80 200 80s78 28 74 90c-2 44-10 84-30 112-14 20-28 32-44 32s-30-12-44-32c-20-28-28-68-30-112Z" />
              <path d="M126 178c-10-6-17 1-14 14 3 15 9 26 18 25M274 178c10-6 17 1 14 14-3 15-9 26-18 25" />
              <path d="M127 150c-16-46 14-92 73-92s89 46 73 92" />
              <path d="M172 62c-12-24 6-40 28-40s40 16 28 40" />
              <path d="M150 158c9-7 22-7 31-1M219 157c9-6 22-6 31 1" />
              <path d="M152 180c8 7 20 7 27 0M221 180c7 7 19 7 27 0" />
              <path d="M156 184l-4 6M165 186l-1 7M174 184l3 6M226 184l-3 6M235 186l1 7M244 184l4 6" strokeWidth="2.2" />
              <path d="M200 184c-1 14-8 24-9 32 2 6 16 6 18 0" />
              <path d="M180 254c8-6 14-7 20-3 6-4 12-3 20 3-6 9-13 12-20 12s-14-3-20-12ZM180 254c12 3 28 3 40 0" />
            </g>
            {timer.map((s, i) => (
              <g key={s.zone} className={styles.zone} data-on={done ? false : i <= step} data-now={i === step}>
                {ZONES[s.zone].map(([x, y, r], k) => (
                  <g key={k} style={{ transformOrigin: `${x}px ${y}px`, transitionDelay: `${k * 90}ms` }}>
                    <circle cx={x} cy={y} r={r} />
                    <path d={`M${x - r * 0.55} ${y - r * 0.2}a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.4} ${-r * 0.4}`} />
                  </g>
                ))}
              </g>
            ))}
          </svg>
        </div>
        <div>
          <h2 id="timer-title">Wash with me. Sixty seconds.</h2>
          <p className={styles.lede}>
            Most of us rinse off in ten. Take your phone to the sink, wet your face, squeeze out a
            coin-sized amount, rub up a lather and press start.
          </p>
          <div className={styles.timerRow}>
            <button type="button" className={styles.primary} onClick={start}>
              {left === null ? 'Start the 60 seconds' : 'Start again'}
            </button>
            {left !== null && (
              <span className={styles.count} role="timer">
                {left}
              </span>
            )}
          </div>
          <p className={styles.now} aria-live="polite">
            {done && 'Done. Rinse with normal water, pat dry, moisturise.'}
            {running && `${timer[step].title}. ${timer[step].how}`}
          </p>
          <ol className={styles.steps}>
            {timer.map((s, i) => (
              <li key={s.zone} data-now={i === step}>
                <strong>{s.title}</strong> {s.how}
              </li>
            ))}
          </ol>
          <p className={styles.small}>
            Sixty seconds suits the Vitamin C and Charcoal washes. For Kojicid Facewash, 20 to 30
            seconds is enough.
          </p>
        </div>
      </div>
    </section>
  );
}
