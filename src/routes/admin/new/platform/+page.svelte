<script lang="ts">
  import { enhance } from '$app/forms';
  import FormError from '$lib/components/FormError.svelte';
  import FormStatus from '$lib/components/FormStatus.svelte';
  import type { PageProps } from './$types';

  let { form }: PageProps = $props();
</script>

<svelte:head>
  <title>Add New Platform | Darkade</title>
</svelte:head>

<h1>Add new platform</h1>

<FormError message={form?.error ?? ''} />
<FormStatus message={form?.success ?? ''} />

<form method="post" action="?/submit" use:enhance>
  <label for="name">Name</label>
  <input id="name" name="name" required />

  <label for="slug">Slug</label>
  <input id="slug" name="slug" required />

  <button type="submit">Create</button>
</form>
