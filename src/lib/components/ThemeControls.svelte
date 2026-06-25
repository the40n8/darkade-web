<script lang="ts">
  import { onMount } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import {
    THEMES,
    TEXT_SIZES,
    applyTheme,
    applyTextSize,
    currentTheme,
    currentTextSize
  } from '$lib/theme';

  // Appearance menu in the header. A native <details>/<summary> disclosure —
  // keyboard-operable for free, works without JS for the markup, and the radio
  // groups apply their choice live (and persist) on change.
  let theme = $state('default');
  let text = $state('normal');
  let details: HTMLDetailsElement;

  onMount(() => {
    theme = currentTheme();
    text = currentTextSize();
  });

  function chooseTheme(value: string) {
    theme = value;
    applyTheme(value);
  }
  function chooseText(value: string) {
    text = value;
    applyTextSize(value);
  }

  // Close the menu on Escape, like any other popover.
  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && details.open) {
      details.open = false;
      details.querySelector('summary')?.focus();
    }
  }

  // Native <details> never auto-closes. Close it on navigation so it doesn't
  // linger over the next page, and on an outside click like any popover. We
  // don't refocus the summary here (unlike Escape) because the user's pointer/
  // focus has already moved on — stealing focus back would be disorienting.
  afterNavigate(() => {
    if (details?.open) details.open = false;
  });

  // Fires on click (the up-event), not pointerdown, so a press that slides off
  // can still be aborted — WCAG 2.5.2 Pointer Cancellation. Keyboard users have
  // Escape; this is an additive convenience for pointer users only.
  function onDocumentClick(event: MouseEvent) {
    if (details?.open && !details.contains(event.target as Node)) {
      details.open = false;
    }
  }
</script>

<svelte:window onclick={onDocumentClick} />

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<!-- Escape-to-close is an a11y enhancement; the handler lives on <details> so it
     catches Escape from the radios inside the panel, not just from <summary>. -->
<details class="appearance" bind:this={details} onkeydown={onKeydown}>
  <summary>Appearance</summary>
  <div class="appearance__panel">
    <fieldset>
      <legend>Theme</legend>
      {#each THEMES as t}
        <label>
          <input
            type="radio"
            name="theme"
            value={t.id}
            checked={theme === t.id}
            onchange={() => chooseTheme(t.id)}
          />
          {t.label}
        </label>
      {/each}
    </fieldset>

    <fieldset>
      <legend>Text size</legend>
      {#each TEXT_SIZES as s}
        <label>
          <input
            type="radio"
            name="text"
            value={s.id}
            checked={text === s.id}
            onchange={() => chooseText(s.id)}
          />
          {s.label}
        </label>
      {/each}
    </fieldset>
  </div>
</details>
