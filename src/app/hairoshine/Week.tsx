'use client';

import { useState } from 'react';
import styles from './hairoshine.module.css';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const plans = {
  usual: {
    label: 'My scalp is calm',
    rows: [
      { name: 'Hair oil', note: '30 to 60 minutes before the wash', world: 'oil', on: [2, 6] },
      { name: 'Shampoo', note: 'Massage 2 to 3 minutes, then rinse', world: 'shampoo', on: [2, 6] },
      { name: 'Tablets', note: 'As the pack directs', world: 'tablets', on: [0, 1, 2, 3, 4, 5, 6] },
    ],
    tip: 'Pick one oil, biotin or onion. On wash days, oil first and shampoo after.',
  },
  flakes: {
    label: 'I have flakes',
    rows: [
      { name: 'Hair oil', note: 'Pause until the flakes settle', world: 'oil', on: [] as number[] },
      { name: 'Shampoo', note: 'Massage 2 to 3 minutes, then rinse', world: 'shampoo', on: [0, 2, 5] },
      { name: 'Tablets', note: 'As the pack directs', world: 'tablets', on: [0, 1, 2, 3, 4, 5, 6] },
    ],
    tip: 'Follow this for up to 4 weeks. If your scalp is no better by then, see a skin doctor.',
  },
};

type Plan = keyof typeof plans;

export default function Week() {
  const [plan, setPlan] = useState<Plan>('usual');
  return (
    <section id="routine" className={styles.week} aria-labelledby="week-title">
      <div className={styles.wrap}>
        <div className={styles.weekTop}>
          <h2 id="week-title">Your hair care routine for the week</h2>
          <div className={styles.switch} role="group" aria-label="Choose a plan">
            {(Object.keys(plans) as Plan[]).map((k) => (
              <button key={k} type="button" aria-pressed={plan === k} onClick={() => setPlan(k)}>
                {plans[k].label}
              </button>
            ))}
          </div>
        </div>
        {(Object.keys(plans) as Plan[]).map((k) => (
          <div key={k} hidden={plan !== k}>
            <table className={styles.weekTable}>
              <caption className="sr-only">Weekly plan: {plans[k].label}</caption>
              <thead>
                <tr>
                  <td />
                  {days.map((d) => (
                    <th key={d} scope="col">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {plans[k].rows.map((r) => (
                  <tr key={r.name} data-world={r.world}>
                    <th scope="row">
                      {r.name}
                      <span>{r.note}</span>
                    </th>
                    {days.map((d, i) => (
                      <td key={d}>
                        <i data-on={r.on.includes(i)} />
                        <span className="sr-only">{r.on.includes(i) ? 'Yes' : 'No'}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.weekTip}>{plans[k].tip}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
