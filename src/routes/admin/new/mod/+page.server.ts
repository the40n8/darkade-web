import { db } from '$lib/server/db';
import { games as gamesTable, mods, modStatus } from '$lib/server/db/schema';
import { requireAdmin } from '$lib/server/require-admin';
import { fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async (event) => {
  const games = await db.select().from(gamesTable);

  return {
    games,
    statuses: modStatus.enumValues
  };
};

export const actions: Actions = {
  submit: async (event) => {
    requireAdmin(event);

    const data = await event.request.formData();
    const name = String(data.get('name')).trim();
    const gameId = Number(data.get('gameId'));
    const status = String(data.get('status'));

    if (!name) {
      return fail(400, { error: 'Name is required.', success: '' });
    }
    if (!gameId) {
      return fail(400, { error: 'Please choose the game this mod is for.', success: '' });
    }
    if (!modStatus.enumValues.includes(status as (typeof modStatus.enumValues)[number])) {
      return fail(400, { error: 'Please choose a status.', success: '' });
    }

    try {
      await db.insert(mods).values({
        name,
        website: String(data.get('website')),
        gameId,
        status: status as (typeof modStatus.enumValues)[number]
      });
    } catch {
      return fail(500, { error: 'Could not save the mod. Please try again.', success: '' });
    }

    return { error: '', success: `Mod “${name}” created.` };
  }
};
