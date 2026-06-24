import type { auth } from '$lib/server/auth';

// Infer the user/session types from the better-auth instance so custom fields
// (e.g. isAdmin) are included. See https://www.better-auth.com/docs/concepts/typescript
declare global {
  namespace App {
    interface Locals {
      user?: typeof auth.$Infer.Session.user;
      session?: typeof auth.$Infer.Session.session;
    }

    // interface Error {}
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
  }
}

export {};
