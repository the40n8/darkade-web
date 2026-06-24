<script lang="ts">
  import { goto } from '$app/navigation';
  import { authClient } from '$lib/auth-client';
  import FormError from '$lib/components/FormError.svelte';
  import AuthCard from '$lib/components/AuthCard.svelte';

  let name = $state('');
  let email = $state('');
  let password = $state('');

  let error = $state('');

  async function register(event: SubmitEvent) {
    event.preventDefault();

    const result = await authClient.signUp.email({
      name,
      email,
      password
    });

    if (result.error) {
      error = result.error.message ?? 'An error has occured';
    } else goto('/register/confirm');
  }
</script>

<svelte:head>
  <title>Create Account | Darkade</title>
</svelte:head>

<AuthCard title="Create Account">
  <FormError message={error} />

  <form onsubmit={register}>
    <label for="username">Username</label>
    <input bind:value={name} id="username" autocomplete="username" required />

    <label for="email">Email</label>
    <input bind:value={email} type="email" id="email" autocomplete="email" required />

    <label for="password">Password</label>
    <input
      bind:value={password}
      type="password"
      id="password"
      autocomplete="new-password"
      required
      minlength="8"
    />

    <button type="submit">Sign up</button>
  </form>

  <p class="auth-alt">Already have an account? <a href="/login">Log in</a></p>
</AuthCard>
