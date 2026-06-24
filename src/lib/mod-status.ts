// Development status of an accessibility mod. Per the rating redesign, "work in
// progress" describes a *mod*, not a game. Keep in sync with the `mod_status`
// enum in db/schema.ts.

export type ModStatus = 'finished' | 'work_in_progress' | 'abandoned' | 'unknown';

type ModStatusInfo = {
  label: string;
  meaning: string;
};

export const MOD_STATUSES: Record<ModStatus, ModStatusInfo> = {
  finished: {
    label: 'Finished',
    meaning: 'Complete and usable.'
  },
  work_in_progress: {
    label: 'Work in progress',
    meaning: 'Being actively developed; not finished yet.'
  },
  abandoned: {
    label: 'Abandoned',
    meaning: 'No longer maintained.'
  },
  unknown: {
    label: 'Unknown',
    meaning: "We don't know its current status."
  }
};

export function modStatusInfo(status: string): ModStatusInfo {
  return MOD_STATUSES[status as ModStatus] ?? MOD_STATUSES.unknown;
}

export const MOD_STATUS_ORDER: ModStatus[] = [
  'finished',
  'work_in_progress',
  'abandoned',
  'unknown'
];
