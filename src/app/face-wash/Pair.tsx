'use client';

import Image from 'next/image';
import { useState } from 'react';
import BuyButton from './BuyButton';
import { plans, washes, type WashId } from './data';
import styles from './face-wash.module.css';

export default function Pair() {
  const [id, setId] = useState(plans[0].id);
  const plan = plans.find((p) => p.id === id) ?? plans[0];

  const half = (when: 'Morning' | 'Night', wash: WashId | null, note: string) => {
    const p = wash ? washes[wash] : null;
    return (
      <div className={styles.half} data-when={when}>
        <div className={styles.halfCopy}>
          <h3>{when}</h3>
          <p className={styles.halfName}>{p ? p.shortName : note}</p>
          {p && <p>{note}</p>}
          {p && <BuyButton product={p} placement={`facewash_pair_${when.toLowerCase()}`} details={false} />}
        </div>
        {p && (
          <Image
            key={p.id}
            src={p.image}
            alt=""
            width={p.width}
            height={p.height}
            sizes="(max-width: 900px) 26vw, 200px"
            className={styles.halfTube}
          />
        )}
      </div>
    );
  };

  return (
    <section id="pair" className={styles.pair} aria-labelledby="pair-title">
      <div className={styles.wrap}>
        <h2 id="pair-title">Pick your pair</h2>
        <p className={styles.lede}>
          Morning skin and evening skin are not the same skin. Tell us yours and we will match a wash
          to each.
        </p>
        <fieldset className={styles.skins}>
          <legend>My skin is</legend>
          {plans.map((p) => (
            <label key={p.id}>
              <input
                type="radio"
                name="skin"
                value={p.id}
                checked={p.id === id}
                onChange={() => setId(p.id)}
              />
              <span>{p.label}</span>
            </label>
          ))}
        </fieldset>
        <div aria-live="polite">
          <div className={styles.halves}>
            {half('Morning', plan.am, plan.amNote)}
            {half('Night', plan.pm, plan.pmNote)}
          </div>
          <p className={styles.tip}>{plan.tip}</p>
        </div>
      </div>
    </section>
  );
}
