<script lang="ts">
  import { page } from '$app/state';
  import { afterNavigate } from '$app/navigation';
  import { tick } from 'svelte';

  // In-app accessibility feedback for testers. The whole point is that a blind
  // tester who hits a problem can report it *without leaving the keyboard* and
  // without context-switching to Discord: one button, type what's wrong, send.
  // The current page URL is captured automatically so reports are actionable.
  //
  // Submissions go to /api/feedback, which forwards them to a Discord webhook
  // (see ACCESSIBILITY.md). Uses a native <dialog> for built-in focus trapping
  // and Escape-to-close. It deliberately does NOT dismiss on an outside/backdrop
  // click (native showModal behaviour) so a stray click can't discard a report,
  // and the typed draft is preserved across close/reopen — only cleared after a
  // successful send — so an accidental Escape never loses someone's work.

  let dialog: HTMLDialogElement;
  let textarea: HTMLTextAreaElement;
  let trigger: HTMLButtonElement;

  let message = $state('');
  let status = $state<'idle' | 'sending' | 'error'>('idle');
  // In-dialog outcome (sending / error) — the user stays in the dialog for these.
  let announcement = $state('');
  // Page-level confirmation, announced after the dialog closes on success. It
  // lives outside the dialog so the live region still works once the dialog is
  // hidden, and it drives a visible toast for sighted users.
  let confirmation = $state('');
  let confirmTimer: ReturnType<typeof setTimeout> | undefined;

  function showConfirmation() {
    confirmation = 'Thank you. Your report was sent.';
    clearTimeout(confirmTimer);
    confirmTimer = setTimeout(() => (confirmation = ''), 6000);
  }

  function clearConfirmation() {
    clearTimeout(confirmTimer);
    confirmation = '';
  }

  async function open() {
    // Keep any existing draft; only the post-send confirmation is reset.
    status = 'idle';
    announcement = '';
    clearConfirmation();
    dialog.showModal();
    await tick();
    textarea.focus();
  }

  function close() {
    dialog.close();
  }

  // A report is tied to the page you're on (we capture its URL). If the user
  // navigates while the dialog is open, close it and reset so a stale report
  // can't be filed against the wrong page.
  afterNavigate(() => {
    if (dialog?.open) {
      dialog.close();
      message = '';
      status = 'idle';
      announcement = '';
    }
    clearConfirmation();
  });

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (!message.trim()) return;

    status = 'sending';
    announcement = 'Sending your report…';

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message, url: page.url.href })
      });
      if (!res.ok) throw new Error(String(res.status));

      // Success: clear the draft, close the dialog, and confirm on the page so a
      // screen reader hears it once focus returns to the trigger.
      message = '';
      status = 'idle';
      announcement = '';
      dialog.close();
      trigger?.focus();
      showConfirmation();
    } catch {
      status = 'error';
      announcement = 'Sorry, the report could not be sent. Please try again.';
    }
  }
</script>

<button type="button" class="feedback-trigger" onclick={open} bind:this={trigger}>
  Report an accessibility problem
</button>

<!-- Screen-reader announcement after the dialog closes on a successful send.
     Always rendered (text toggles) so the polite live region is present to be
     watched before the text arrives. -->
<p class="visually-hidden" role="status">{confirmation}</p>

<!-- Visible confirmation toast for sighted users — the dialog closing alone
     gives them no feedback. aria-hidden so it isn't announced twice (the live
     region above already handles screen readers). Auto-dismisses after 6s. -->
{#if confirmation}
  <p class="feedback-confirm" aria-hidden="true">{confirmation}</p>
{/if}

<dialog bind:this={dialog} aria-labelledby="feedback-title">
  <form method="dialog" onsubmit={submit}>
    <button type="button" class="dialog-close" onclick={close} aria-label="Close">✕</button>
    <h2 id="feedback-title">Report an accessibility problem</h2>
    <p id="feedback-desc">
      Describe what went wrong on this page. Your report is sent to the development team along with
      the page address.
    </p>

    <label for="feedback-message">What happened?</label>
    <textarea
      bind:this={textarea}
      bind:value={message}
      id="feedback-message"
      aria-describedby="feedback-desc"
      rows="5"
      required
    ></textarea>

    <div class="feedback-actions">
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send report'}
      </button>
      <button type="button" class="btn-ghost" onclick={close}>Cancel</button>
    </div>

    <!-- Outcome is announced to screen readers and shown visually.
         role="status" already implies a polite live region, so no aria-live needed. -->
    <p class="feedback-status" role="status">{announcement}</p>
  </form>
</dialog>

<style>
  .feedback-trigger {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 900;
  }

  /* Sits just above the trigger button, where focus returns after the dialog closes. */
  .feedback-confirm {
    position: fixed;
    right: 1rem;
    bottom: 4rem;
    z-index: 900;
    margin: 0;
    max-width: 18rem;
    padding: 0.6rem 0.9rem;
    border: 1px solid var(--success);
    border-radius: var(--radius-sm);
    background: var(--bg-elev);
    color: var(--success);
    font-weight: 600;
  }
  @media (prefers-reduced-motion: no-preference) {
    .feedback-confirm {
      animation: feedback-confirm-in 150ms ease-out;
    }
  }
  @keyframes feedback-confirm-in {
    from {
      opacity: 0;
      transform: translateY(0.4rem);
    }
  }

  dialog {
    max-width: 32rem;
    width: calc(100% - 2rem);
    padding: 1.5rem;
  }

  form {
    position: relative;
  }

  /* Reserve room for the absolutely-positioned close button so the heading
     text wraps before it instead of running underneath the ✕. */
  h2 {
    padding-right: 2.5rem;
  }

  .dialog-close {
    position: absolute;
    top: -0.25rem;
    right: -0.25rem;
    min-height: 0;
    padding: 0.35rem 0.55rem;
    font-size: 1.1rem;
    line-height: 1;
    color: var(--text-muted);
    background: transparent;
    border: none;
  }
  .dialog-close:hover {
    color: var(--text);
    filter: none;
    transform: none;
  }

  textarea {
    width: 100%;
    box-sizing: border-box;
  }

  .feedback-actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
  }
</style>
