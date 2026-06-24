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

  let message = $state('');
  let status = $state<'idle' | 'sending' | 'sent' | 'error'>('idle');
  let announcement = $state('');

  async function open() {
    // Keep any existing draft; only the post-send confirmation is reset.
    status = 'idle';
    announcement = '';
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
      status = 'sent';
      message = ''; // clear the draft now that it's safely delivered
      announcement = 'Thank you. Your report was sent.';
    } catch {
      status = 'error';
      announcement = 'Sorry, the report could not be sent. Please try again.';
    }
  }
</script>

<button type="button" class="feedback-trigger" onclick={open}>
  Report an accessibility problem
</button>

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

  dialog {
    max-width: 32rem;
    width: calc(100% - 2rem);
    padding: 1.5rem;
  }

  form {
    position: relative;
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
