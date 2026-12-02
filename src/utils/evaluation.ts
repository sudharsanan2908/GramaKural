import type { AiEvaluation, PhotoStage, Resolution, VillagerVote } from '../types';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function computePeopleScorePercent(votes: VillagerVote[]): number | null {
  if (!votes || votes.length === 0) return null;
  const avgStars = votes.reduce((sum, v) => sum + v.stars, 0) / votes.length;
  return Math.round((avgStars / 5) * 100);
}

export interface HonestRatingResult {
  peoplePercent: number | null;
  aiPercent: number | null;
  honestPercent: number | null;
  passed: boolean;
  discrepancyFlag: boolean;
}

/**
 * Combines Villager Star Votes (>= 50% threshold) and AI Photo Comparison Score
 * to determine the Honest Rating and whether the work passes or needs rework.
 */
export function computeHonestRating(res: Resolution): HonestRatingResult {
  const peoplePercent = computePeopleScorePercent(res.villagerVotes);
  const aiPercent = res.aiEvaluation ? res.aiEvaluation.scorePercent : null;

  if (peoplePercent === null && aiPercent === null) {
    return {
      peoplePercent: null,
      aiPercent: null,
      honestPercent: null,
      passed: false,
      discrepancyFlag: false,
    };
  }

  if (peoplePercent !== null && aiPercent !== null) {
    const honestPercent = Math.round((peoplePercent + aiPercent) / 2);
    const discrepancyFlag = Math.abs(peoplePercent - aiPercent) >= 25;
    // Passes only when villagers give >= 50% AND combined honest rating >= 50%
    const passed = peoplePercent >= 50 && honestPercent >= 50;
    return { peoplePercent, aiPercent, honestPercent, passed, discrepancyFlag };
  }

  const single = peoplePercent ?? aiPercent ?? 0;
  return {
    peoplePercent,
    aiPercent,
    honestPercent: single,
    passed: single >= 50,
    discrepancyFlag: false,
  };
}

/**
 * Checks whether GPS coordinates are within ~2.5 km of the village center.
 */
export function isWithinVillageGeofence(
  lat: number,
  lng: number,
  villageLat: number,
  villageLng: number
): boolean {
  const dLat = Math.abs(lat - villageLat);
  const dLng = Math.abs(lng - villageLng);
  // Roughly 0.025 deg ~ 2.7 km
  return dLat <= 0.03 && dLng <= 0.03;
}

/**
 * Generates a realistic, minimalist vector site photo preview with embedded geotag visual
 * in our earthy light palette so workers & villagers can inspect clear visual proof.
 */
export function createSitePhotoSvg(
  stage: PhotoStage,
  workTitle: string,
  lat: number,
  lng: number,
  timestamp: string
): string {
  const stageMeta: Record<
    PhotoStage,
    { label: string; bg: string; accent: string; detail: string }
  > = {
    before: {
      label: 'BEFORE WORK',
      bg: '#EAE2D6',
      accent: '#B4533C',
      detail: 'Site inspection · Issue documented',
    },
    under_working: {
      label: 'UNDER WORKING',
      bg: '#F2E7D3',
      accent: '#B77A22',
      detail: 'Active construction · Materials on site',
    },
    after: {
      label: 'AFTER COMPLETION',
      bg: '#E4ECD9',
      accent: '#68764E',
      detail: 'Work completed · Ready for audit',
    },
  };

  const meta = stageMeta[stage];
  const safeTitle = workTitle.slice(0, 36).replace(/[<>&"']/g, '');

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <rect width="640" height="360" fill="${meta.bg}" />
    <rect x="0" y="250" width="640" height="110" fill="#D5CBB9" />
    <!-- Minimalist village landscape -->
    <path d="M40 250 L110 190 L180 250 Z" fill="#C4B8A5" />
    <rect x="210" y="185" width="90" height="65" rx="4" fill="#F7F2EB" stroke="#8B9A6E" stroke-width="2" />
    <path d="M200 188 L255 150 L310 188 Z" fill="#8B9A6E" />
    ${
      stage === 'before'
        ? '<circle cx="440" cy="240" r="28" fill="#B4533C" opacity="0.25" /><path d="M415 245 L465 235" stroke="#B4533C" stroke-width="6" stroke-linecap="round"/>'
        : stage === 'under_working'
        ? '<rect x="395" y="205" width="95" height="45" rx="6" fill="#B77A22" opacity="0.28" stroke="#B77A22" stroke-width="2"/><line x1="410" y1="228" x2="475" y2="228" stroke="#B77A22" stroke-width="4"/>'
        : '<rect x="390" y="195" width="110" height="55" rx="8" fill="#8B9A6E" opacity="0.35" stroke="#5B7340" stroke-width="3"/><path d="M425 225 L440 240 L470 208" fill="none" stroke="#4B5736" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
    }
    <!-- Geotag Stamp Bar -->
    <rect x="16" y="16" width="200" height="32" rx="16" fill="${meta.accent}" />
    <text x="116" y="37" font-family="sans-serif" font-size="13" font-weight="700" fill="#FFFFFF" text-anchor="middle">${meta.label}</text>

    <rect x="16" y="274" width="608" height="70" rx="10" fill="#FDFBF8" fill-opacity="0.95" stroke="#C4B8A5" />
    <text x="32" y="298" font-family="sans-serif" font-size="14" font-weight="700" fill="#22261E">${safeTitle}</text>
    <text x="32" y="318" font-family="sans-serif" font-size="12" fill="#4E5547">${meta.detail}</text>
    <text x="32" y="335" font-family="monospace" font-size="11" fill="#4B5736">GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)} · ${timestamp}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Simulates AI comparison across Before / Under Working / After geotagged photos.
 */
export function runAiPhotoComparison(
  hasBefore: boolean,
  hasWorking: boolean,
  hasAfter: boolean,
  allGeofenced: boolean
): AiEvaluation {
  let score = 45;
  if (hasBefore) score += 12;
  if (hasWorking) score += 15;
  if (hasAfter) score += 18;
  if (allGeofenced) score += 6;
  const clamped = Math.min(96, score);

  return {
    scorePercent: clamped,
    geotagVerified: allGeofenced,
    summary: {
      en: allGeofenced
        ? `AI compared Before, Under Working & After frames (${clamped}% match). GPS inside village boundary.`
        : `AI verified visual progression (${clamped}%), but one or more GPS tags lie outside village boundary.`,
      ta: allGeofenced
        ? `AI முன்பு, நடக்கும்போது, பின்பு படங்களை ஒப்பிட்டது (${clamped}%). GPS கிராம எல்லையில் உள்ளது.`
        : `AI முன்னேற்றத்தை சரிபார்த்தது (${clamped}%), ஆனால் GPS கிராம எல்லைக்கு வெளியே உள்ளது.`,
      hi: allGeofenced
        ? `AI ने पहले, कार्य के दौरान और बाद की फोटो का मिलान किया (${clamped}%)। GPS गांव की सीमा के भीतर है।`
        : `AI ने प्रगति जांची (${clamped}%), लेकिन कुछ GPS टैग गांव की सीमा से बाहर हैं।`,
    },
  };
}

/**
 * Extracts resolutions from pasted Sabha Saar Minutes of Meeting text
 * and classifies importance from 1 to 5 stars.
 */
export function parseSabhaSaarMoM(rawText: string): Array<{
  title: string;
  category: string;
  priorityStars: number;
}> {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 8);

  const items: Array<{ title: string; category: string; priorityStars: number }> = [];

  for (const line of lines) {
    // Match numbered or bulleted resolution lines, or lines mentioning Resolution / தீர்மானம் / प्रस्ताव
    const cleaned = line.replace(/^(\d+[.)]|[-*•]|Resolution\s*\d*:?)\s*/i, '').trim();
    if (!cleaned || /^minutes of meeting/i.test(cleaned) || /^sabha saar/i.test(cleaned)) {
      continue;
    }

    const lower = cleaned.toLowerCase();
    let priorityStars = 3;
    let category = 'Infrastructure';

    if (lower.includes('water') || lower.includes('pipe') || lower.includes('tank') || lower.includes('drain')) {
      priorityStars = 5;
      category = 'Water & Sanitation';
    } else if (lower.includes('school') || lower.includes('health') || lower.includes('anganwadi') || lower.includes('clinic')) {
      priorityStars = 5;
      category = 'Health & Education';
    } else if (lower.includes('road') || lower.includes('culvert') || lower.includes('bridge')) {
      priorityStars = 4;
      category = 'Roads';
    } else if (lower.includes('solar') || lower.includes('light') || lower.includes('electric')) {
      priorityStars = 4;
      category = 'Energy & Lighting';
    } else if (lower.includes('pond') || lower.includes('canal') || lower.includes('farm')) {
      priorityStars = 3;
      category = 'Agriculture & Water';
    }

    items.push({ title: cleaned, category, priorityStars });
  }

  return items;
}
