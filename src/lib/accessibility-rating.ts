// The accessibility rating is the single most important piece of information on
// the site, so it gets one shared definition: a human label, a short ordinal
// level (how many signal bars light up, 0–5) and a one-line meaning. Keep this
// in sync with the `accessibility_rating` enum in db/schema.ts.

export type AccessibilityRating =
  | 'fully_accessible'
  | 'mostly_accessible'
  | 'playable'
  | 'partially_accessible'
  | 'work_in_progress'
  | 'unknown';

type RatingInfo = {
  /** Human label, e.g. for screen readers and visible text. */
  label: string;
  /** How many of the 5 signal bars are lit. `unknown` lights none. */
  level: number;
  /** One-line plain-language meaning. */
  meaning: string;
};

export const RATINGS: Record<AccessibilityRating, RatingInfo> = {
  fully_accessible: {
    label: 'Fully accessible',
    level: 5,
    meaning: 'Playable start to finish with a screen reader, no sighted help.'
  },
  mostly_accessible: {
    label: 'Mostly accessible',
    level: 4,
    meaning: 'Playable with a screen reader; a few rough edges.'
  },
  playable: {
    label: 'Playable',
    level: 3,
    meaning: 'You can play it, but expect some workarounds.'
  },
  partially_accessible: {
    label: 'Partially accessible',
    level: 2,
    meaning: 'Some parts work, others need sighted help.'
  },
  work_in_progress: {
    label: 'Work in progress',
    level: 1,
    meaning: 'Accessibility is being worked on but not there yet.'
  },
  unknown: {
    label: 'Accessibility unknown',
    level: 0,
    meaning: "We haven't rated this one yet."
  }
};

export function ratingInfo(rating: string): RatingInfo {
  return RATINGS[rating as AccessibilityRating] ?? RATINGS.unknown;
}

/** Best-to-worst order, useful for legends and filters. */
export const RATING_ORDER: AccessibilityRating[] = [
  'fully_accessible',
  'mostly_accessible',
  'playable',
  'partially_accessible',
  'work_in_progress',
  'unknown'
];
