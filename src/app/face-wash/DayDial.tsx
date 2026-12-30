'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import BuyButton from './BuyButton';
import { washes, type WashId } from './data';
import styles from './face-wash.module.css';

type RGB = [number, number, number];
const SKY: { at: number; top: RGB; low: RGB }[] = [
  { at: 0, top: [8, 10, 24], low: [24, 26, 48] },
  { at: 5.4, top: [18, 20, 48], low: [66, 44, 84] },
  { at: 5.75, top: [120, 142, 206], low: [255, 178, 128] },
  { at: 8, top: [150, 208, 240], low: [255, 232, 178] },
  { at: 12, top: [104, 190, 240], low: [220, 243, 252] },
  { at: 16.5, top: [128, 190, 230], low: [255, 226, 166] },
  { at: 16.9, top: [128, 180, 224], low: [255, 220, 156] },
  { at: 17.1, top: [70, 52, 122], low: [214, 88, 62] },
  { at: 18.4, top: [48, 36, 98], low: [196, 70, 66] },
  { at: 20, top: [16, 16, 40], low: [62, 36, 76] },
  { at: 24, top: [8, 10, 24], low: [24, 26, 48] },
];
const mix = (a: RGB, b: RGB, t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;

function sky(h: number) {
  let i = 0;
  while (i < SKY.length - 2 && SKY[i + 1].at <= h) i++;
  const a = SKY[i];
  const b = SKY[i + 1];
  const t = (h - a.at) / (b.at - a.at);
  return `linear-gradient(${mix(a.top, b.top, t)}, ${mix(a.low, b.low, t)})`;
}

function advice(h: number): { id: WashId | null; title: string; body: string } {
  if (h >= 4 && h < 11)
    return {
      id: 'vitamin-c',
      title: 'Wash off the night.',
      body: 'While you slept, your skin made oil and your pillow shared its dust. Start clean with Vitamin C, then put on sunscreen.',
    };
  if (h >= 11 && h < 17)
    return {
      id: null,
      title: 'Leave your face alone.',
      body: 'Really. Washing again now only dries your skin. Blot the shine with a tissue and top up your sunscreen.',
    };
  if (h >= 17 && h < 23)
    return {
      id: 'charcoal',
      title: 'Wash off the day.',
      body: 'Traffic, sweat, sunscreen, that samosa. It is all still on your face. Take it off with Charcoal before bed.',
    };
  return {
    id: null,
    title: 'Go to sleep.',
    body: 'If you have washed your face, you are done. If not, sixty seconds with Charcoal, then bed.',
  };
}

function clock(min: number) {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}

export default function DayDial() {
  const [min, setMin] = useState(7 * 60);
  const [touched, setTouched] = useState(false);

  // Open on the visitor's own time.
  useEffect(() => {
    const d = new Date();
    setMin(d.getHours() * 60 + Math.floor(d.getMinutes() / 10) * 10);
  }, []);

  const h = min / 60;
  const dark = h < 5.58 || h > 17;
  const a = advice(h);
  const p = a.id ? washes[a.id] : null;
  // Sun is up 6 to 18.5; the moon takes the rest.
  const sunUp = h >= 5.4 && h <= 19;
  const t = sunUp ? (h - 5.4) / 13.6 : ((h - 19 + 24) % 24) / 10.4;
  const x = 6 + t * 88;
  const y = 92 - Math.sin(t * Math.PI) * 74;

  return (
    <section
      id="when"
      className={styles.day}
      data-dark={dark}
      style={{ background: sky(h) }}
      aria-labelledby="when-title"
    >
      <div className={styles.dayStars} aria-hidden="true" />
      <div className={styles.orbit} aria-hidden="true">
        <div className={sunUp ? styles.sun : styles.moon} style={{ left: `${x}%`, top: `${y}%` }} />
      </div>
      <div className={styles.dayIn}>
        <div className={styles.dayCopy}>
          <h2 id="when-title">What time is it on your face?</h2>
          <p className={styles.clock}>
            {touched ? 'At' : 'It is'} <strong>{clock(min)}</strong>
          </p>
          <div aria-live="polite">
            <h3>{a.title}</h3>
            <p className={styles.lede}>{a.body}</p>
          </div>
          {p ? (
            <BuyButton product={p} placement="facewash_day_dial" />
          ) : (
            <a href="#pair" className={`${styles.textLink} ${styles.dayLink}`}>
              Plan your morning and night
            </a>
          )}
        </div>
        <div className={styles.dayTubes} aria-hidden="true">
          {(['vitamin-c', 'charcoal'] as const).map((id) => (
            <Image
              key={id}
              src={washes[id].image}
              alt=""
              width={washes[id].width}
              height={washes[id].height}
              sizes="(max-width: 900px) 30vw, 240px"
              data-up={a.id === id}
              data-rest={a.id === null ? id : undefined}
              className={styles.dayTube}
            />
          ))}
        </div>
      </div>
      <div className={styles.slider}>
        <label htmlFor="day-time" className="sr-only">
          Time of day
        </label>
        <input
          id="day-time"
          type="range"
          min={0}
          max={1430}
          step={10}
          value={min}
          aria-valuetext={`${clock(min)}. ${a.title}`}
          onChange={(e) => {
            setTouched(true);
            setMin(Number(e.target.value));
          }}
        />
        <div aria-hidden="true">
          <span>12 am</span>
          <span>6 am</span>
          <span>Noon</span>
          <span>6 pm</span>
          <span>12 am</span>
        </div>
      </div>
    </section>
  );
}
