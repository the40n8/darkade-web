<script lang="ts">
  import { enhance } from '$app/forms';
  import FormError from '$lib/components/FormError.svelte';
  import FormStatus from '$lib/components/FormStatus.svelte';
  import type { PageProps } from './$types';
  import { ratingInfo } from '$lib/accessibility-rating';

  let { data, form }: PageProps = $props();
</script>

<svelte:head>
  <title>Manage {data.game.title} | Darkade</title>
</svelte:head>

<h1>Manage {data.game.title}</h1>

<FormError message={form?.error ?? ''} />
<FormStatus message={form?.success ?? ''} />

<form method="post" action="?/edit" use:enhance>
  <label for="title">Title</label>
  <input id="title" name="title" value={data.game.title} required />

  <label for="slug">Slug</label>
  <input id="slug" name="slug" value={data.game.slug} required />

  <label for="description">Description</label>
  <textarea id="description" name="description" value={data.game.description}></textarea>

  <fieldset>
    <legend>Platforms</legend>

    {#each data.platforms as platform}
      <label>
        <input
          type="checkbox"
          name="platform"
          value={platform.id}
          checked={data.gamePlatforms.includes(platform.id)}
        />
        {platform.name}
      </label>
    {/each}
  </fieldset>

  <fieldset>
    <legend>Accessibility Rating</legend>

    {#each data.accessibilityRatings as accessibilityRating}
      <label>
        <input
          type="radio"
          name="accessibilityRating"
          value={accessibilityRating}
          checked={data.game.accessibilityRating == accessibilityRating}
        />
        {ratingInfo(accessibilityRating).label}
      </label>
    {/each}
  </fieldset>

  <button type="submit">Update</button>
</form>

<form method="POST" action="?/delete">
  <button type="submit" class="btn-danger">Delete</button>
</form>

{#if data.mods.length > 0}
  <h2>Manage mods for {data.game.title}</h2>

  <ul>
    {#each data.mods as mod}
      <li><a href="/admin/manage/mod/{mod.id}">{mod.name}</a></li>
    {/each}
  </ul>
{/if}
