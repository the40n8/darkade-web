// The accessibility rating is the single most important piece of information on
// the site, so it gets one shared definition: a human label, an ordinal level
// (how many signal bars light up) and a one-line meaning. Keep this in sync with
// the `accessibility_rating` enum in db/schema.ts.
//
// Scale (per the rating redesign): the vague "playable" tier was dropped and
// "work in progress" moved to mods, leaving three clear game ratings.

export type AccessibilityRating = 'fully_accessible' | 'mostly_accessible' | 'partially_accessible';

/** Number of signal bars in the meter (the top rating lights them all). */
export const RATING_LEVELS = 3;

type RatingInfo = {
  /** Human label, for screen readers and visible text. */
  label: string;
  /** How many of the bars are lit (1–RATING_LEVELS). */
  level: number;
  /** One-line plain-language meaning. */
  meaning: string;
};

export const RATINGS: Record<AccessibilityRating, RatingInfo> = {
  fully_accessible: {
    label: 'Fully accessible',
    level: 3,
    meaning: 'Playable start to finish with a screen reader, no sighted help.'
  },
  mostly_accessible: {
    label: 'Mostly accessible',
    level: 2,
    meaning: 'Playable with a screen reader; a few rough edges.'
  },
  partially_accessible: {
    label: 'Partially accessible',
    level: 1,
    meaning: 'Some parts work, others need sighted help.'
  }
};

/** Shown for a missing or unrecognised value. We don't fall back to a real tier:
 *  labelling an unrated game "Partially accessible" would be misleading. level 0
 *  lights no bars. */
const UNKNOWN_RATING: RatingInfo = {
  label: 'Rating unknown',
  level: 0,
  meaning: 'This game has not been rated for accessibility yet.'
};

export function ratingInfo(rating: string): RatingInfo {
  return RATINGS[rating as AccessibilityRating] ?? UNKNOWN_RATING;
}

/** Best-to-worst order, for legends and filters. */
export const RATING_ORDER: AccessibilityRating[] = [
  'fully_accessible',
  'mostly_accessible',
  'partially_accessible'
];
