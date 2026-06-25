<script lang="ts">
  import { goto } from '$app/navigation';
  import { authClient } from '$lib/auth-client';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  async function logout() {
    await authClient.signOut();

    goto('/');
  }
</script>

<svelte:head>
  <title>Auth Test | Darkade</title>
</svelte:head>

<h1>Auth Test</h1>

{#if data.user}
  <p>Currently logged in as: {data.user?.name}</p>

  <button onclick={logout}>Log out</button>
{:else}
  <p>You're not logged in</p>
{/if}
