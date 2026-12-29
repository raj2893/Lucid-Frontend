import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import localFont from 'next/font/local';
import SchemaOrg from '@/components/SchemaOrg';
import BuyButton from './BuyButton';
import Finder from './Finder';
import HairCurtain from './HairCurtain';
import ThroughTheO from './ThroughTheO';
import Week from './Week';
import { PAGE_URL, SITE, faqs, hair, howToUse, ingredients, order } from './data';
import styles from './hairoshine.module.css';

const display = localFont({
  src: './fonts/eb-garamond-latin.woff2',
  weight: '400 800',
  variable: '--font-hairoshine',
  display: 'swap',
});

const TITLE = 'HairOShine: Anti-Dandruff Shampoo, Hair Oils & Tablets | Lucid';
const DESCRIPTION =
  'HairOShine hair care from Lucid Pharmatech: anti-dandruff shampoo, biotin oil, onion oil and hair supplement tablets. Find yours and how to use it.';
const OG_IMAGE = '/images/hairoshine/hairoshine-og.jpg';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'HairOShine',
    'HairOShine shampoo',
    'HairOShine oil',
    'HairOShine tablets',
    'anti dandruff shampoo',
    'zinc pyrithione climbazole shampoo',
    'biotin hair oil',
    'onion hair oil',
    'biotin collagen tablets for hair',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Lucid Pharmatech LLP',
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'The HairOShine range: shampoo, biotin oil, onion oil and tablets',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-IN',
      about: { '@type': 'Brand', '@id': `${PAGE_URL}#brand`, name: 'HairOShine' },
      isPartOf: { '@type': 'WebSite', name: 'Lucid Pharmatech LLP', url: SITE },
      primaryImageOfPage: `${SITE}${OG_IMAGE}`,
      mainEntity: { '@id': `${PAGE_URL}#range` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'HairOShine', item: PAGE_URL },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${PAGE_URL}#range`,
      name: 'HairOShine hair care range',
      numberOfItems: order.length,
      itemListElement: order.map((id, i) => {
        const p = hair[id];
        return {
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            '@id': `${PAGE_URL}#${id}`,
            name: p.name,
            description: p.description,
            image: `${SITE}${p.image}`,
            url: `${PAGE_URL}#${id}`,
            category: p.format,
            size: p.size,
            brand: { '@type': 'Brand', name: 'HairOShine' },
            ...(p.price !== undefined && p.amazonUrl
              ? {
                  offers: {
                    '@type': 'Offer',
                    price: p.price,
                    priceCurrency: 'INR',
                    url: p.amazonUrl,
                  },
                }
              : {}),
          },
        };
      }),
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

const guides = [
  {
    href: '/blog/how-to-oil-hair-properly-how-long-overnight-india',
    title: 'How to oil your hair properly',
    body: 'How much, how long, how often, and how to wash it all out.',
  },
  {
    href: '/blog/best-hair-oil-dry-frizzy-hair-india',
    title: 'Hair oil for dry and frizzy hair',
    body: 'Why frizz happens and which ingredients calm it.',
  },
  {
    href: '/blog/how-to-choose-hair-oil-for-your-hair-type-india',
    title: 'Choosing a hair oil for your hair type',
    body: 'Fine, thick, curly or oily: what suits each one.',
  },
];

export default function HairOShinePage() {
  const { shampoo, tablets } = hair;
  const biotin = hair['biotin-oil'];
  const onion = hair['onion-oil'];

  return (
    <div className={`${styles.page} ${display.variable}`}>
      <SchemaOrg schema={schema} />

      {/* ── Hero: hair parts like a curtain ── */}
      <header className={styles.hero}>
        <span className={styles.heroO} aria-hidden="true">O</span>
        <HairCurtain />
        <div className={styles.heroCopy}>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">HairOShine</span>
          </nav>
          <h1>
            <span className={styles.wordmark}>
              Hair<b>O</b>Shine
            </span>
            <span className={styles.heroLine}>Shampoo, hair oils and tablets for hair that catches the light</span>
          </h1>
          <div className={styles.heroActions}>
            <a href="#find" className={styles.primary}>Find what my hair needs</a>
          </div>
        </div>
        <div className={styles.lineup}>
          <Image {...img(biotin)} priority sizes="(max-width: 800px) 22vw, 170px" className={styles.lineBiotin} />
          <Image {...img(shampoo)} priority sizes="(max-width: 800px) 30vw, 230px" className={styles.lineShampoo} />
          <Image {...img(onion)} priority sizes="(max-width: 800px) 24vw, 190px" className={styles.lineOnion} />
          <Image {...img(tablets)} priority sizes="(max-width: 800px) 28vw, 200px" className={styles.lineTablets} />
        </div>
      </header>

      <ThroughTheO />

      {/* ── Shampoo ── */}
      <section id="shampoo" className={styles.shampoo} aria-labelledby="shampoo-title">
        <Image
          src="/images/hairoshine/hairoshine-bubbles.webp"
          alt=""
          width={1240}
          height={1280}
          sizes="60vw"
          className={styles.bubbles}
        />
        <div className={styles.shampooCopy}>
          <h2 id="shampoo-title">An anti-dandruff shampoo that gets to the scalp</h2>
          <p className={styles.lede}>
            Dandruff is a scalp problem, not a dirty-hair problem. {shampoo.shortName} brings two
            flake-control ingredients to the place where flakes begin.
          </p>
          <ul className={styles.actives}>
            <li><strong>Zinc pyrithione</strong> helps control the yeast linked to dandruff</li>
            <li><strong>Climbazole</strong> backs it up, to help keep flakes and itching down</li>
            <li><strong>Biotin</strong> for hair that feels cared for after the wash</li>
          </ul>
          <p className={styles.small}>{shampoo.size} bottle. Use it 2 to 3 times a week.</p>
          <BuyButton product={shampoo} placement="hairoshine_shampoo" />
        </div>
        <Image {...img(shampoo)} sizes="(max-width: 900px) 74vw, 40vw" className={styles.shampooImage} />
      </section>

      {/* ── Biotin oil ── */}
      <section id="biotin-oil" className={styles.biotin} aria-labelledby="biotin-title">
        <div className={styles.biotinMedia}>
          <Ripples />
          <Image
            src="/images/hairoshine/hairoshine-oil-drops.webp"
            alt=""
            width={1300}
            height={900}
            sizes="50vw"
            className={styles.drops}
          />
          <Image {...img(biotin)} sizes="(max-width: 900px) 60vw, 30vw" className={styles.biotinImage} />
          <Image
            src="/images/hairoshine/hairoshine-comb-cap.webp"
            alt="Comb applicator that fits the HairOShine biotin oil bottle"
            width={445}
            height={889}
            sizes="140px"
            className={styles.combCap}
          />
        </div>
        <div className={styles.biotinCopy}>
          <h2 id="biotin-title">Biotin hair oil for lengths that feel like straw</h2>
          <p className={styles.lede}>
            {biotin.shortName} mixes biotin and D-panthenol with four plants Indian families have
            put in hair oil for generations.
          </p>
          <dl className={styles.facts}>
            <div><dt>For softness</dt><dd>D-panthenol, which helps the strand hold moisture</dd></div>
            <div><dt>From tradition</dt><dd>Bhringraj, brahmi, hibiscus and basil</dd></div>
            <div><dt>In the box</dt><dd>{biotin.size} bottle with a comb applicator</dd></div>
          </dl>
          <BuyButton product={biotin} placement="hairoshine_biotin_oil" />
        </div>
      </section>

      {/* ── Onion oil ── */}
      <section id="onion-oil" className={styles.onion} aria-labelledby="onion-title">
        <h2 id="onion-title">Onion hair oil, with five teeth</h2>
        <div className={styles.onionCopy}>
          <p className={styles.lede}>
            Most oil ends up on your palms and pillow. The comb on {onion.shortName} parts your hair
            and lays the oil on the scalp, right where you want to massage it.
          </p>
          <BuyButton product={onion} placement="hairoshine_onion_oil" />
        </div>
        <Image {...img(onion)} sizes="(max-width: 900px) 90vw, 46vw" className={styles.onionImage} />
        <ol className={styles.onionSteps}>
          <li><strong>Part.</strong> Run the comb along the scalp.</li>
          <li><strong>Press.</strong> Squeeze gently as you go.</li>
          <li><strong>Massage.</strong> Five slow minutes, fingertips only.</li>
        </ol>
      </section>

      {/* ── Tablets ── */}
      <section id="tablets" className={styles.tablets} aria-labelledby="tablets-title">
        <div className={styles.tabletsCopy}>
          <h2 id="tablets-title">Hair tablets, for the part no oil can reach</h2>
          <p className={styles.lede}>
            Hair is built below the skin, from what you eat. {tablets.shortName} help top up the
            nutrients that job needs.
          </p>
          <ul className={styles.nutrients}>
            <li>Biotin</li>
            <li>Collagen peptides</li>
            <li>Amino acids</li>
            <li>Multivitamin</li>
            <li>Multimineral</li>
            <li>Grape seed extract</li>
            <li>Green tea extract</li>
          </ul>
          <BuyButton product={tablets} placement="hairoshine_tablets" />
          <p className={styles.legal}>
            Nutraceutical. Not for medicinal use. Contains ingredients from animal sources
            (non-vegetarian). Do not exceed the serving on the pack. {tablets.size} per box.
          </p>
        </div>
        <Image
          src="/images/hairoshine/hairoshine-tablets-stack.webp"
          alt="Three boxes of HairOShine Tablets, 10 tablets each"
          width={1728}
          height={2305}
          sizes="(max-width: 900px) 90vw, 44vw"
          className={styles.tabletsImage}
        />
      </section>

      <Finder />
      <Week />

      {/* ── How to use ── */}
      <section id="how-to-use" className={styles.use} aria-labelledby="use-title">
        <div className={styles.wrap}>
          <h2 id="use-title">How to use each HairOShine product</h2>
          <div className={styles.useGrid}>
            {howToUse.map((h) => {
              const p = hair[h.id];
              return (
                <article key={h.id} className={styles.useItem}>
                  <div className={styles.useMedia} data-world={h.id}>
                    <Image src={p.image} alt="" width={p.width} height={p.height} sizes="160px" />
                  </div>
                  <div>
                    <h3>{h.title}</h3>
                    <ol>
                      {h.steps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                    <p>{h.note}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Ingredients ── */}
      <section id="ingredients" className={styles.inside} aria-labelledby="inside-title">
        <div className={styles.insideGrid}>
          <div className={styles.insideHead}>
            <h2 id="inside-title">What is inside, and what it can honestly do</h2>
            <p>
              Hair care is full of big promises. Here is what each ingredient is there for, including
              where the science is still early.
            </p>
          </div>
          <dl className={styles.insideList}>
            {ingredients.map((i) => (
              <div key={i.name}>
                <dt>
                  {i.name}
                  <span>{i.where}</span>
                </dt>
                <dd>{i.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className={styles.time} aria-labelledby="time-title">
        <div className={styles.wrap}>
          <h2 id="time-title">Hair takes its own time</h2>
          <ol className={styles.timeline}>
            <li>
              <h3>First wash</h3>
              <p>Oiled lengths feel softer and are easier to comb.</p>
            </li>
            <li>
              <h3>2 to 4 weeks</h3>
              <p>Flakes and itching settle for many people who shampoo regularly.</p>
            </li>
            <li>
              <h3>About 3 months</h3>
              <p>Roughly 3 cm of new hair has grown. This is the time to judge a supplement.</p>
            </li>
          </ol>
          <p className={styles.small}>A general guide, not a promise. Results differ from person to person.</p>
        </div>
      </section>

      {/* ── Compare ── */}
      <section id="compare" className={styles.compare} aria-labelledby="compare-title">
        <div className={styles.wrap}>
          <h2 id="compare-title">Compare the HairOShine range</h2>
          <table className={styles.table}>
            <caption className="sr-only">
              HairOShine Shampoo, Biotin Oil, Onion Oil and Tablets by use, ingredients and size
            </caption>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Best for</th>
                <th scope="col">Key ingredients</th>
                <th scope="col">When to use</th>
                <th scope="col">Get it</th>
              </tr>
            </thead>
            <tbody>
              {order.map((id) => {
                const p = hair[id];
                return (
                  <tr key={id}>
                    <th scope="row">
                      <a href={`#${id}`}>{p.shortName}</a>
                      <span>{p.format}, {p.size}</span>
                    </th>
                    <td data-label="Best for">{p.bestFor}</td>
                    <td data-label="Key ingredients">{p.keyIngredients}</td>
                    <td data-label="When to use">{p.whenToUse}</td>
                    <td data-label="Get it">
                      <BuyButton product={p} placement={`hairoshine_compare_${id}`} details={false} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Safety ── */}
      <section id="safety" className={styles.safety} aria-labelledby="safety-title">
        <div className={styles.safetyGrid}>
          <h2 id="safety-title">When to be careful, and when to see a doctor</h2>
          <div>
            <h3>Shampoo and oils</h3>
            <p>
              For external use only. Do a patch test behind your ear and wait 24 to 48 hours. Keep
              them out of your eyes and off broken or infected skin. Stop if you get burning,
              swelling or a rash.
            </p>
            <h3>Tablets</h3>
            <p>
              Tell your doctor and the lab about biotin before any blood test, because it can change
              thyroid and heart test results. Ask a doctor first if you are pregnant, breastfeeding,
              under 18, on regular medicines or have a food allergy.
            </p>
            <h3>See a skin doctor soon if</h3>
            <ul>
              <li>hair comes out suddenly, in clumps or in patches</li>
              <li>your parting or hairline is getting wider</li>
              <li>the scalp is painful, red, oozing or thickly crusted</li>
              <li>flakes are no better after 4 weeks of regular shampooing</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className={styles.faq} aria-labelledby="faq-title">
        <div className={styles.faqGrid}>
          <h2 id="faq-title">HairOShine questions, answered</h2>
          <div>
            {faqs.map((f) => (
              <details key={f.q} className={styles.qa}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Guides ── */}
      <section className={styles.guides} aria-labelledby="guides-title">
        <div className={styles.wrap}>
          <h2 id="guides-title">Keep reading</h2>
          <ul>
            {guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href}>{g.title}</Link>
                <p>{g.body}</p>
              </li>
            ))}
            <li>
              <Link href="/kojicid">Kojicid, our kojic acid skincare</Link>
              <p>Soap, face wash, serum and gel for dark spots and uneven tone.</p>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function img(p: { image: string; alt: string; width: number; height: number }) {
  return { src: p.image, alt: p.alt, width: p.width, height: p.height };
}

/** The golden ripples from the biotin oil pack. */
function Ripples() {
  return (
    <svg viewBox="0 0 800 300" className={styles.ripples} aria-hidden="true">
      {[380, 310, 245, 185, 130].map((r, i) => (
        <ellipse
          key={r}
          cx="400"
          cy="150"
          rx={r}
          ry={r * 0.34}
          fill="none"
          stroke="#ffb52e"
          strokeWidth={1.5 + i * 1.3}
          opacity={0.18 + i * 0.16}
        />
      ))}
    </svg>
  );
}
