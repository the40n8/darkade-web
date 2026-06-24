import { json, error } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

// Receives accessibility feedback from the in-app widget and forwards it to a
// Discord webhook so reports land directly in the team's dev channel.
//
// Set FEEDBACK_DISCORD_WEBHOOK_URL to a channel webhook (Server Settings →
// Integrations → Webhooks). If it is unset, reports are logged to the server
// console instead — useful in local dev.

export const POST: RequestHandler = async ({ request, getClientAddress, locals }) => {
  let body: { message?: unknown; url?: unknown };
  try {
    body = await request.json();
  } catch {
    error(400, 'Invalid JSON body');
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const url = typeof body.url === 'string' ? body.url : 'unknown';

  if (!message) error(400, 'A message is required');
  if (message.length > 2000) error(400, 'Message is too long');

  // better-auth populates locals.user via hooks; include it if present so the
  // team knows who reported (testers are signed in). Falls back to anonymous.
  const reporter = locals.user?.email ?? locals.user?.name ?? 'anonymous';

  const webhook = env.FEEDBACK_DISCORD_WEBHOOK_URL;

  if (!webhook) {
    console.log(`[a11y feedback] from ${reporter} on ${url} (${getClientAddress()}):\n${message}`);
    return json({ ok: true, delivered: 'console' });
  }

  const content = [
    '**🧩 Accessibility feedback**',
    `**Page:** ${url}`,
    `**From:** ${reporter}`,
    '',
    message
  ].join('\n');

  const res = await fetch(webhook, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    // allowed_mentions empty so report text can't ping @everyone etc.
    body: JSON.stringify({ content, allowed_mentions: { parse: [] } })
  });

  if (!res.ok) {
    console.error('[a11y feedback] Discord webhook failed', res.status, await res.text());
    error(502, 'Could not deliver feedback');
  }

  return json({ ok: true, delivered: 'discord' });
};
