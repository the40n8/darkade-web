<script lang="ts">
  import { enhance } from '$app/forms';
  import FormError from '$lib/components/FormError.svelte';
  import FormStatus from '$lib/components/FormStatus.svelte';
  import type { PageProps } from './$types';
  import { modStatusInfo } from '$lib/mod-status';

  let { data, form }: PageProps = $props();
</script>

<svelte:head>
  <title>Manage {data.mod.name} | Darkade</title>
</svelte:head>

<h1>Manage {data.mod.name}</h1>

<FormError message={form?.error ?? ''} />
<FormStatus message={form?.success ?? ''} />

<form method="post" action="?/edit" use:enhance>
  <label for="name">Name</label>
  <input id="name" name="name" value={data.mod.name} required />

  <label for="slug">Slug</label>
  <input id="slug" name="slug" />

  <label for="website">Website</label>
  <input id="website" name="website" value={data.mod.website} />

  <fieldset>
    <legend>Status</legend>

    {#each data.statuses as status}
      <label>
        <input type="radio" name="status" value={status} checked={data.mod.status == status} />
        {modStatusInfo(status).label}
      </label>
    {/each}
  </fieldset>

  <button type="submit">Update</button>
</form>

<form method="post" action="?/delete">
  <button type="submit" class="btn-danger">Delete</button>
</form>
