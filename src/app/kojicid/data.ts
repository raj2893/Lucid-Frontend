// ─────────────────────────────────────────────────────────────
//  KOJICID PAGE: everything you may want to edit is in this file.
//
//  price      Fill in a number (e.g. 299) to show the price on the page
//             and add it to the Google product data. Leave undefined to
//             hide it. Keep it equal to the live Amazon price.
//  amazonUrl  Leave '' to hide the Amazon button. It then becomes
//             "Ask where to buy" and goes to the contact page.
// ─────────────────────────────────────────────────────────────

export const SITE = 'https://www.lucidllp.com';
export const PAGE_URL = `${SITE}/kojicid`;

export type KojicidId = 'soap' | 'facewash' | 'serum' | 'gel';

export interface KojicidProduct {
  id: KojicidId;
  name: string;
  shortName: string;
  size?: string;
  price?: number;
  amazonUrl: string;
  detailsHref?: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  /** Used in search data. */
  description: string;
  format: string;
  bestFor: string;
  keyIngredients: string;
  whenToUse: string;
}

export const kojicid: Record<KojicidId, KojicidProduct> = {
  soap: {
    id: 'soap',
    name: 'Kojicid Kojic Acid & Glycerine Soap',
    shortName: 'Kojicid Soap',
    size: '75 g',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/0cOKZQqh',
    image: '/images/kojicid/kojicid-soap-stack.webp',
    width: 1990,
    height: 1814,
    alt: 'Kojicid kojic acid and glycerine soap, 75 g boxes with yellow Kojicid soap bars and lather',
    description:
      'A 75 g kojic acid soap with glycerine that cleanses face and body and helps improve the look of tan and uneven tone.',
    format: 'Bar soap',
    bestFor: 'Tan and uneven tone on the body',
    keyIngredients: 'Kojic acid, glycerine',
    whenToUse: 'In the shower',
  },
  facewash: {
    id: 'facewash',
    name: 'Kojicid Facewash',
    shortName: 'Kojicid Facewash',
    size: '70 ml',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/0bmAFPGc',
    detailsHref: '/products/kojicid-facewash',
    image: '/images/kojicid/kojicid-facewash-tube.webp',
    width: 702,
    height: 1859,
    alt: 'Kojicid Facewash 70 ml tube with L-glutathione, kojic acid dipalmitate, glycolic acid and salicylic acid',
    description:
      'A kojic acid face wash with L-glutathione, glycolic acid and salicylic acid for dull, oily skin with an uneven tone.',
    format: 'Face wash',
    bestFor: 'Dull, oily skin and clogged pores',
    keyIngredients:
      'Kojic acid dipalmitate, L-glutathione, glycolic acid, salicylic acid',
    whenToUse: 'Morning and night',
  },
  serum: {
    id: 'serum',
    name: 'Kojicid HC Serum',
    shortName: 'Kojicid HC Serum',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/08HAmkXB',
    image: '/images/kojicid/kojicid-hc-serum-bottle.webp',
    width: 495,
    height: 1668,
    alt: 'Kojicid HC face serum dropper bottle with kojic acid dipalmitate, hyaluronic acid and vitamin C',
    description:
      'A brightening kojic acid face serum with hyaluronic acid and vitamin C, for skin that looks dull and feels dry.',
    format: 'Leave-on serum',
    bestFor: 'Dullness and dryness across the whole face',
    keyIngredients: 'Kojic acid dipalmitate, hyaluronic acid, vitamin C',
    whenToUse: 'Morning, before sunscreen',
  },
  gel: {
    id: 'gel',
    name: 'Kojicid Gel',
    shortName: 'Kojicid Gel',
    size: '15 g',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/0gFB5XaA',
    detailsHref: '/products/kojicid-gel',
    image: '/images/kojicid/kojicid-gel-tube-flat.webp',
    width: 2000,
    height: 558,
    alt: 'Kojicid Gel 15 g tube with kojic acid dipalmitate, pine bark extract, arbutin, allantoin, vitamin E and nicotinamide',
    description:
      'A light kojic acid gel with arbutin, niacinamide, vitamin E and pine bark extract, made to apply on dark spots and acne marks.',
    format: 'Leave-on gel',
    bestFor: 'Individual dark spots and acne marks',
    keyIngredients:
      'Kojic acid dipalmitate, arbutin, niacinamide, vitamin E, pine bark extract, allantoin',
    whenToUse: 'On marks, as the pack directs',
  },
};

export const productOrder: KojicidId[] = ['soap', 'facewash', 'serum', 'gel'];

export const faqs = [
  {
    q: 'Which Kojicid product should I start with?',
    a: 'Start with Kojicid Facewash if your skin is oily or looks dull. Start with Kojicid Gel if you have a few dark spots or acne marks you want to work on. For tan on the arms, neck or back, start with Kojicid Soap. Add a second product after two weeks if your skin is comfortable.',
  },
  {
    q: 'What does kojic acid do for dark spots?',
    a: 'Kojic acid slows down tyrosinase, the enzyme your skin uses to make its brown pigment, melanin. With less extra pigment forming, dark spots, acne marks and tan can gradually look lighter. It works on extra pigment only and does not change your natural skin colour.',
  },
  {
    q: 'How long does Kojicid take to show a difference?',
    a: 'Expect a fresher look first and a change in marks later. Many people see newer marks look softer in about 4 to 6 weeks, and a more even tone in 8 to 12 weeks of daily use with sunscreen. Older, deeper marks take longer, and results differ from person to person.',
  },
  {
    q: 'Can I use Kojicid Facewash, Serum and Gel together?',
    a: 'Yes, but build up slowly. Use the facewash for the first two weeks, then add either the serum or the gel. If you use both, keep the serum for the morning and the gel for the night. Stop and go back a step if your skin stings, peels or turns red.',
  },
  {
    q: 'Do I need sunscreen with kojic acid?',
    a: 'Yes, every morning. Sunlight tells your skin to make more pigment, so marks can return as fast as they fade. Use a broad-spectrum SPF 50 sunscreen and apply it again if you are outdoors. The UV filter in Kojicid Gel does not replace sunscreen.',
  },
  {
    q: 'Can I use kojic acid soap on my face every day?',
    a: 'You can if your skin stays comfortable, but soap can feel drying on the face. Most people do better with Kojicid Facewash on the face and Kojicid Soap on the body. Moisturise afterwards.',
  },
  {
    q: 'Is Kojicid suitable for sensitive skin?',
    a: 'Do a patch test first. Put a small amount behind your ear or on your inner arm and wait 24 to 48 hours. The facewash contains glycolic and salicylic acid, so use it once a day to begin with. Do not apply any of the products to broken, burnt or irritated skin.',
  },
  {
    q: 'Can I use Kojicid during pregnancy or while breastfeeding?',
    a: 'Ask your doctor first. The products contain active ingredients, and your doctor can advise on what suits you during this time.',
  },
  {
    q: 'Is kojic acid soap or kojic acid face wash better?',
    a: 'They do different jobs. The soap is the better choice for large areas such as arms, back and legs. The face wash is made for the face and adds glycolic and salicylic acid for dull skin and clogged pores. Both rinse off, so add a leave-on serum or gel if marks are your main concern.',
  },
  {
    q: 'Which is better for dark spots, Kojicid Serum or Kojicid Gel?',
    a: 'Choose the gel for separate spots and acne marks, because you can apply it only where you need it. Choose the serum if your whole face looks dull or feels dry. Both stay on the skin, which gives kojic acid more time than a soap or face wash can.',
  },
  {
    q: 'Can I use Kojicid Soap on underarms, elbows and knees?',
    a: 'Yes, on healthy, unbroken skin. Wait at least 24 hours after shaving or waxing. Friction, tight clothes and some deodorants can also darken these areas, so reducing the rubbing helps too. See a doctor if skin becomes dark, thick or velvety, because that can have a medical cause.',
  },
  {
    q: 'Does Kojicid help with melasma?',
    a: 'Melasma needs a skin doctor. It often shows as matching brown patches on both cheeks, the forehead or the upper lip, and it returns easily with sun and heat. Ask your doctor before you use any kojic acid product on it.',
  },
  {
    q: 'Can men use Kojicid?',
    a: 'Yes. Kojicid suits men and women. If you shave your face, leave a gap before using the facewash, serum or gel, because freshly shaved skin can sting.',
  },
  {
    q: 'What happens if I stop using kojic acid?',
    a: 'Your skin goes back to making pigment at its usual pace. Marks that have faded may stay lighter, but sun, new pimples or rubbing can bring new ones. Keep using sunscreen every day, even after you stop.',
  },
];

/** Step-by-step use. Keep in line with the directions printed on each pack. */
export const howToUse: {
  id: KojicidId;
  title: string;
  image: string;
  width: number;
  height: number;
  steps: string[];
  note: string;
}[] = [
  {
    id: 'soap',
    title: 'How to use kojic acid soap',
    image: '/images/kojicid/kojicid-soap-bar.webp',
    width: 2162,
    height: 1324,
    steps: [
      'Wet your skin and work up a lather in your hands.',
      'Massage over tanned or uneven areas for 30 to 60 seconds.',
      'Rinse well, pat dry and moisturise straight away.',
    ],
    note: 'Leaving the lather on for longer does not work faster. It only dries your skin.',
  },
  {
    id: 'facewash',
    title: 'How to use kojic acid face wash',
    image: '/images/kojicid/kojicid-facewash-tube.webp',
    width: 702,
    height: 1859,
    steps: [
      'Take a small amount on wet palms.',
      'Massage over a damp face for 20 to 30 seconds, away from your eyes.',
      'Rinse with normal water and pat dry.',
    ],
    note: 'Begin with once a day. Move to twice a day if your skin feels comfortable.',
  },
  {
    id: 'serum',
    title: 'How to use kojic acid serum',
    image: '/images/kojicid/kojicid-hc-serum-bottle.webp',
    width: 495,
    height: 1668,
    steps: [
      'Start with a clean, fully dry face.',
      'Press a few drops over your face and neck.',
      'Let it settle for a minute, then apply sunscreen.',
    ],
    note: 'Do not touch the dropper to your skin. It keeps the bottle clean.',
  },
  {
    id: 'gel',
    title: 'How to use kojic acid gel',
    image: '/images/kojicid/kojicid-gel-tube.webp',
    width: 558,
    height: 2000,
    steps: [
      'Wash and dry your face.',
      'Dab a thin layer on each dark spot or acne mark.',
      'Wait until it sinks in before the next product.',
    ],
    note: 'A thin layer is enough. A thick one is more likely to irritate.',
  },
];

export const pairings = [
  {
    title: 'Good together',
    items: [
      ['Sunscreen', 'The most important partner. It helps stop marks from darkening again.'],
      ['Niacinamide', 'Helps with uneven tone in a different way. Kojicid Gel already has it.'],
      ['Vitamin C', 'Supports a brighter look. Kojicid HC Serum combines the two.'],
      ['Hyaluronic acid', 'Adds moisture, which helps if active ingredients leave you dry.'],
    ],
  },
  {
    title: 'Go slowly',
    items: [
      ['Glycolic and salicylic acid', 'Kojicid Facewash already has both, so skip a separate acid peel or toner at first.'],
      ['Face scrubs', 'Scrubbing and acids together can leave skin sore, and soreness can cause new marks.'],
    ],
  },
  {
    title: 'Ask your doctor first',
    items: [
      ['Retinoids', 'Tretinoin and adapalene can make skin peel, and kojic acid may add to that.'],
      ['Hydroquinone or steroid creams', 'These are medicines. Your doctor should plan what goes with them.'],
    ],
  },
];