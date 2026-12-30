import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import localFont from 'next/font/local';
import SchemaOrg from '@/components/SchemaOrg';
import BuyButton from './BuyButton';
import DayDial from './DayDial';
import HeroFoam from './HeroFoam';
import Pair from './Pair';
import Rinse from './Rinse';
import WashTimer from './WashTimer';
import { PAGE_URL, SITE, faqs, ingredients, order, timer, washes, type Wash } from './data';
import styles from './face-wash.module.css';

const display = localFont({
  src: './fonts/shrikhand-latin.woff2',
  weight: '400',
  variable: '--font-facewash',
  display: 'swap',
});

const TITLE = 'Face Wash: Vitamin C, Charcoal & Kojic Acid | Lucid';
const DESCRIPTION =
  'Vitamin C face wash for mornings, charcoal face wash for oily skin at night, and Kojicid for marks. Find the right face wash and how to use it.';
const OG_IMAGE = '/images/face-wash/face-wash-og.jpg';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'face wash',
    'charcoal face wash',
    'vitamin C face wash',
    'kojic acid face wash',
    'Fresh O Lite face wash',
    'Kojicid facewash',
    'face wash for oily skin',
    'face wash for blackheads',
    'salicylic acid face wash',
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
        alt: 'Fresh O Lite Vitamin C, Fresh O Lite Charcoal and Kojicid face washes',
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
      isPartOf: { '@type': 'WebSite', name: 'Lucid Pharmatech LLP', url: SITE },
      primaryImageOfPage: `${SITE}${OG_IMAGE}`,
      mainEntity: { '@id': `${PAGE_URL}#range` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Face wash', item: PAGE_URL },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${PAGE_URL}#range`,
      name: 'Face wash range',
      numberOfItems: order.length,
      itemListElement: order.map((id, i) => {
        const p = washes[id];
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
            category: 'Face wash',
            size: p.size,
            brand: { '@type': 'Brand', name: p.brand },
            ...(p.price !== undefined && p.amazonUrl
              ? { offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR', url: p.amazonUrl } }
              : {}),
          },
        };
      }),
    },
    {
      '@type': 'HowTo',
      name: 'How to wash your face in 60 seconds',
      totalTime: 'PT1M',
      step: timer.map((s) => ({ '@type': 'HowToStep', name: s.title, text: s.how })),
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
    href: '/blog/vitamin-c-face-wash-benefits-uses-how-to-use',
    title: 'Vitamin C face wash: benefits and how to use it',
    body: 'What it can do in a minute, and what needs a serum.',
  },
  {
    href: '/blog/best-face-wash-whiteheads-blackheads-india',
    title: 'Face wash for whiteheads and blackheads',
    body: 'Why pores clog, and how to clear them without scrubbing.',
  },
  {
    href: '/blog/face-wash-acne-vs-oily-skin-india',
    title: 'Oily skin and acne are not the same thing',
    body: 'How to tell which one you have before you buy anything.',
  },
];

export default function FaceWashPage() {
  const vitc = washes['vitamin-c'];
  const { charcoal, kojicid } = washes;

  return (
    <div className={`${styles.page} ${display.variable}`}>
      <SchemaOrg schema={schema} />

      {/* ── Hero: lather, wiped off by hand ── */}
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Face wash</span>
          </nav>
          <h1>Face wash for morning, night and marks</h1>
        </div>
        <div className={styles.stage} data-stage>
          {order.map((id) => {
            const p = washes[id];
            return (
              <a key={id} href={`#${id}`} className={styles.panel} data-world={id}>
                <Image {...img(p)} priority sizes="(max-width: 700px) 30vw, 260px" className={styles.panelTube} />
                <span className={styles.panelName}>
                  <b>{p.job}</b>
                  <span>{p.shortName}</span>
                </span>
              </a>
            );
          })}
        </div>
        <HeroFoam />
      </header>

      <DayDial />

      {/* ── Vitamin C ── */}
      <section id="vitamin-c" className={styles.vitc} aria-labelledby="vitc-title">
        <div className={styles.vitcMedia}>
          <Image
            src="/images/face-wash/orange-slice.webp"
            alt=""
            width={1200}
            height={1200}
            sizes="(max-width: 900px) 120vw, 60vw"
            className={styles.slice}
          />
          <Image {...img(vitc)} sizes="(max-width: 900px) 56vw, 28vw" className={styles.vitcTube} />
        </div>
        <div className={styles.vitcCopy}>
          <h2 id="vitc-title">Vitamin C face wash, squeezed for mornings</h2>
          <p className={styles.lede}>
            Orange extracts and vitamin C in one bright lather. It lifts off the oil your skin made
            overnight and leaves your face feeling awake before your tea is ready.
          </p>
          <dl className={styles.facts}>
            <div><dt>Good for</dt><dd>Dull, oily, combination and normal skin</dd></div>
            <div><dt>Use it</dt><dd>Every morning, before sunscreen</dd></div>
            <div><dt>Be fair to it</dt><dd>It is a cleanser, not a serum. It freshens. It does not treat dark spots.</dd></div>
          </dl>
          <BuyButton product={vitc} placement="facewash_vitamin_c" />
        </div>
      </section>

      {/* ── Charcoal ── */}
      <section id="charcoal" className={styles.charcoal} aria-labelledby="charcoal-title">
        <Rinse />
        <div className={styles.charGrid}>
          <div>
            <h3 className={styles.big}>Charcoal gets the looks. Salicylic acid does the work.</h3>
            <p className={styles.lede}>
              Plenty of charcoal face washes are just black soap. {charcoal.name} puts two acids that
              skin doctors know well behind the charcoal, for oily skin that has been out all day.
            </p>
            <BuyButton product={charcoal} placement="facewash_charcoal" />
          </div>
          <ul className={styles.workers}>
            <li><strong>Salicylic acid</strong> gets into oily pores and helps loosen blackheads</li>
            <li><strong>Glycolic acid</strong> helps lift dead cells, so skin looks less dull</li>
            <li><strong>Tea tree oil</strong> is a favourite for oily skin</li>
            <li><strong>Aloe vera and glycerine</strong> keep it from feeling harsh</li>
            <li><strong>Activated charcoal</strong> turns the lather black, so you can see it rinse away</li>
          </ul>
        </div>
      </section>

      {/* ── Kojicid ── */}
      <section id="kojicid" className={styles.koji} aria-labelledby="koji-title">
        <div className={styles.kojiCopy}>
          <h2 id="koji-title">Kojic acid face wash, for skin that remembers</h2>
          <p className={styles.lede}>
            A pimple leaves in a week. Its mark can stay for months. {kojicid.shortName} pairs kojic
            acid dipalmitate and L-glutathione with two exfoliating acids, for tone that looks more
            even over time.
          </p>
          <p>
            Use it at night, once a day, and wear sunscreen every morning. Marks need weeks, not days.
          </p>
          <BuyButton product={kojicid} placement="facewash_kojicid" />
        </div>
        <div className={styles.kojiMedia}>
          <span className={styles.kojiMoon} aria-hidden="true" />
          <Image {...img(kojicid)} sizes="(max-width: 900px) 56vw, 28vw" className={styles.kojiTube} />
        </div>
      </section>

      <Pair />
      <WashTimer />

      {/* ── Ingredients ── */}
      <section id="ingredients" className={styles.inside} aria-labelledby="inside-title">
        <div className={styles.insideGrid}>
          <div className={styles.insideHead}>
            <h2 id="inside-title">What is in the lather</h2>
            <p>
              A face wash is on your skin for a minute. Here is what each ingredient can honestly do
              in that time.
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

      {/* ── Compare ── */}
      <section id="compare" className={styles.compare} aria-labelledby="compare-title">
        <div className={styles.wrap}>
          <h2 id="compare-title">Vitamin C vs charcoal vs kojic acid</h2>
          <table className={styles.table}>
            <caption className="sr-only">
              Vitamin C, Charcoal and Kojicid face washes by skin type, ingredients and time of day
            </caption>
            <thead>
              <tr>
                <th scope="col">Face wash</th>
                <th scope="col">Best for</th>
                <th scope="col">Key ingredients</th>
                <th scope="col">When to use</th>
                <th scope="col">Get it</th>
              </tr>
            </thead>
            <tbody>
              {order.map((id) => {
                const p = washes[id];
                return (
                  <tr key={id}>
                    <th scope="row">
                      <a href={`#${id}`}>{p.shortName}</a>
                      <span>{p.brand}, {p.size}</span>
                    </th>
                    <td data-label="Best for">{p.bestFor}</td>
                    <td data-label="Key ingredients">{p.keyIngredients}</td>
                    <td data-label="When to use">{p.whenToUse}</td>
                    <td data-label="Get it">
                      <BuyButton product={p} placement={`facewash_compare_${id}`} details={false} />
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
          <h2 id="safety-title">Go gently</h2>
          <div>
            <h3>Before the first wash</h3>
            <p>
              Try a little on your inner arm and wait 24 to 48 hours. Keep the lather out of your
              eyes, and off cuts, sunburn and freshly waxed or shaved skin. For external use only.
            </p>
            <h3>Skip the charcoal wash if</h3>
            <p>
              you are allergic to aspirin or other salicylates, or to formaldehyde. It contains
              salicylic acid, and a preservative (DMDM hydantoin) that can release tiny amounts of
              formaldehyde. Kojicid Facewash also contains salicylic acid.
            </p>
            <h3>See a skin doctor if</h3>
            <ul>
              <li>pimples are painful, deep or leaving scars</li>
              <li>nothing has changed after 6 to 8 weeks</li>
              <li>a dark patch grows, bleeds or changes shape</li>
              <li>a wash leaves you red, burning or swollen after you have stopped using it</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className={styles.faq} aria-labelledby="faq-title">
        <div className={styles.faqGrid}>
          <h2 id="faq-title">Face wash questions, answered</h2>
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
              <Link href="/products/freshotil-sunguard-50">Sunguard-50 sunscreen lotion</Link>
              <p>The step after every morning wash.</p>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function img(p: Wash) {
  return { src: p.image, alt: p.alt, width: p.width, height: p.height };
}
