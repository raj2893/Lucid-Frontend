// ─────────────────────────────────────────────────────────────
//  FACE WASH PAGE: everything you may want to edit is here.
//
//  amazonUrl  Paste the Amazon link between the quotes. The button
//             shows "Buy on Amazon" by itself. While it is empty,
//             the button opens the contact page.
//  price      Optional. Fill in a number (e.g. 180) to show it. Keep it
//             equal to the live Amazon price.
// ─────────────────────────────────────────────────────────────

export const SITE = 'https://www.lucidllp.com';
export const PAGE_URL = `${SITE}/face-wash`;

export type WashId = 'vitamin-c' | 'charcoal' | 'kojicid';

export interface Wash {
  id: WashId;
  job: string;
  name: string;
  shortName: string;
  brand: string;
  size: string;
  price?: number;
  amazonUrl: string;
  detailsHref?: string;
  detailsLabel?: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  bestFor: string;
  keyIngredients: string;
  whenToUse: string;
}

export const washes: Record<WashId, Wash> = {
  'vitamin-c': {
    id: 'vitamin-c',
    job: 'Morning',
    name: 'Fresh O Lite Vitamin C Face Wash',
    shortName: 'Vitamin C Face Wash',
    brand: 'Fresh O Lite',
    size: '100 ml',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/05QOka5b',
    detailsHref: '/products/fresholite-vitamin-c-face-wash',
    detailsLabel: 'See full details',
    image: '/images/face-wash/fresh-o-lite-vitamin-c-face-wash.webp',
    width: 713,
    height: 1935,
    alt: 'Fresh O Lite Vitamin C Face Wash, 100 ml orange and white tube',
    description:
      'A 100 ml daily face wash with vitamin C and orange extracts that clears overnight oil and leaves skin feeling fresh. For oily, combination and normal skin.',
    bestFor: 'Dull, oily or combination skin, every morning',
    keyIngredients: 'Vitamin C, orange extracts',
    whenToUse: 'Every morning',
  },
  charcoal: {
    id: 'charcoal',
    job: 'Night',
    name: 'Fresh O Lite Charcoal Face Wash',
    shortName: 'Charcoal Face Wash',
    brand: 'Fresh O Lite',
    size: '100 ml',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/0hH3SpCs',
    image: '/images/face-wash/fresh-o-lite-charcoal-face-wash.webp',
    width: 928,
    height: 2436,
    alt: 'Fresh O Lite Charcoal Face Wash with activated charcoal, 100 ml black tube',
    description:
      'A 100 ml face wash with activated charcoal, salicylic acid, glycolic acid and tea tree oil for oily skin, blackheads and clogged pores.',
    bestFor: 'Oily skin, blackheads and clogged pores',
    keyIngredients: 'Activated charcoal, salicylic acid, glycolic acid, tea tree oil',
    whenToUse: 'At night, daily or on alternate days',
  },
  kojicid: {
    id: 'kojicid',
    job: 'Marks',
    name: 'Kojicid Facewash',
    shortName: 'Kojicid Facewash',
    brand: 'Kojicid',
    size: '70 ml',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/0bmAFPGc',
    detailsHref: '/kojicid',
    detailsLabel: 'Meet the Kojicid range',
    image: '/images/kojicid/kojicid-facewash-tube.webp',
    width: 702,
    height: 1859,
    alt: 'Kojicid Facewash 70 ml tube with L-glutathione, kojic acid dipalmitate, glycolic acid and salicylic acid',
    description:
      'A 70 ml face wash with kojic acid dipalmitate, L-glutathione, glycolic acid and salicylic acid for dull, uneven-looking skin.',
    bestFor: 'Uneven tone and the look of marks',
    keyIngredients: 'Kojic acid dipalmitate, L-glutathione, glycolic acid, salicylic acid',
    whenToUse: 'Once a day, usually at night',
  },
};

export const order: WashId[] = ['vitamin-c', 'charcoal', 'kojicid'];

export interface SkinPlan {
  id: string;
  label: string;
  am: WashId | null;
  pm: WashId | null;
  amNote: string;
  pmNote: string;
  tip: string;
}

export const plans: SkinPlan[] = [
  {
    id: 'oily',
    label: 'Oily all over',
    am: 'vitamin-c',
    pm: 'charcoal',
    amNote: 'Every morning',
    pmNote: 'Every night',
    tip: 'If your skin starts to feel tight, use the charcoal wash on alternate nights. Tight is not the same as clean.',
  },
  {
    id: 'combination',
    label: 'Oily T-zone, dry cheeks',
    am: 'vitamin-c',
    pm: 'charcoal',
    amNote: 'Every morning',
    pmNote: 'Alternate nights',
    tip: 'On the nights in between, wash with Vitamin C. Moisturise your cheeks even when your nose is shiny.',
  },
  {
    id: 'blackheads',
    label: 'Blackheads',
    am: 'vitamin-c',
    pm: 'charcoal',
    amNote: 'Every morning',
    pmNote: 'Every night, slow circles on the nose',
    tip: 'Give it 4 to 6 weeks. Squeezing and scrubbing make pores look worse, so let the wash do the work.',
  },
  {
    id: 'marks',
    label: 'Marks and uneven tone',
    am: 'vitamin-c',
    pm: 'kojicid',
    amNote: 'Every morning, then sunscreen',
    pmNote: 'Every night',
    tip: 'Sunscreen does more for marks than any face wash. Without it, the sun darkens them again.',
  },
  {
    id: 'normal',
    label: 'Mostly normal',
    am: 'vitamin-c',
    pm: 'vitamin-c',
    amNote: 'Every morning',
    pmNote: 'Every night',
    tip: 'One tube is all you need. Keep a charcoal wash for dusty, sweaty days, once or twice a week.',
  },
  {
    id: 'dry',
    label: 'Dry or sensitive',
    am: null,
    pm: null,
    amNote: 'Rinse with plain water',
    pmNote: 'Use a mild, creamy cleanser',
    tip: 'Honestly, none of these three is made for you. The charcoal wash and Kojicid contain exfoliating acids that can sting dry skin. Look for a fragrance-free cleanser instead.',
  },
];

export const timer: { zone: 'forehead' | 'nose' | 'cheeks' | 'jaw'; title: string; how: string }[] = [
  { zone: 'forehead', title: 'Forehead', how: 'Small circles, moving out to the temples.' },
  { zone: 'nose', title: 'Nose and chin', how: 'Go slow around the nostrils. Oil hides here.' },
  { zone: 'cheeks', title: 'Cheeks', how: 'Lightest touch of all. Stay off the eyes.' },
  { zone: 'jaw', title: 'Jaw and hairline', how: 'The part most people miss.' },
];

export const ingredients: { name: string; where: string; what: string }[] = [
  {
    name: 'Activated charcoal',
    where: 'Charcoal',
    what: 'Gives the wash its deep black colour and rinses away with oil and dirt. Studies on what charcoal adds by itself are thin, which is why this formula does not depend on it.',
  },
  {
    name: 'Salicylic acid',
    where: 'Charcoal, Kojicid',
    what: 'A BHA that dissolves in oil, so it can loosen the plugs that turn into blackheads. A well-studied ingredient for oily, clogged skin.',
  },
  {
    name: 'Glycolic acid',
    where: 'Charcoal, Kojicid',
    what: 'An AHA that helps loosen dead surface cells, so skin feels smoother and looks less dull.',
  },
  {
    name: 'Vitamin C',
    where: 'Vitamin C',
    what: 'An antioxidant. In a face wash it is on your skin for about a minute, so think of it as a fresh start, not a treatment.',
  },
  {
    name: 'Orange extracts',
    where: 'Vitamin C',
    what: 'Give the wash its fruity freshness. If citrus usually bothers your skin, do a patch test first.',
  },
  {
    name: 'Tea tree oil',
    where: 'Charcoal',
    what: 'A plant oil often used in products for oily skin. It can irritate some people.',
  },
  {
    name: 'Kojic acid dipalmitate and L-glutathione',
    where: 'Kojicid',
    what: 'Used in skincare for uneven-looking tone. Slow and steady, and only worth it with daily sunscreen.',
  },
  {
    name: 'Aloe vera, glycerine and allantoin',
    where: 'Charcoal',
    what: 'The kind side of the formula. They help skin feel comfortable after the rinse.',
  },
];

export const faqs = [
  {
    q: 'Which face wash is best for me: vitamin C, charcoal or Kojicid?',
    a: 'Go by your main concern. For a fresh, everyday morning wash, choose the Vitamin C Face Wash. For oily skin, blackheads or a dusty commute, choose the Charcoal Face Wash at night. For uneven tone and the look of marks, choose Kojicid Facewash. Many people use Vitamin C in the morning and Charcoal at night.',
  },
  {
    q: 'Can I use vitamin C face wash and charcoal face wash on the same day?',
    a: 'Yes, one in the morning and one at night. Do not use them back to back in the same wash, because that only dries your skin. If your face feels tight, use the charcoal wash on alternate nights.',
  },
  {
    q: 'Is charcoal face wash good for oily skin?',
    a: 'It can be a good fit. The Fresh O Lite Charcoal Face Wash also contains salicylic acid, which dissolves in oil and helps clear pores, and glycolic acid, which loosens dead cells. Those two do more of the proven work than the charcoal itself.',
  },
  {
    q: 'Does charcoal face wash remove blackheads?',
    a: 'It can help loosen them over time, mainly because of the salicylic acid. Expect 4 to 6 weeks of regular use, not one wash. Deep or stubborn blackheads may need a skin doctor.',
  },
  {
    q: 'Can I use charcoal face wash every day?',
    a: 'Oily skin can usually handle it once a day, at night. Start with alternate nights for the first two weeks. Dry or sensitive skin should skip it.',
  },
  {
    q: 'What does a vitamin C face wash do?',
    a: 'It cleans away oil, sweat and dirt and leaves skin feeling fresh. A face wash stays on for about a minute, so it cannot do what a vitamin C serum does. It is a good daily cleanser, and not a treatment for dark spots.',
  },
  {
    q: 'Will any of these face washes make my skin fairer?',
    a: 'No, and no face wash should promise that. Clean, cared-for skin can look fresher and more even. Your natural skin colour does not need changing.',
  },
  {
    q: 'How many times a day should I wash my face?',
    a: 'Twice is enough: once in the morning and once at night, plus a rinse after heavy sweating. Washing more often strips the skin and leaves it dry and irritated.',
  },
  {
    q: 'How long should I massage face wash?',
    a: 'About 60 seconds for the Vitamin C and Charcoal washes, using fingertips and light pressure. For Kojicid Facewash, 20 to 30 seconds is enough. Then rinse with normal water, never hot.',
  },
  {
    q: 'Can men and teenagers use these face washes?',
    a: 'Yes. Skin type matters, not gender. Teenagers with oily skin can start with the Vitamin C wash once or twice a day. If pimples are painful, deep or leave scars, see a skin doctor early.',
  },
  {
    q: 'Can I use these during pregnancy?',
    a: 'Ask your doctor first, and show them the ingredient list on the pack. The Charcoal wash and Kojicid Facewash both contain salicylic acid.',
  },
  {
    q: 'Do I need sunscreen after using these face washes?',
    a: 'Yes, every morning. Glycolic acid can make skin more sensitive to the sun, and the sun is what darkens most marks. Use SPF 30 or higher and reapply when you are outdoors.',
  },
  {
    q: 'Is Fresh O Lite Charcoal Face Wash vegetarian?',
    a: 'Yes. The pack carries the green vegetarian mark.',
  },
  {
    q: 'Can a face wash cure pimples?',
    a: 'A face wash can help keep pores clear, but it does not treat acne on its own. If pimples do not settle after 6 to 8 weeks, or if they are painful, see a skin doctor.',
  },
];
