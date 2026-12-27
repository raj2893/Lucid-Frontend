'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './kojicid.module.css';

type Time = 'morning' | 'night';

const steps: Record<Time, { title: string; body: React.ReactNode }[]> = {
  morning: [
    {
      title: 'Wash with Kojicid Facewash',
      body: 'Massage a small amount on a damp face for 20 to 30 seconds, then rinse.',
    },
    {
      title: 'Press in Kojicid HC Serum',
      body: 'Smooth it over a clean, dry face and give it a minute to settle.',
    },
    {
      title: 'Finish with SPF 50 sunscreen',
      body: (
        <>
          This step protects all your progress. Try{' '}
          <Link href="/products/freshotil-sunguard-50">Freshotil Sunguard-50</Link>.
        </>
      ),
    },
  ],
  night: [
    {
      title: 'Wash the day off',
      body: 'Kojicid Facewash for your face, and Kojicid Soap for your body.',
    },
    {
      title: 'Put Kojicid Gel on the marks',
      body: 'Spread a thin layer over each spot on dry skin until it sinks in.',
    },
    {
      title: 'Moisturise',
      body: (
        <>
          Comfortable skin is easier to keep even. Try{' '}
          <Link href="/products/moist-sure-lotion">Moist Sure Lotion</Link>.
        </>
      ),
    },
  ],
};

export default function Routine() {
  const [time, setTime] = useState<Time>('morning');

  return (
    <section className={styles.routine} data-time={time} aria-labelledby="routine">
      <div className={styles.sky} aria-hidden="true">
        <span className={styles.sun} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/kojicid/kojicid-moon.svg" alt="" className={styles.moon} loading="lazy" />
      </div>
      <div className={styles.wrap}>
        <h2 id="routine">Your kojic acid routine, day and night</h2>
        <div className={styles.switch} role="group" aria-label="Choose a time of day">
          {(['morning', 'night'] as Time[]).map((t) => (
            <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)}>
              {t === 'morning' ? 'Morning' : 'Night'}
            </button>
          ))}
        </div>
        {(['morning', 'night'] as Time[]).map((t) => (
          <ol key={t} className={styles.steps} hidden={time !== t} aria-label={`${t} routine`}>
            {steps[t].map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        ))}
        <p className={styles.routineNote}>
          New to active ingredients? Use only the facewash for two weeks, then add one
          leave-on product. Always follow the directions on your pack.
        </p>
      </div>
    </section>
  );
}
