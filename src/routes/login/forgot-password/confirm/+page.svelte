<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { authClient } from '$lib/auth-client';
  import FormError from '$lib/components/FormError.svelte';
  import AuthCard from '$lib/components/AuthCard.svelte';

  let password1 = $state('');
  let password2 = $state('');

  let error = $state('');

  const token = page.url.searchParams.get('token');

  async function forgotPassword(event: SubmitEvent) {
    event.preventDefault();

    if (!token) return;

    if (password1 != password2) {
      error = 'Passwords do not match';
      return;
    }

    const result = await authClient.resetPassword({
      newPassword: password1,
      token
    });

    // Only leave on success. Navigating unconditionally swallowed reset failures
    // (expired token, rejected password): the FormError unmounted before a screen
    // reader could announce it.
    if (result.error) {
      error = result.error.message ?? 'An error has occured';
      return;
    }

    goto('/login');
  }
</script>

<svelte:head>
  <title>Confirm Password Reset | Darkade</title>
</svelte:head>

{#if token}
  <AuthCard title="Choose a New Password">
    <FormError message={error} />

    <form onsubmit={forgotPassword}>
      <label for="password1">New password</label>
      <input
        bind:value={password1}
        type="password"
        id="password1"
        autocomplete="new-password"
        required
        minlength="8"
      />

      <label for="password2">Confirm new password</label>
      <input
        bind:value={password2}
        type="password"
        id="password2"
        autocomplete="new-password"
        required
        minlength="8"
      />

      <button type="submit">Reset Password</button>
    </form>
  </AuthCard>
{:else}
  <AuthCard title="Check Your Email">
    <p>We sent you an email to confirm your password reset. Check your email!</p>
  </AuthCard>
{/if}
