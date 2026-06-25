<script lang="ts">
  // Renders a form error so that screen readers announce it the moment it
  // appears. role="alert" (= aria-live="assertive") interrupts the user and
  // reads the message immediately, which is what you want for a failed submit.
  // Give it an `id` and point the relevant input's `aria-describedby` at it.
  //
  // The container is always rendered (only its text toggles). Injecting a live
  // region at the same moment its text appears can be missed by NVDA — the region
  // needs to already be present for the change to be announced.
  let { message, id }: { message: string; id?: string } = $props();
</script>

<p {id} class="form-error" role="alert">{message}</p>

<style>
  .form-error {
    color: var(--error);
    font-weight: 600;
  }
  /* No message yet: collapse so the always-present live region adds no visual gap. */
  .form-error:empty {
    margin: 0;
  }
</style>
