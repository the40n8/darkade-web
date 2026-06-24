<script lang="ts">
  import { onMount } from 'svelte';
  import { goto, invalidateAll } from '$app/navigation';
  import { authClient } from '$lib/auth-client';
  import AuthCard from '$lib/components/AuthCard.svelte';

  // Sign out on the client, then refresh load data (invalidateAll) so the nav
  // updates, and return home. Runs in onMount so it never executes during SSR.
  onMount(() => {
    authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          invalidateAll();
          goto('/');
        }
      }
    });
  });
</script>

<svelte:head>
  <title>Signing out | Darkade</title>
</svelte:head>

<AuthCard title="Signing you out">
  <p role="status">Signing you out — you'll be taken back to the home page.</p>
</AuthCard>
