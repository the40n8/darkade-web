<script lang="ts">
  import { page } from '$app/state';
  import { authClient } from '$lib/auth-client';
  import FormError from '$lib/components/FormError.svelte';
  import AuthCard from '$lib/components/AuthCard.svelte';

  let email = $state('');
  let password = $state('');

  let error = $state('');

  async function login(event: SubmitEvent) {
    event.preventDefault();

    let callbackURL = page.url.searchParams.get('callback');

    const result = await authClient.signIn.email({
      email,
      password,
      callbackURL: callbackURL ? callbackURL : '/'
    });

    if (result.error) {
      error = result.error.message ?? 'An error has occured';
    }
  }
</script>

<svelte:head>
  <title>Log in | Darkade</title>
</svelte:head>

<AuthCard title="Log In">
  <FormError message={error} />

  <form onsubmit={login}>
    <label for="email">Email</label>
    <input bind:value={email} type="email" id="email" autocomplete="email" required />

    <label for="password">Password</label>
    <input
      bind:value={password}
      type="password"
      id="password"
      autocomplete="current-password"
      required
    />

    <button type="submit">Log in</button>
  </form>

  <p class="auth-alt"><a href="/login/forgot-password">Forgot password?</a></p>
  <p class="auth-alt">Don't have an account yet? <a href="/register">Create one</a></p>
</AuthCard>
