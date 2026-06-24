<script lang="ts">
    import type { PageProps } from "./$types";
    import RatingMeter from "$lib/components/RatingMeter.svelte";
    import { RATING_ORDER, RATINGS } from "$lib/accessibility-rating";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>Home | Darkade</title>
</svelte:head>

<section class="hero">
    <p class="eyebrow">Blind-accessible gaming</p>
    <h1>Games you can actually play.</h1>
    <p class="lead">
        Darkade tracks which games work with a screen reader — and how well — so you can
        spend your time playing, not testing.
    </p>

    <div class="legend">
        <h2>How to read a rating</h2>
        <ul>
            {#each RATING_ORDER as rating}
                <li>
                    <RatingMeter {rating} />
                    <span class="meaning">{RATINGS[rating].meaning}</span>
                </li>
            {/each}
        </ul>
    </div>
</section>

<section aria-labelledby="games-heading">
    <h2 id="games-heading">Games</h2>

    {#if data.games.length === 0}
        <p>No games yet — check back soon.</p>
    {:else}
        <ul class="card-grid">
            {#each data.games as game}
                <li class="game-card">
                    <h3><a href={"/game/" + game.slug}>{game.title}</a></h3>
                    <RatingMeter rating={game.accessibilityRating} />
                    <p>{game.description}</p>
                </li>
            {/each}
        </ul>
    {/if}
</section>
