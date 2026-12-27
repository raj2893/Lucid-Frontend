import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import localFont from 'next/font/local';
import SchemaOrg from '@/components/SchemaOrg';
import BuyButton from './BuyButton';
import Routine from './Routine';
import SoapZoom from './SoapZoom';
import {
  PAGE_URL,
  SITE,
  faqs,
  howToUse,
  kojicid,
  pairings,
  productOrder,
} from './data';
import styles from './kojicid.module.css';

const display = localFont({
  src: './fonts/unbounded-latin.woff2',
  weight: '200 900',
  variable: '--font-kojicid',
  display: 'swap',
});

const TITLE = 'Kojicid: Kojic Acid Soap, Face Wash, Serum & Gel | Lucid';
const DESCRIPTION =
  'Meet Kojicid, the kojic acid range from Lucid Pharmatech. Soap, face wash, serum and gel for the look of dark spots, acne marks, tan and uneven skin tone.';
const OG_IMAGE = '/images/kojicid/kojicid-og.jpg';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'Kojicid',
    'kojic acid',
    'kojic acid soap',
    'kojic acid face wash',
    'kojic acid serum',
    'kojic acid gel',
    'kojic acid for dark spots',
    'Lucid Kojicid',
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
        alt: 'The Kojicid range: soap, facewash, HC serum and gel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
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
      about: { '@type': 'Brand', '@id': `${PAGE_URL}#brand`, name: 'Kojicid' },
      isPartOf: { '@type': 'WebSite', name: 'Lucid Pharmatech LLP', url: SITE },
      primaryImageOfPage: `${SITE}${OG_IMAGE}`,
      mainEntity: { '@id': `${PAGE_URL}#range` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Skincare', item: `${SITE}/products` },
        { '@type': 'ListItem', position: 3, name: 'Kojicid', item: PAGE_URL },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${PAGE_URL}#range`,
      name: 'Kojicid kojic acid range',
      numberOfItems: productOrder.length,
      itemListElement: productOrder.map((id, i) => {
        const p = kojicid[id];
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
            brand: { '@type': 'Brand', name: 'Kojicid' },
            ...(p.size ? { size: p.size } : {}),
            // Offer data appears only once a real price is filled in.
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

const timeline = [
  {
    when: 'Weeks 1 to 2',
    what: 'Skin can look fresher from regular cleansing. Marks look the same for now.',
  },
  {
    when: 'Weeks 4 to 6',
    what: 'Newer marks and recent tan may start to look softer.',
  },
  {
    when: 'Weeks 8 to 12',
    what: 'Tone looks more even for many people who use it daily with sunscreen.',
  },
  {
    when: 'After 12 weeks',
    what: 'Older marks keep changing slowly. Sunscreen helps hold on to your results.',
  },
];

const guides = [
  {
    href: '/blog/kojic-acid-dark-spots-acne-marks-india-guide',
    title: 'Kojic acid for dark spots and acne marks',
    body: 'How it compares with niacinamide and vitamin C, and who should avoid it.',
  },
  {
    href: '/blog/how-to-remove-sun-tan-face-body-india',
    title: 'How to remove sun tan from face and body',
    body: 'What helps tan fade, how long it takes, and which home remedies to skip.',
  },
  {
    href: '/blog/best-face-wash-whiteheads-blackheads-india',
    title: 'Face wash for whiteheads and blackheads',
    body: 'Why salicylic and glycolic acid work well as a pair.',
  },
];

export default function KojicidPage() {
  const { soap, facewash, serum, gel } = kojicid;

  return (
    <div className={`${styles.page} ${display.variable}`}>
      <SchemaOrg schema={schema} />

      {/* ── Hero: the moon-and-face emblem from the pack, at full size ── */}
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/products">Skincare</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Kojicid</span>
          </nav>
          <h1>
            <span className={styles.wordmark}>Kojicid</span>
            <span className={styles.heroLine}>
              Kojic acid care for dark spots, tan and uneven tone
            </span>
          </h1>
          <p>
            A soap, a face wash, a serum and a gel, made by people who know
            medicines.
          </p>
          <div className={styles.heroActions}>
            <a href="#choose" className={styles.primary}>Find my Kojicid</a>
            <a href="#routine" className={styles.quiet}>See the routine</a>
          </div>
        </div>

        <div className={styles.stage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/kojicid/kojicid-moon.svg" alt="" className={styles.emblem} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/kojicid/kojicid-shards.svg" alt="" className={styles.heroShards} />
          <div className={styles.lineup}>
            <Image {...img(serum)} priority sizes="(max-width: 900px) 24vw, 14vw" className={styles.lineSerum} />
            <Image {...img(facewash)} priority sizes="(max-width: 900px) 30vw, 18vw" className={styles.lineWash} />
            <Image
              src="/images/kojicid/kojicid-gel-tube.webp"
              alt={gel.alt}
              width={558}
              height={2000}
              priority
              sizes="(max-width: 900px) 24vw, 14vw"
              className={styles.lineGel}
            />
            <Image
              src="/images/kojicid/kojicid-soap-bar.webp"
              alt="Kojicid kojic acid soap bar"
              width={2162}
              height={1324}
              priority
              sizes="(max-width: 900px) 40vw, 20vw"
              className={styles.lineSoap}
            />
          </div>
        </div>
      </header>

      <SoapZoom />

      {/* ── Soap ── */}
      <section id="soap" className={styles.soap} aria-labelledby="soap-name">
        <div className={styles.soapCopy}>
          <h2 id="soap-name">Kojic acid soap for all of you</h2>
          <p className={styles.lede}>
            Tan does not stop at your chin. {soap.shortName} brings kojic acid to your arms,
            neck and back, with glycerine to help skin hold on to moisture.
          </p>
          <dl className={styles.facts}>
            <div><dt>Inside</dt><dd>{soap.keyIngredients}</dd></div>
            <div><dt>How to use</dt><dd>Lather in wet hands, massage over skin and rinse well</dd></div>
            <div><dt>Pack</dt><dd>{soap.size} bar</dd></div>
          </dl>
          <BuyButton product={soap} placement="kojicid_soap" />
        </div>
        <Image {...img(soap)} sizes="(max-width: 900px) 96vw, 56vw" className={styles.soapImage} />
      </section>

      {/* ── Facewash ── */}
      <section id="facewash" className={styles.wash} aria-labelledby="wash-name">
        <Image
          src="/images/kojicid/kojicid-bubbles.webp"
          alt=""
          width={1240}
          height={1280}
          sizes="50vw"
          className={styles.bubbles}
        />
        <div className={styles.washMedia}>
          <Image {...img(facewash)} sizes="(max-width: 900px) 60vw, 34vw" className={styles.washImage} />
        </div>
        <div className={styles.washCopy}>
          <h2 id="wash-name">A kojic acid face wash with three helpers</h2>
          <p className={styles.lede}>
            Most face washes only clean. {facewash.name} cleans, lifts dull surface cells
            and helps clear pores in the same half minute.
          </p>
          <ul className={styles.actives}>
            <li><strong>Kojic acid dipalmitate</strong> for the look of dark spots</li>
            <li><strong>L-glutathione</strong> for a brighter-looking face</li>
            <li><strong>Glycolic acid</strong> to loosen dead surface cells</li>
            <li><strong>Salicylic acid</strong> to clear oil from pores</li>
          </ul>
          <p className={styles.small}>{facewash.size} tube. Use it on damp skin, then rinse.</p>
          <BuyButton product={facewash} placement="kojicid_facewash" />
        </div>
      </section>

      {/* ── Serum ── */}
      <section id="serum" className={styles.serum} aria-labelledby="serum-name">
        <Image
          src="/images/kojicid/kojicid-serum-drops.webp"
          alt=""
          width={1300}
          height={900}
          sizes="70vw"
          className={styles.drops}
        />
        <div className={styles.serumCopy}>
          <h2 id="serum-name">A brightening serum that keeps skin hydrated</h2>
          <p className={styles.lede}>
            {serum.name} pairs kojic acid with two favourites, so skin looks brighter and
            feels less dry under your sunscreen.
          </p>
          <BuyButton product={serum} placement="kojicid_serum" />
        </div>
        <Image {...img(serum)} sizes="(max-width: 900px) 50vw, 24vw" className={styles.serumImage} />
        <dl className={styles.serumFacts}>
          <div><dt>Kojic acid dipalmitate</dt><dd>A more stable form of kojic acid, for uneven tone</dd></div>
          <div><dt>Hyaluronic acid</dt><dd>Holds water on the skin so it feels plump and soft</dd></div>
          <div><dt>Vitamin C</dt><dd>An antioxidant that helps dull skin look fresh</dd></div>
        </dl>
      </section>

      {/* ── Gel ── */}
      <section id="gel" className={styles.gel} aria-labelledby="gel-name">
        <h2 id="gel-name">The kojic acid gel you aim at the mark</h2>
        <Image {...img(gel)} sizes="100vw" className={styles.gelImage} />
        <div className={styles.gelGrid}>
          <div>
            <p className={styles.lede}>
              Some spots need their own attention. {gel.name} is light, sinks in quickly and
              goes exactly where you put it.
            </p>
            <BuyButton product={gel} placement="kojicid_gel" />
          </div>
          <dl className={styles.facts}>
            <div><dt>For the mark</dt><dd>Kojic acid dipalmitate, arbutin and niacinamide</dd></div>
            <div><dt>For comfort</dt><dd>Vitamin E, allantoin and pine bark extract</dd></div>
            <div><dt>Good to know</dt><dd>It has a UV filter, octinoxate, but you still need sunscreen</dd></div>
            <div><dt>Pack</dt><dd>{gel.size} tube</dd></div>
          </dl>
        </div>
      </section>

      <Routine />

      {/* ── How it works + timeline ── */}
      <section className={styles.science} aria-labelledby="how">
        <div className={styles.wrap}>
          <div className={styles.scienceTop}>
            <h2 id="how">How kojic acid helps dark spots look lighter</h2>
            <div>
              <p>
                A pimple, a rash or a day in the sun can make skin produce extra melanin, its
                brown pigment. To make it, skin needs an enzyme called tyrosinase. Kojic acid
                slows that enzyme down.
              </p>
              <p>
                As skin renews itself, the older, darker cells shed and fewer dark ones replace
                them. Your natural colour stays yours. Only the extra pigment is the target.
              </p>
            </div>
          </div>
          <h3 className={styles.timelineTitle}>Give it twelve weeks</h3>
          <ol className={styles.timeline}>
            {timeline.map((t, i) => (
              <li key={t.when}>
                <Phase step={i} />
                <h4>{t.when}</h4>
                <p>{t.what}</p>
              </li>
            ))}
          </ol>
          <p className={styles.small}>
            A general guide, not a promise. Results differ from person to person.
          </p>
        </div>
      </section>

      {/* ── Compare ── */}
      <section id="choose" className={styles.choose} aria-labelledby="choose-title">
        <div className={styles.wrap}>
          <h2 id="choose-title">Which Kojicid is for you?</h2>
          <table className={styles.table}>
            <caption className="sr-only">
              Compare Kojicid Soap, Facewash, HC Serum and Gel by use, ingredients and size
            </caption>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">Best for</th>
                <th scope="col">Key ingredients</th>
                <th scope="col">When to use</th>
                <th scope="col">Where to get it</th>
              </tr>
            </thead>
            <tbody>
              {productOrder.map((id) => {
                const p = kojicid[id];
                return (
                  <tr key={id}>
                    <th scope="row">
                      <a href={`#${id}`}>{p.shortName}</a>
                      <span>{p.size ? `${p.format}, ${p.size}` : p.format}</span>
                    </th>
                    <td data-label="Best for">{p.bestFor}</td>
                    <td data-label="Key ingredients">{p.keyIngredients}</td>
                    <td data-label="When to use">{p.whenToUse}</td>
                    <td data-label="Where to get it">
                      <BuyButton
                        product={{ ...p, detailsHref: undefined }}
                        placement={`kojicid_compare_${id}`}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── How to use each product ── */}
      <section id="how-to-use" className={styles.use} aria-labelledby="use-title">
        <div className={styles.wrap}>
          <div className={styles.useTop}>
            <h2 id="use-title">How to use each Kojicid product</h2>
            <p>
              Soap and face wash rinse off in under a minute, so think of them as the
              groundwork. Serum and gel stay on, which gives kojic acid longer to act on a
              mark. One of each kind makes a simple, complete routine.
            </p>
          </div>
          <div className={styles.useGrid}>
            {howToUse.map((h) => (
              <article key={h.id} className={styles.useItem}>
                <div className={styles.useMedia}>
                  <Image src={h.image} alt="" width={h.width} height={h.height} sizes="220px" />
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
            ))}
          </div>
        </div>
      </section>

      {/* ── Pairings + safety ── */}
      <section id="pairing" className={styles.pair} aria-labelledby="pair-title">
        <div className={styles.wrap}>
          <h2 id="pair-title">What can you use with kojic acid?</h2>
          <div className={styles.pairGrid}>
            {pairings.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <dl>
                  {g.items.map(([name, body]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div id="side-effects" className={styles.safety}>
            <h2>Kojic acid side effects, and who should wait</h2>
            <div>
              <p>
                Some people notice mild dryness, tingling or redness, mostly in the first
                weeks. A few are allergic to kojic acid and get an itchy rash. Skin can also
                burn more easily in the sun while you use it, so sunscreen is part of the
                routine.
              </p>
              <h3>Stop and wash it off if you get</h3>
              <p>Burning, swelling, blisters, or redness that does not settle. Then see a doctor.</p>
              <h3>Wait, or ask a doctor first, if</h3>
              <ul>
                <li>your skin is cut, sunburnt, peeling or infected</li>
                <li>you are pregnant or breastfeeding</li>
                <li>you use a prescription cream on the same area</li>
                <li>you have reacted to a brightening product before</li>
                <li>the product is for a child</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className={styles.faq} aria-labelledby="faq-title">
        <div className={styles.faqGrid}>
          <div>
            <h2 id="faq-title">Kojicid questions, answered</h2>
            <p>
              For external use only. Do a patch test first, and keep every product away from
              your eyes. See a skin doctor about a mark that is new, growing, bleeding or changing.
            </p>
          </div>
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
          <h2 id="guides-title">Read more before you buy</h2>
          <ul>
            {guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href}>{g.title}</Link>
                <p>{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function img(p: { image: string; alt: string; width: number; height: number }) {
  return { src: p.image, alt: p.alt, width: p.width, height: p.height };
}

/** Moon phase, thin crescent to full, marking how far along you are. */
function Phase({ step }: { step: number }) {
  const inner = [16, 4, -9, -22][step];
  const sweep = inner > 0 ? 0 : 1;
  return (
    <svg viewBox="0 0 48 48" width="64" height="64" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="rgba(255,255,255,.1)" />
      <path
        d={`M24 2A22 22 0 0 0 24 46A${Math.abs(inner)} 22 0 0 ${sweep ? 0 : 1} 24 2Z`}
        fill="#ffc20d"
      />
    </svg>
  );
}