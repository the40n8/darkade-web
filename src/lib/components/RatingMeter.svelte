<script lang="ts">
  import { ratingInfo } from '$lib/accessibility-rating';

  // The signature element of the site: the accessibility rating drawn as an
  // arcade signal meter. The bars are purely decorative (aria-hidden) — the
  // visible text label carries the real meaning, so it reads correctly with a
  // screen reader AND is legible for low-vision users. Never rely on the bars
  // (i.e. colour/shape) alone.
  let {
    rating,
    size = 'sm'
  }: { rating: string; size?: 'sm' | 'lg' } = $props();

  const info = $derived(ratingInfo(rating));
  const bars = [1, 2, 3, 4, 5];
</script>

<span class="meter meter--{size}" data-level={info.level}>
  <span class="meter__bars" aria-hidden="true">
    {#each bars as bar}
      <span class="meter__bar" class:is-lit={bar <= info.level}></span>
    {/each}
  </span>
  <span class="meter__label">{info.label}</span>
</span>

<style>
  .meter {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
  }

  .meter__bars {
    display: inline-flex;
    align-items: flex-end;
    gap: 3px;
    height: 1.1em;
  }

  /* Equalizer: bars step up in height, skewed for an arcade-cabinet feel. */
  .meter__bar {
    width: 0.32em;
    background: var(--border);
    transform: skewX(-10deg);
    border-radius: 1px;
  }
  .meter__bar:nth-child(1) {
    height: 45%;
  }
  .meter__bar:nth-child(2) {
    height: 58%;
  }
  .meter__bar:nth-child(3) {
    height: 71%;
  }
  .meter__bar:nth-child(4) {
    height: 85%;
  }
  .meter__bar:nth-child(5) {
    height: 100%;
  }

  .meter__bar.is-lit {
    background: linear-gradient(180deg, var(--amber), var(--amber-deep));
    box-shadow: 0 0 6px rgba(255, 193, 77, 0.55);
  }

  .meter__label {
    font-family: var(--font-mono);
    font-size: 0.82em;
    letter-spacing: 0.01em;
    color: var(--text);
  }

  /* Unknown: nothing lit, label reads muted. */
  .meter[data-level='0'] .meter__label {
    color: var(--text-muted);
  }

  .meter--lg {
    gap: 0.85rem;
  }
  .meter--lg .meter__bars {
    height: 1.6em;
    gap: 5px;
  }
  .meter--lg .meter__bar {
    width: 0.42em;
  }
  .meter--lg .meter__label {
    font-size: 1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .meter__bar.is-lit {
      box-shadow: none;
    }
  }
</style>
