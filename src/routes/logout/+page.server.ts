import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => {
  // Nothing to log out of — send guests home.
  if (!event.locals.user) {
    redirect(303, '/');
  }
};
