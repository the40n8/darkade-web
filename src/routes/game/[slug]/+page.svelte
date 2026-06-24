<script lang="ts">
    import type { PageProps } from "./$types";
    import RatingMeter from "$lib/components/RatingMeter.svelte";
    import { modStatusInfo } from "$lib/mod-status";

    let { data }: PageProps = $props();
</script>

<svelte:head>
    <title>{data.game.title} | Darkade</title>
</svelte:head>

<h1>{data.game.title}</h1>

{#if data.user?.isAdmin}
<p><a href="/admin/manage/game/{data.game.id}">Manage {data.game.title}</a></p>
{/if}

<div class="game-meta">
    <div>
        <span class="field-label">Accessibility</span>
        <RatingMeter rating={data.game.accessibilityRating} size="lg" />
    </div>

    {#if data.platforms.length != 0}
    <div>
        <span class="field-label">Available on</span>
        <ul class="tags">
            {#each data.platforms as platform}
            <li class="tag">{platform.name}</li>
            {/each}
        </ul>
    </div>
    {/if}
</div>

{#if data.mods.length != 0}
<h2>Mods</h2>
<ul>
    {#each data.mods as mod}
    <li><a href={mod.website}>{mod.name}</a> — {modStatusInfo(mod.status).label}</li>
    {/each}
</ul>
{/if}

<h2>Description</h2>
<p>{data.game.description}</p>
