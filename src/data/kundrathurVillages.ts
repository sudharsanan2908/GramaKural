import type { Village } from '../types';

export interface KundrathurGpMeta {
  id: string;
  lgdCode: number;
  name: string;
  paiScore: number;
  t1: number;
  t2: number;
  t3: number;
  t4: number;
  t5: number;
  t6: number;
  t7: number;
  t8: number;
  t9: number;
  totalFunds: number;
  allocatedFunds: number;
  spentFunds: number;
  lat: number;
  lng: number;
}

/**
 * All 42 official Gram Panchayats in Kundrathur Block (LGD Block 6179 / Kunnattur),
 * Kancheepuram District (LGD 574), Tamil Nadu (LGD 33),
 * with exact official Theme-wise PAI Scores (T1–T9) from pai.gov.in.
 */
export const KUNDRATHUR_GRAM_PANCHAYATS: KundrathurGpMeta[] = [
  { id: 'v-adhanur', lgdCode: 224073, name: 'Adhanur', paiScore: 63.54, t1: 73.33, t2: 60.13, t3: 57.64, t4: 65.45, t5: 60.02, t6: 76.67, t7: 63.14, t8: 66.43, t9: 52.6, totalFunds: 2400000, allocatedFunds: 1750000, spentFunds: 1180000, lat: 12.8732, lng: 80.0628 },
  { id: 'v-amarambedu', lgdCode: 224074, name: 'Amarambedu', paiScore: 63.67, t1: 60.92, t2: 76.22, t3: 57.56, t4: 73.76, t5: 57.83, t6: 76.67, t7: 63.7, t8: 66.8, t9: 46.26, totalFunds: 2100000, allocatedFunds: 1450000, spentFunds: 920000, lat: 12.9465, lng: 80.0085 },
  { id: 'v-ayyappanthangal', lgdCode: 224075, name: 'Ayyappanthangal', paiScore: 62.64, t1: 63.71, t2: 70.3, t3: 64.9, t4: 56.8, t5: 42.19, t6: 80, t7: 62.63, t8: 74.84, t9: 56.87, totalFunds: 3400000, allocatedFunds: 2700000, spentFunds: 1950000, lat: 13.0285, lng: 80.1392 },
  { id: 'v-erumaiyur', lgdCode: 224076, name: 'Erumaiyur', paiScore: 68.99, t1: 65.19, t2: 79.8, t3: 67.72, t4: 72.86, t5: 63.37, t6: 80, t7: 65.88, t8: 74.61, t9: 55.38, totalFunds: 2350000, allocatedFunds: 1680000, spentFunds: 1090000, lat: 12.9125, lng: 80.0672 },
  { id: 'v-ezhichur', lgdCode: 224077, name: 'Ezhichur', paiScore: 56.21, t1: 52.97, t2: 60.77, t3: 59.04, t4: 66.3, t5: 43.11, t6: 80, t7: 53.01, t8: 66.35, t9: 36.64, totalFunds: 1950000, allocatedFunds: 1320000, spentFunds: 840000, lat: 12.8524, lng: 79.9682 },
  { id: 'v-gerugambakkam', lgdCode: 224078, name: 'Gerugambakkam', paiScore: 61.57, t1: 57.31, t2: 66.85, t3: 62.58, t4: 68.58, t5: 44.71, t6: 72.22, t7: 57.6, t8: 74.75, t9: 55.6, totalFunds: 3250000, allocatedFunds: 2550000, spentFunds: 1840000, lat: 13.0052, lng: 80.1435 },
  { id: 'v-irandankattalai', lgdCode: 224079, name: 'Irandankattalai', paiScore: 60.25, t1: 60.38, t2: 74.58, t3: 58.23, t4: 61.4, t5: 37.79, t6: 72.22, t7: 67.43, t8: 71.22, t9: 49.56, totalFunds: 2200000, allocatedFunds: 1580000, spentFunds: 1010000, lat: 12.9718, lng: 80.0985 },
  { id: 'v-karasangal', lgdCode: 224080, name: 'Karasangal', paiScore: 66.23, t1: 71.78, t2: 71.54, t3: 65.91, t4: 75.32, t5: 49.18, t6: 80, t7: 59.98, t8: 74.61, t9: 54.61, totalFunds: 2500000, allocatedFunds: 1800000, spentFunds: 1210000, lat: 12.8788, lng: 80.0156 },
  { id: 'v-kavanur', lgdCode: 224081, name: 'Kavanur', paiScore: 57.75, t1: 54.63, t2: 67.14, t3: 55.89, t4: 51.57, t5: 47.52, t6: 70, t7: 58.57, t8: 66.67, t9: 52.03, totalFunds: 2050000, allocatedFunds: 1410000, spentFunds: 890000, lat: 12.9052, lng: 80.0021 },
  { id: 'v-kolapakkam', lgdCode: 224083, name: 'Kolapakkam', paiScore: 65.94, t1: 67.07, t2: 78.15, t3: 69.47, t4: 72.87, t5: 43.94, t6: 80, t7: 64.1, t8: 74.47, t9: 52.91, totalFunds: 3100000, allocatedFunds: 2420000, spentFunds: 1720000, lat: 13.0112, lng: 80.1488 },
  { id: 'v-kollacheri', lgdCode: 224084, name: 'Kollacheri', paiScore: 59.87, t1: 64.66, t2: 73.17, t3: 62.99, t4: 64.45, t5: 37.74, t6: 61.11, t7: 70.49, t8: 70.1, t9: 45.14, totalFunds: 2150000, allocatedFunds: 1500000, spentFunds: 960000, lat: 12.9682, lng: 80.0884 },
  { id: 'v-kovur', lgdCode: 224082, name: 'Kovur', paiScore: 62.29, t1: 61, t2: 59.4, t3: 66.21, t4: 68.23, t5: 43.58, t6: 78.06, t7: 60.76, t8: 74.67, t9: 55.92, totalFunds: 2980000, allocatedFunds: 2300000, spentFunds: 1640000, lat: 12.9924, lng: 80.1235 },
  { id: 'v-kozhumanivakkam', lgdCode: 224085, name: 'Kozhumanivakkam', paiScore: 63.53, t1: 59.77, t2: 78.35, t3: 60.49, t4: 68.22, t5: 48.98, t6: 66.67, t7: 66.98, t8: 74.53, t9: 53.54, totalFunds: 2250000, allocatedFunds: 1620000, spentFunds: 1050000, lat: 12.9898, lng: 80.1112 },
  { id: 'v-madambakkam', lgdCode: 224086, name: 'Madambakkam', paiScore: 65.86, t1: 55.5, t2: 70.57, t3: 74.28, t4: 64.25, t5: 54.38, t6: 78.33, t7: 66.83, t8: 74.85, t9: 58.53, totalFunds: 2750000, allocatedFunds: 2050000, spentFunds: 1390000, lat: 12.8668, lng: 80.0445 },
  { id: 'v-malaippattu', lgdCode: 224087, name: 'Malaippattu', paiScore: 65.94, t1: 62.61, t2: 78.4, t3: 65.84, t4: 77, t5: 48.47, t6: 76.67, t7: 63.83, t8: 70.64, t9: 56.56, totalFunds: 1900000, allocatedFunds: 1280000, spentFunds: 810000, lat: 12.8935, lng: 79.9928 },
  { id: 'v-malaiyambakkam', lgdCode: 224088, name: 'Malaiyambakkam', paiScore: 66.11, t1: 54.41, t2: 72.37, t3: 65.45, t4: 75.49, t5: 58.2, t6: 76.67, t7: 57.48, t8: 77.41, t9: 62.44, totalFunds: 2450000, allocatedFunds: 1790000, spentFunds: 1200000, lat: 12.9992, lng: 80.0725 },
  { id: 'v-manimangalam', lgdCode: 224090, name: 'Manimangalam', paiScore: 61.76, t1: 59.66, t2: 67.36, t3: 65.28, t4: 59.43, t5: 44.84, t6: 77.13, t7: 63.79, t8: 74.52, t9: 51.01, totalFunds: 2900000, allocatedFunds: 2200000, spentFunds: 1520000, lat: 12.9098, lng: 80.0198 },
  { id: 'v-mowlivakkam', lgdCode: 224091, name: 'Mowlivakkam', paiScore: 63.18, t1: 67.45, t2: 85.02, t3: 69.89, t4: 49.25, t5: 48.91, t6: 71.97, t7: 56.81, t8: 74.31, t9: 54.67, totalFunds: 3050000, allocatedFunds: 2380000, spentFunds: 1690000, lat: 13.0218, lng: 80.1415 },
  { id: 'v-naduveerapattu', lgdCode: 224093, name: 'Naduveerapattu', paiScore: 66.76, t1: 74.36, t2: 72.14, t3: 68.77, t4: 63.8, t5: 58.65, t6: 77.78, t7: 62.49, t8: 70.52, t9: 55.64, totalFunds: 2200000, allocatedFunds: 1540000, spentFunds: 990000, lat: 12.9312, lng: 80.0112 },
  { id: 'v-nandambakkam', lgdCode: 224094, name: 'Nandambakkam', paiScore: 68.55, t1: 67.95, t2: 80.46, t3: 70.64, t4: 72.2, t5: 53.59, t6: 73.65, t7: 67.87, t8: 74.52, t9: 60.06, totalFunds: 2780000, allocatedFunds: 2080000, spentFunds: 1410000, lat: 12.9612, lng: 80.0568 },
  { id: 'v-nattarasanpattu', lgdCode: 224095, name: 'Nattarasanpattu', paiScore: 65.68, t1: 65.85, t2: 71.84, t3: 74.35, t4: 70.2, t5: 46.29, t6: 82.22, t7: 60.97, t8: 74.58, t9: 53.21, totalFunds: 1980000, allocatedFunds: 1350000, spentFunds: 860000, lat: 12.8812, lng: 79.9852 },
  { id: 'v-orathur', lgdCode: 224096, name: 'Orathur', paiScore: 61.4, t1: 55.9, t2: 76.34, t3: 58.06, t4: 71.13, t5: 48.91, t6: 68.89, t7: 56.51, t8: 74.61, t9: 49.53, totalFunds: 2120000, allocatedFunds: 1470000, spentFunds: 940000, lat: 12.8592, lng: 80.0118 },
  { id: 'v-padappai', lgdCode: 224097, name: 'Padappai', paiScore: 62.49, t1: 54.05, t2: 66.76, t3: 60.17, t4: 75.49, t5: 57.56, t6: 72.04, t7: 53.09, t8: 70.98, t9: 56.75, totalFunds: 2950000, allocatedFunds: 2250000, spentFunds: 1580000, lat: 12.8825, lng: 80.0258 },
  { id: 'v-paraniputhur', lgdCode: 224098, name: 'Paraniputhur', paiScore: 62.54, t1: 60.14, t2: 64.34, t3: 61.83, t4: 65.09, t5: 56.47, t6: 73.81, t7: 61.43, t8: 75.06, t9: 48.93, totalFunds: 2520000, allocatedFunds: 1850000, spentFunds: 1240000, lat: 13.0168, lng: 80.1292 },
  { id: 'v-pazhandhandalam', lgdCode: 224099, name: 'Pazhandhandalam', paiScore: 66.26, t1: 73.61, t2: 73.86, t3: 77.3, t4: 65.44, t5: 47.73, t6: 71.67, t7: 64.8, t8: 69.73, t9: 57.93, totalFunds: 2040000, allocatedFunds: 1400000, spentFunds: 880000, lat: 12.9522, lng: 80.0642 },
  { id: 'v-periyapanicheri', lgdCode: 224100, name: 'Periyapanicheri', paiScore: 69.3, t1: 64.24, t2: 76.21, t3: 79.34, t4: 66.18, t5: 54.69, t6: 70.59, t7: 78.56, t8: 70.75, t9: 66.81, totalFunds: 2680000, allocatedFunds: 1990000, spentFunds: 1340000, lat: 13.0085, lng: 80.1325 },
  { id: 'v-poonthandalam', lgdCode: 224101, name: 'Poonthandalam', paiScore: 63.23, t1: 60.15, t2: 78.04, t3: 75.09, t4: 75.84, t5: 35.64, t6: 81.11, t7: 56.18, t8: 74.72, t9: 49.77, totalFunds: 2280000, allocatedFunds: 1610000, spentFunds: 1030000, lat: 12.9412, lng: 80.0418 },
  { id: 'v-salamangalam', lgdCode: 224102, name: 'Salamangalam', paiScore: 68.66, t1: 79.48, t2: 69.87, t3: 68.81, t4: 70.23, t5: 56.79, t6: 76.3, t7: 72.19, t8: 74.65, t9: 54.09, totalFunds: 2010000, allocatedFunds: 1380000, spentFunds: 870000, lat: 12.8695, lng: 80.0042 },
  { id: 'v-sennakkuppam', lgdCode: 224103, name: 'Sennakkuppam', paiScore: 56.36, t1: 57.11, t2: 55.96, t3: 53.53, t4: 63.77, t5: 70.18, t6: 57.78, t7: 53.67, t8: 55.46, t9: 43.59, totalFunds: 2140000, allocatedFunds: 1490000, spentFunds: 950000, lat: 12.9195, lng: 79.9985 },
  { id: 'v-serapanancheri', lgdCode: 224104, name: 'Serapanancheri', paiScore: 63.07, t1: 53.03, t2: 77.23, t3: 63.1, t4: 67.75, t5: 62.68, t6: 66.67, t7: 54.71, t8: 74.52, t9: 52.91, totalFunds: 2380000, allocatedFunds: 1710000, spentFunds: 1120000, lat: 12.8895, lng: 80.0124 },
  { id: 'v-sethupattu', lgdCode: 224105, name: 'Sethupattu', paiScore: 62.55, t1: 67.44, t2: 74.87, t3: 59.11, t4: 64.27, t5: 43.06, t6: 66.67, t7: 64.63, t8: 71.78, t9: 57.37, totalFunds: 1920000, allocatedFunds: 1300000, spentFunds: 820000, lat: 12.8992, lng: 79.9815 },
  { id: 'v-sikkarayapuram', lgdCode: 224106, name: 'Sikkarayapuram', paiScore: 61.99, t1: 52.26, t2: 80.22, t3: 66.53, t4: 64.07, t5: 48.08, t6: 68.89, t7: 53.04, t8: 66.47, t9: 64.76, totalFunds: 2480000, allocatedFunds: 1820000, spentFunds: 1220000, lat: 12.9942, lng: 80.0888 },
  { id: 'v-sirukalathur', lgdCode: 224107, name: 'Sirukalathur', paiScore: 66.3, t1: 69.44, t2: 83.32, t3: 69.91, t4: 63.45, t5: 38.14, t6: 74.44, t7: 75.15, t8: 74.76, t9: 60.49, totalFunds: 2180000, allocatedFunds: 1520000, spentFunds: 980000, lat: 12.9578, lng: 80.0724 },
  { id: 'v-somangalam', lgdCode: 224108, name: 'Somangalam', paiScore: 68.72, t1: 65.77, t2: 84.73, t3: 72.37, t4: 68.79, t5: 54.95, t6: 81.11, t7: 62.75, t8: 74.7, t9: 58.98, totalFunds: 2850000, allocatedFunds: 2100000, spentFunds: 1450000, lat: 12.9279, lng: 80.0252 },
  { id: 'v-thandalam', lgdCode: 224109, name: 'Thandalam', paiScore: 64.14, t1: 58.71, t2: 72.17, t3: 74.88, t4: 68.44, t5: 37.55, t6: 80, t7: 68.65, t8: 75.67, t9: 54.19, totalFunds: 2540000, allocatedFunds: 1870000, spentFunds: 1260000, lat: 12.9765, lng: 80.1045 },
  { id: 'v-tharapakkam', lgdCode: 224110, name: 'Tharapakkam', paiScore: 61.82, t1: 62.09, t2: 75.1, t3: 59.42, t4: 69.67, t5: 41.62, t6: 72.22, t7: 63.84, t8: 74.62, t9: 47.73, totalFunds: 2880000, allocatedFunds: 2150000, spentFunds: 1480000, lat: 13.0012, lng: 80.1365 },
  { id: 'v-thirumudivakkam', lgdCode: 224111, name: 'Thirumudivakkam', paiScore: 62.49, t1: 78.26, t2: 69.44, t3: 66.81, t4: 63.4, t5: 31.35, t6: 70, t7: 71.93, t8: 74.43, t9: 53.73, totalFunds: 3020000, allocatedFunds: 2340000, spentFunds: 1650000, lat: 12.9572, lng: 80.0955 },
  { id: 'v-vadakkupattu', lgdCode: 224112, name: 'Vadakkupattu', paiScore: 65.67, t1: 53.29, t2: 88.75, t3: 63.27, t4: 71.73, t5: 54.57, t6: 75.37, t7: 59.15, t8: 77.32, t9: 56.28, totalFunds: 2060000, allocatedFunds: 1420000, spentFunds: 900000, lat: 12.8475, lng: 79.9885 },
  { id: 'v-vaipoor', lgdCode: 224113, name: 'Vaipoor', paiScore: 63.8, t1: 58.59, t2: 81.77, t3: 61.79, t4: 64.33, t5: 60, t6: 79.63, t7: 56.14, t8: 74.4, t9: 46.07, totalFunds: 1990000, allocatedFunds: 1360000, spentFunds: 865000, lat: 12.8625, lng: 79.9942 },
  { id: 'v-valayakkaranai', lgdCode: 224114, name: 'Valayakkaranai', paiScore: 65.26, t1: 53.61, t2: 77.61, t3: 66.22, t4: 76.63, t5: 60.17, t6: 68.89, t7: 60.59, t8: 70.42, t9: 57.48, totalFunds: 1940000, allocatedFunds: 1310000, spentFunds: 830000, lat: 12.8745, lng: 79.9765 },
  { id: 'v-varadharajapuram', lgdCode: 224115, name: 'Varadharajapuram', paiScore: 63.65, t1: 54.25, t2: 76.89, t3: 67.97, t4: 71.53, t5: 56.58, t6: 63.33, t7: 55.89, t8: 74.61, t9: 56.57, totalFunds: 2790000, allocatedFunds: 2090000, spentFunds: 1420000, lat: 12.9228, lng: 80.0752 },
  { id: 'v-vattambakkam', lgdCode: 224116, name: 'Vattambakkam', paiScore: 62.5, t1: 58.01, t2: 78.42, t3: 63.35, t4: 69.34, t5: 42.16, t6: 80, t7: 58.77, t8: 74.62, t9: 49.21, totalFunds: 2110000, allocatedFunds: 1460000, spentFunds: 930000, lat: 12.8555, lng: 80.0315 },
];

export function buildKundrathurIndicators(meta: KundrathurGpMeta): Village['paiIndicators'] {
  const themes: Array<{
    key: string;
    score: number;
    label: { en: string; ta: string; hi: string };
  }> = [
    {
      key: 'poverty_free',
      score: meta.t1,
      label: {
        en: 'T1 · Poverty Free & Enhanced Livelihoods',
        ta: 'T1 · வறுமை இல்லாத & வாழ்வாதார கிராமம்',
        hi: 'T1 · गरीबी मुक्त और उन्नत आजीविका',
      },
    },
    {
      key: 'healthy',
      score: meta.t2,
      label: {
        en: 'T2 · Healthy Village',
        ta: 'T2 · ஆரோக்கியமான கிராமம்',
        hi: 'T2 · स्वस्थ गांव',
      },
    },
    {
      key: 'child_friendly',
      score: meta.t3,
      label: {
        en: 'T3 · Child Friendly Village',
        ta: 'T3 · குழந்தைகள் நட்பு கிராமம்',
        hi: 'T3 · बाल अनुकूल गांव',
      },
    },
    {
      key: 'water',
      score: meta.t4,
      label: {
        en: 'T4 · Water Sufficient Village',
        ta: 'T4 · போதுமான குடிநீர் கிராமம்',
        hi: 'T4 · जल पर्याप्त गांव',
      },
    },
    {
      key: 'clean_green',
      score: meta.t5,
      label: {
        en: 'T5 · Clean & Green Village',
        ta: 'T5 · தூய்மை & பசுமை கிராமம்',
        hi: 'T5 · स्वच्छ और हरित गांव',
      },
    },
    {
      key: 'infra',
      score: meta.t6,
      label: {
        en: 'T6 · Self-Sufficient Infrastructure',
        ta: 'T6 · சுயசார்பு உள்கட்டமைப்பு',
        hi: 'T6 · आत्मनिर्भर बुनियादी ढांचा',
      },
    },
    {
      key: 'socially_just',
      score: meta.t7,
      label: {
        en: 'T7 · Socially Just & Secured Village',
        ta: 'T7 · சமூக நீதி & பாதுகாப்பு கிராமம்',
        hi: 'T7 · सामाजिक रूप से न्यायपूर्ण एवं सुरक्षित',
      },
    },
    {
      key: 'governance',
      score: meta.t8,
      label: {
        en: 'T8 · Good Governance',
        ta: 'T8 · நல்லாட்சி & வெளிப்படைத்தன்மை',
        hi: 'T8 · सुशासन एवं पारदर्शिता',
      },
    },
    {
      key: 'women_friendly',
      score: meta.t9,
      label: {
        en: 'T9 · Women Friendly Village',
        ta: 'T9 · பெண்கள் நட்பு கிராமம்',
        hi: 'T9 · महिला अनुकूल गांव',
      },
    },
  ];

  return themes.map((th) => ({
    key: th.key,
    label: th.label,
    score: th.score,
    maxScore: 100,
    isLacking: th.score < 60,
  }));
}

export function buildKundrathurVillage(meta: KundrathurGpMeta): Village {
  const gpEn = `${meta.name} Gram Panchayat`;
  const indicators = buildKundrathurIndicators(meta);
  const lowest = indicators.reduce((min, cur) => (cur.score < min.score ? cur : min), indicators[0]);

  return {
    id: meta.id,
    name: {
      en: gpEn,
      ta: `${meta.name} கிராம பஞ்சாயத்து`,
      hi: `${meta.name} ग्राम पंचायत`,
    },
    district: 'Kancheepuram',
    block: 'Kundrathur',
    state: 'Tamil Nadu',
    paiScore: meta.paiScore,
    totalFunds: meta.totalFunds,
    allocatedFunds: meta.allocatedFunds,
    spentFunds: meta.spentFunds,
    centerLat: meta.lat,
    centerLng: meta.lng,
    paiIndicators: indicators,
    nextSabha: {
      date: '2026-12-10',
      time: '10:30 AM',
      venue: {
        en: `${meta.name} Panchayat Office, Kundrathur Block`,
        ta: `${meta.name} பஞ்சாயத்து அலுவலகம், குன்றத்தூர் ஒன்றியம்`,
        hi: `${meta.name} पंचायत कार्यालय, कुंद्रत्तूर ब्लॉक`,
      },
      isTomorrow: meta.id === 'v-somangalam',
      lackingPaiArea: {
        en: `${lowest.label.en} (${lowest.score}/100) — LGD Code ${meta.lgdCode}`,
        ta: `${lowest.label.ta} (${lowest.score}/100) — LGD குறியீடு ${meta.lgdCode}`,
        hi: `${lowest.label.hi} (${lowest.score}/100) — LGD कोड ${meta.lgdCode}`,
      },
      manualMessage: {
        en: `${meta.name} residents: attend the upcoming Gram Sabha to review PAI indicators and local works.`,
        ta: `${meta.name} மக்கள் வரவிருக்கும் கிராம சபையில் கலந்து கொண்டு PAI குறியீடுகள் மற்றும் பணிகளை ஆய்வு செய்யவும்.`,
        hi: `${meta.name} निवासी आगामी ग्राम सभा में शामिल होकर PAI संकेतकों और स्थानीय कार्यों की समीक्षा करें।`,
      },
      publishedAt: '2026-12-01 09:00 AM',
    },
  };
}
