<script lang="ts">
  import { enhance } from '$app/forms';
  import FormError from '$lib/components/FormError.svelte';
  import FormStatus from '$lib/components/FormStatus.svelte';
  import type { PageProps } from './$types';
  import { ratingInfo } from '$lib/accessibility-rating';

  let { data, form }: PageProps = $props();
</script>

<svelte:head>
  <title>Add New Game | Darkade</title>
</svelte:head>

<h1>Add new game</h1>

<FormError message={form?.error ?? ''} />
<FormStatus message={form?.success ?? ''} />

<form method="post" action="?/submit" use:enhance>
  <label for="title">Title</label>
  <input id="title" name="title" required />

  <label for="slug">Slug</label>
  <input id="slug" name="slug" required />

  <label for="description">Description</label>
  <textarea id="description" name="description"></textarea>

  <fieldset>
    <legend>Platforms</legend>

    {#each data.platforms as platform}
      <label>
        <input type="checkbox" name="platform" value={platform.id} />
        {platform.name}
      </label>
    {/each}
  </fieldset>

  <fieldset>
    <legend>Accessibility Rating</legend>

    {#each data.accessibilityRatings as accessibilityRating}
      <label>
        <input type="radio" name="accessibilityRating" value={accessibilityRating} />
        {ratingInfo(accessibilityRating).label}
      </label>
    {/each}
  </fieldset>

  <button type="submit">Create</button>
</form>
