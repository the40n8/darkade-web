<script lang="ts">
  // Success counterpart to FormError. role="status" is a polite live region, so
  // it announces the message after a successful submit without interrupting. Like
  // FormError, it's always rendered (only the text toggles) so the live region is
  // present before the text arrives — otherwise NVDA can miss it.
  let { message, id }: { message: string; id?: string } = $props();
</script>

<p {id} class="form-status" role="status">{message}</p>

<style>
  .form-status {
    color: var(--success);
    font-weight: 600;
  }
  /* No message yet: collapse so the always-present live region adds no visual gap. */
  .form-status:empty {
    margin: 0;
  }
</style>
