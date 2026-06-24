<script lang="ts">
  // Renders a form error so that screen readers announce it the moment it
  // appears. role="alert" (= aria-live="assertive") interrupts the user and
  // reads the message immediately, which is what you want for a failed submit.
  // Give it an `id` and point the relevant input's `aria-describedby` at it.
  let { message, id }: { message: string; id?: string } = $props();
</script>

{#if message}
  <p {id} class="form-error" role="alert">{message}</p>
{/if}

<style>
  .form-error {
    color: var(--error);
    font-weight: 600;
  }
</style>
