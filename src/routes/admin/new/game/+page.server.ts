import { db } from '$lib/server/db';
import {
  accessibilityRating,
  games,
  gamesToPlatforms,
  platforms as platformsTable
} from '$lib/server/db/schema';
import { requireAdmin } from '$lib/server/require-admin';
import { fail } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async (event) => {
  const platforms = await db.select().from(platformsTable);

  return {
    accessibilityRatings: accessibilityRating.enumValues,
    platforms
  };
};

export const actions: Actions = {
  submit: async (event) => {
    requireAdmin(event);

    const data = await event.request.formData();
    const platforms = data.getAll('platform');
    const title = String(data.get('title')).trim();
    const slug = String(data.get('slug')).trim();
    const rating = String(data.get('accessibilityRating'));

    if (!title || !slug) {
      return fail(400, { error: 'Title and slug are both required.', success: '' });
    }
    if (
      !accessibilityRating.enumValues.includes(
        rating as (typeof accessibilityRating.enumValues)[number]
      )
    ) {
      return fail(400, { error: 'Please choose an accessibility rating.', success: '' });
    }

    try {
      const [game] = await db
        .insert(games)
        .values({
          title,
          slug,
          description: String(data.get('description')),
          accessibilityRating: rating as (typeof accessibilityRating.enumValues)[number]
        })
        .returning();

      if (platforms.length > 0) {
        await db.insert(gamesToPlatforms).values(
          platforms.map((platform) => ({
            gameId: game.id,
            platformId: Number(platform)
          }))
        );
      }
    } catch {
      return fail(500, { error: 'Could not save the game. Please try again.', success: '' });
    }

    return { error: '', success: `Game “${title}” created.` };
  }
};
