// ─────────────────────────────────────────────────────────────
//  HAIROSHINE PAGE: everything you may want to edit is here.
//
//  amazonUrl  Paste the Amazon link between the quotes. The button
//             shows "Buy on Amazon" by itself. If it is ever empty,
//             the button opens the contact page.
//  price      Optional. Fill in a number (e.g. 249) to show it. Keep it
//             equal to the live Amazon price.
// ─────────────────────────────────────────────────────────────

export const SITE = 'https://www.lucidllp.com';
export const PAGE_URL = `${SITE}/hairoshine`;

export type HairId = 'shampoo' | 'biotin-oil' | 'onion-oil' | 'tablets';

export interface HairProduct {
  id: HairId;
  name: string;
  shortName: string;
  size: string;
  price?: number;
  amazonUrl: string;
  detailsHref?: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  description: string;
  format: string;
  bestFor: string;
  keyIngredients: string;
  whenToUse: string;
}

const IMG = '/images/hairoshine/hairoshine-';

export const hair: Record<HairId, HairProduct> = {
  shampoo: {
    id: 'shampoo',
    name: 'HairOShine Anti-Dandruff Shampoo',
    shortName: 'HairOShine Shampoo',
    size: '100 ml',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/06MMUFE6',
    image: `${IMG}shampoo.webp`,
    width: 879,
    height: 1628,
    alt: 'HairOShine Shampoo 100 ml blue bottle with biotin, zinc pyrithione and climbazole',
    description:
      'A 100 ml shampoo with zinc pyrithione, climbazole and biotin that helps control dandruff, flaking and an itchy scalp.',
    format: 'Shampoo',
    bestFor: 'Flakes, scaling and an itchy scalp',
    keyIngredients: 'Zinc pyrithione, climbazole, biotin',
    whenToUse: '2 to 3 times a week',
  },
  'biotin-oil': {
    id: 'biotin-oil',
    name: 'HairOShine Advance Hair Oil with Biotin',
    shortName: 'HairOShine Biotin Oil',
    size: '100 ml',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/04hhFpUS',
    detailsHref: '/products/hairoshine-advance-hair-oil',
    image: `${IMG}biotin-oil.webp`,
    width: 680,
    height: 1739,
    alt: 'HairOShine Advance Hair Oil with Biotin 100 ml bottle with basil, brahmi, bhringraj, hibiscus and D-panthenol',
    description:
      'A 100 ml biotin hair oil with basil, brahmi, bhringraj, hibiscus and D-panthenol for dry, frizzy or rough hair.',
    format: 'Hair oil',
    bestFor: 'Dry, frizzy or rough lengths',
    keyIngredients: 'Biotin, D-panthenol, bhringraj, brahmi, hibiscus, basil',
    whenToUse: 'Before a wash, once or twice a week',
  },
  'onion-oil': {
    id: 'onion-oil',
    name: 'HairOShine Hair Oil with Onion Oil',
    shortName: 'HairOShine Onion Oil',
    size: '100 ml',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/0aBK4Qmy',
    image: `${IMG}onion-oil.webp`,
    width: 894,
    height: 2317,
    alt: 'HairOShine Hair Oil enriched with onion oil, 100 ml green bottle with comb applicator',
    description:
      'A 100 ml hair oil enriched with onion oil, with a comb applicator that places oil along the parting for a scalp massage.',
    format: 'Hair oil',
    bestFor: 'Scalp massage and dull-looking hair',
    keyIngredients: 'Onion oil',
    whenToUse: 'Before a wash, once or twice a week',
  },
  tablets: {
    id: 'tablets',
    name: 'HairOShine Tablets',
    shortName: 'HairOShine Tablets',
    size: '10 tablets',
    price: undefined,
    amazonUrl: 'https://amzn.in/d/00wL5ntF',
    image: `${IMG}tablets.webp`,
    width: 930,
    height: 1144,
    alt: 'HairOShine Tablets box of 10 with biotin, collagen peptides, grape seed extract, green tea extract, multivitamin, multimineral and amino acids',
    description:
      'A nutraceutical hair supplement with biotin, collagen peptides, grape seed and green tea extracts, vitamins, minerals and amino acids. Not for medicinal use.',
    format: 'Nutraceutical tablets',
    bestFor: 'Topping up nutrients hair needs',
    keyIngredients:
      'Biotin, collagen peptides, amino acids, vitamins, minerals, grape seed and green tea extracts',
    whenToUse: 'As the pack or your doctor directs',
  },
};

export const order: HairId[] = ['shampoo', 'biotin-oil', 'onion-oil', 'tablets'];

export const howToUse: { id: HairId; title: string; steps: string[]; note: string }[] = [
  {
    id: 'shampoo',
    title: 'How to use anti-dandruff shampoo',
    steps: [
      'Apply to wet hair and scalp.',
      'Massage gently for 2 to 3 minutes with your fingertips, not your nails.',
      'Rinse thoroughly with water.',
    ],
    note: 'Those 2 to 3 minutes matter. The ingredients need time on the scalp to work.',
  },
  {
    id: 'biotin-oil',
    title: 'How to use biotin hair oil',
    steps: [
      'Part your hair and place small drops on the scalp.',
      'Massage slowly for about 5 minutes, then smooth the rest over the lengths.',
      'Leave it for 30 to 60 minutes, then shampoo it out.',
    ],
    note: 'Use less than you think. Extra oil only needs extra washing.',
  },
  {
    id: 'onion-oil',
    title: 'How to use onion hair oil',
    steps: [
      'Fit the comb applicator and draw it along each parting.',
      'Massage the oil in with light, circular strokes.',
      'Leave it for 30 to 60 minutes, then shampoo.',
    ],
    note: 'Try a little behind your ear first. Onion can irritate some skin.',
  },
  {
    id: 'tablets',
    title: 'How to take hair tablets',
    steps: [
      'Read the serving size printed on the pack.',
      'Take it with water, at a similar time each day.',
      'Do not take more than the pack says.',
    ],
    note: 'More is not faster. A supplement does not replace a varied diet.',
  },
];

export const ingredients: { name: string; where: string; what: string }[] = [
  {
    name: 'Zinc pyrithione',
    where: 'Shampoo',
    what: 'Helps control the yeast linked to dandruff, so there is less flaking and itching.',
  },
  {
    name: 'Climbazole',
    where: 'Shampoo',
    what: 'An antifungal ingredient that supports zinc pyrithione in keeping flakes down.',
  },
  {
    name: 'Biotin',
    where: 'Shampoo, biotin oil, tablets',
    what: 'A B vitamin the body needs for healthy hair. Low biotin can thin hair, but it is uncommon. If you already get enough, extra may not change much.',
  },
  {
    name: 'D-panthenol',
    where: 'Biotin oil',
    what: 'Coats the strand and helps it hold moisture, so hair feels smoother and softer.',
  },
  {
    name: 'Bhringraj and brahmi',
    where: 'Biotin oil',
    what: 'Herbs used in Indian hair oils for generations. Modern research on them is still early.',
  },
  {
    name: 'Hibiscus and basil',
    where: 'Biotin oil',
    what: 'Traditional plant extracts, used to leave hair feeling soft and the scalp feeling fresh.',
  },
  {
    name: 'Onion oil',
    where: 'Onion oil',
    what: 'A popular home favourite for the scalp. Studies so far are small, so treat it as care, not a cure.',
  },
  {
    name: 'Collagen peptides and amino acids',
    where: 'Tablets',
    what: 'Building blocks of protein. Hair itself is made mostly of a protein called keratin.',
  },
  {
    name: 'Vitamins and minerals',
    where: 'Tablets',
    what: 'Help fill gaps when your diet falls short of what your body needs.',
  },
  {
    name: 'Grape seed and green tea extracts',
    where: 'Tablets',
    what: 'Plant sources of antioxidants.',
  },
];

export const faqs = [
  {
    q: 'Which HairOShine product should I start with?',
    a: 'Start with the problem you notice most. For flakes or itching, begin with HairOShine Shampoo. For dry, frizzy lengths, choose the Biotin Oil. For a regular scalp massage, choose the Onion Oil. If your diet is often poor, ask your doctor whether HairOShine Tablets suit you.',
  },
  {
    q: 'Biotin oil or onion oil: which is better for hair?',
    a: 'Choose the biotin oil if your main concern is dry, rough or frizzy hair, because it also has D-panthenol and herbs that soften the strand. Choose the onion oil if you enjoy a scalp massage and want an onion-based oil. You do not need both on the same day.',
  },
  {
    q: 'Is zinc pyrithione shampoo good for dandruff?',
    a: 'Yes. Zinc pyrithione is a well-studied anti-dandruff ingredient. It helps control the yeast linked to dandruff. HairOShine Shampoo pairs it with climbazole. Leave the lather on for 2 to 3 minutes before you rinse, so both have time to work.',
  },
  {
    q: 'How often should I use anti-dandruff shampoo?',
    a: 'Use HairOShine Shampoo 2 to 3 times a week. Once the flakes settle, once a week is often enough to keep them away. If your scalp is no better after 4 weeks of regular use, see a skin doctor.',
  },
  {
    q: 'Should I oil my hair if I have dandruff?',
    a: 'It is better to pause scalp oiling while you have flakes. The yeast linked to dandruff feeds on oil, so extra oil can make it worse for some people. Use the shampoo first. When your scalp is calm, you can oil the lengths again and rinse it out the same day.',
  },
  {
    q: 'Can hair oil or tablets regrow lost hair?',
    a: 'No hair oil or supplement can promise that. Oils help hair feel smoother and break less. Supplements help when your body is short of a nutrient. For thinning, a widening parting or bald patches, see a skin doctor early, because treatment works best when it starts early.',
  },
  {
    q: 'How long do HairOShine products take to show a difference?',
    a: 'Hair can feel softer after the first oiling and wash. Flakes usually need 2 to 4 weeks of regular shampooing. Tablets take longer, because hair grows only about 1 cm a month, so give any change about 3 months.',
  },
  {
    q: 'Are HairOShine Tablets vegetarian?',
    a: 'No. The pack carries the non-vegetarian mark, and the tablets contain collagen peptides, which come from animals. The shampoo and hair oils are used on the outside only.',
  },
  {
    q: 'Do biotin tablets affect blood tests?',
    a: 'They can. Biotin supplements can cause wrong results in some blood tests, including thyroid and heart tests. Tell your doctor and the lab that you take biotin, and ask if you should stop for a while before the test.',
  },
  {
    q: 'Who should ask a doctor before taking HairOShine Tablets?',
    a: 'Ask first if you are pregnant or breastfeeding, take regular medicines, have a kidney, liver or thyroid condition, have a food allergy, or want them for someone under 18. HairOShine Tablets are a nutraceutical and are not for medicinal use.',
  },
  {
    q: 'Can I leave hair oil on overnight?',
    a: 'You can if your scalp is healthy and you do not get pimples along your hairline. For most people, 30 to 60 minutes before a wash is enough. Avoid overnight oiling if you have dandruff or an oily scalp.',
  },
  {
    q: 'Can men and women both use HairOShine?',
    a: 'Yes. The shampoo, oils and tablets are made for adults of any gender and for all hair types, straight, wavy or curly.',
  },
  {
    q: 'Can I use HairOShine Shampoo on coloured hair?',
    a: 'Colour can fade faster with any anti-dandruff shampoo. Wait at least 2 days after colouring, wash with lukewarm water, and follow with a conditioner on the lengths.',
  },
  {
    q: 'How much hair fall is normal?',
    a: 'Losing about 50 to 100 hairs a day is normal, and you may notice more on wash days. See a doctor if it is sudden, comes out in clumps, leaves patches, or follows an illness, a new medicine or childbirth and does not settle.',
  },
];