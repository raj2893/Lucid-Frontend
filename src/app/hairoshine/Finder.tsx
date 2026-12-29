'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { hair, type HairId } from './data';
import styles from './hairoshine.module.css';

type Answer = {
  key: string;
  label: string;
  product?: HairId;
  title: string;
  body: string;
};

const answers: Answer[] = [
  {
    key: 'flakes',
    label: 'Flakes or itching',
    product: 'shampoo',
    title: 'Start with the shampoo',
    body: 'Zinc pyrithione and climbazole help control the yeast behind most dandruff. Pause scalp oiling until the flakes settle.',
  },
  {
    key: 'dry',
    label: 'Dry, frizzy lengths',
    product: 'biotin-oil',
    title: 'Start with the biotin oil',
    body: 'D-panthenol and plant oils help rough strands lie flat and feel softer. Use it before a wash, once or twice a week.',
  },
  {
    key: 'dull',
    label: 'Dull hair, tired scalp',
    product: 'onion-oil',
    title: 'Start with the onion oil',
    body: 'The comb applicator puts oil along the parting, so a slow five-minute massage is easy to do well.',
  },
  {
    key: 'diet',
    label: 'Skipped meals, poor diet',
    product: 'tablets',
    title: 'Look at nutrition first',
    body: 'Hair is one of the first things to show a poor diet. Eat better first. The tablets can help fill the gaps.',
  },
  {
    key: 'loss',
    label: 'Sudden hair fall or patches',
    title: 'See a skin doctor first',
    body: 'Clumps, bald patches or a fast-widening parting need a diagnosis, not a product. The cause may be low iron, thyroid, stress or an illness, and early treatment works best.',
  },
];

export default function Finder() {
  const [key, setKey] = useState('flakes');
  return (
    <section id="find" className={styles.finder} aria-labelledby="find-title">
      <div className={styles.finderGrid}>
        <div>
          <h2 id="find-title">What is your hair asking for?</h2>
          <div className={styles.choices} role="group" aria-label="Choose your main concern">
            {answers.map((a) => (
              <button key={a.key} type="button" aria-pressed={key === a.key} onClick={() => setKey(a.key)}>
                {a.label}
              </button>
            ))}
          </div>
        </div>
        {answers.map((a) => {
          const p = a.product ? hair[a.product] : undefined;
          return (
            <div key={a.key} className={styles.answer} data-world={a.product ?? 'doctor'} hidden={key !== a.key}>
              {p && (
                <Image src={p.image} alt={p.alt} width={p.width} height={p.height} sizes="240px" />
              )}
              <div>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
                {p ? (
                  <a href={`#${p.id}`} className={styles.textLink}>Meet {p.shortName}</a>
                ) : (
                  <a href="#safety" className={styles.textLink}>Read when to see a doctor</a>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <p className={styles.finderNote}>
        Oiling for the first time? Read{' '}
        <Link href="/blog/how-to-oil-hair-properly-how-long-overnight-india">how to oil your hair properly</Link>.
      </p>
    </section>
  );
}
