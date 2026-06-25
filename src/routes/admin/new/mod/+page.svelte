<script lang="ts">
  import { enhance } from '$app/forms';
  import FormError from '$lib/components/FormError.svelte';
  import FormStatus from '$lib/components/FormStatus.svelte';
  import type { PageProps } from './$types';
  import { modStatusInfo } from '$lib/mod-status';

  let { data, form }: PageProps = $props();
</script>

<svelte:head>
  <title>Add New Mod | Darkade</title>
</svelte:head>

<h1>Add new mod</h1>

<FormError message={form?.error ?? ''} />
<FormStatus message={form?.success ?? ''} />

<form method="post" action="?/submit" use:enhance>
  <label for="name">Name</label>
  <input id="name" name="name" required />

  <label for="website">Website</label>
  <input id="website" name="website" />

  <fieldset>
    <legend>Game</legend>

    {#each data.games as game}
      <label>
        <input type="radio" name="gameId" value={game.id} />
        {game.title}
      </label>
    {/each}
  </fieldset>

  <fieldset>
    <legend>Status</legend>

    {#each data.statuses as status}
      <label>
        <input type="radio" name="status" value={status} />
        {modStatusInfo(status).label}
      </label>
    {/each}
  </fieldset>

  <button type="submit">Create</button>
</form>
