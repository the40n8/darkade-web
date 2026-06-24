<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { authClient } from '$lib/auth-client';
  import FormError from '$lib/components/FormError.svelte';
  import AuthCard from '$lib/components/AuthCard.svelte';

  let email = $state('');

  let error = $state('');

  async function forgotPassword(event: SubmitEvent) {
    event.preventDefault();

    const result = await authClient.requestPasswordReset({
      email,
      redirectTo: '/login/forgot-password/confirm'
    });

    goto('/login/forgot-password/confirm');

    if (result.error) {
      error = result.error.message ?? 'An error has occured';
    }
  }
</script>

<svelte:head>
  <title>Forgot Password | Darkade</title>
</svelte:head>

<AuthCard title="Forgot Password">
  <FormError message={error} />

  <form onsubmit={forgotPassword}>
    <label for="email">Email</label>
    <input bind:value={email} type="email" id="email" autocomplete="email" required />

    <button type="submit">Next</button>
  </form>

  <p class="auth-alt"><a href="/login">Back to log in</a></p>
</AuthCard>
