<script lang="ts">
  import { onMount } from 'svelte';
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
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<!-- Escape-to-close is an a11y enhancement; the handler lives on <details> so it
     catches Escape from the radios inside the panel, not just from <summary>. -->
<details class="appearance" bind:this={details} onkeydown={onKeydown}>
  <summary>Appearance</summary>
  <div class="appearance__panel" role="group" aria-label="Appearance settings">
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
