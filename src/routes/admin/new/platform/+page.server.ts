import { db } from '$lib/server/db';
import { platforms } from '$lib/server/db/schema';
import { requireAdmin } from '$lib/server/require-admin';
import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
  submit: async (event) => {
    requireAdmin(event);

    const data = await event.request.formData();
    const name = String(data.get('name')).trim();
    const slug = String(data.get('slug')).trim();

    if (!name || !slug) {
      return fail(400, { error: 'Name and slug are both required.', success: '' });
    }

    try {
      await db.insert(platforms).values({ name, slug });
    } catch {
      return fail(500, { error: 'Could not save the platform. Please try again.', success: '' });
    }

    return { error: '', success: `Platform “${name}” created.` };
  }
};
