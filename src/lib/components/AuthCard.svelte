<script lang="ts">
  import type { Snippet } from 'svelte';

  // Centered card layout shared by the login / register / password-reset pages.
  // Renders the page's <h1> so each auth page just supplies a title and its form.
  let { title, children }: { title: string; children: Snippet } = $props();
</script>

<div class="auth-wrap">
  <section class="auth-card">
    <h1>{title}</h1>
    {@render children()}
  </section>
</div>
