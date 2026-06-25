<script lang="ts">
  import '../app.css';
  import favicon from '$lib/assets/favicon.svg';
  import { dev } from '$app/environment';
  import { page } from '$app/state';
  import FeedbackWidget from '$lib/components/FeedbackWidget.svelte';
  import ThemeControls from '$lib/components/ThemeControls.svelte';
  import type { LayoutProps } from './$types';

  let { children, data }: LayoutProps = $props();

  // Run an axe-core audit (dev only) after each navigation so a11y regressions
  // show up in the console while you work. Stripped from production builds.
  $effect(() => {
    if (!dev) return;
    page.url.pathname; // re-run on navigation
    import('$lib/a11y/axe').then((m) => m.scheduleAxe());
  });
</script>

<svelte:head>
  <title>Darkade</title>
  <link rel="icon" href={favicon} />
</svelte:head>

<a class="skip-link" href="#main">Skip to main content</a>

<header class="site-header">
  <div class="site-header__inner">
    <a class="brand" href="/">DARKADE</a>
    <div class="site-header__right">
      <nav class="site-nav" aria-label="Primary">
        <ul>
          <li><a href="/">Games</a></li>
          {#if data.user}
            <li><a href="/logout">Log out</a></li>
          {:else}
            <li><a href="/login">Log in</a></li>
            <li><a href="/register">Register</a></li>
          {/if}
        </ul>
      </nav>
      <ThemeControls />
    </div>
  </div>
</header>

<!-- tabindex=-1 so the skip link actually moves AT/keyboard focus here, not just
     scroll position (Chromium won't focus a non-focusable in-page anchor target). -->
<main id="main" tabindex="-1" class="container">
  {@render children()}
</main>

<footer class="site-footer">
  <div class="site-footer__inner">Darkade — your resource for blind-accessible videogames.</div>
</footer>

<!-- SvelteKit ships a built-in live-region announcer that reads the page title
     on client-side navigation, so we don't add our own (that would double-announce). -->
<FeedbackWidget />
