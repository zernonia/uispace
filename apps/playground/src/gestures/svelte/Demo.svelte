<script lang="ts">
  import { onMount, tick } from 'svelte'
  import { bindSwipeDeck, type DeckController } from '@uiverse/core/gestures'
  import { bindSheet, type SheetController } from '@uiverse/core/gestures'
  import { bindDragDismiss } from '@uiverse/core/gestures'
  import { createLayoutGroup, type LayoutGroup } from '@uiverse/core/layout'
  import { deckCards, sheetRows, photos, snapLabels, SNAPS } from '../data'

  let cards = $state([...deckCards])
  let history = $state<typeof deckCards>([])
  let selected = $state<string | null>(null)
  let snap = $state(0)
  let deckEl: HTMLElement, sheetEl: HTMLElement, backdropEl: HTMLElement, behindEl: HTMLElement, lbEl: HTMLElement
  let deck: DeckController, sheet: SheetController, group: LayoutGroup, unbindPhoto: (() => void) | undefined

  onMount(() => {
    deck = bindSwipeDeck(deckEl, { onSwipe: (id) => {
      const i = cards.findIndex((c) => c.id === id)
      history.push(cards[i]); cards.splice(i, 1)
    } })
    sheet = bindSheet(sheetEl, { snaps: SNAPS, backdrop: backdropEl, behind: behindEl, onSnap: (i) => (snap = i) })
    group = createLayoutGroup(lbEl, tick)
    return () => { deck.destroy(); sheet.destroy(); group.destroy(); unbindPhoto?.() }
  })

  const undo = () => { const c = history.pop(); if (c) cards.unshift(c) }
  const photo = $derived(photos.find((p) => p.id === selected))
  const open = async (id: string) => {
    await group.run(() => (selected = id))
    unbindPhoto = bindDragDismiss(lbEl.querySelector('.lb-photo')!, { backdrop: lbEl.querySelector('.lb-backdrop'), onDismiss: close })
  }
  const close = () => { unbindPhoto?.(); unbindPhoto = undefined; group.run(() => (selected = null)) }
</script>

<div class="demos">
  <section class="panel">
    <h3>Swipe deck</h3>
    <div bind:this={deckEl} class="deck">
      {#each cards as c (c.id)}
        <article class="dcard" data-card data-id={c.id} style:background={c.color}>
          <span class="stamp like">Like</span><span class="stamp nope">Nope</span>
          <strong>{c.title}</strong><small>{c.sub}</small>
        </article>
      {/each}
      {#if !cards.length}<p class="empty">That’s every trip.</p>{/if}
    </div>
    <div class="row">
      <button onclick={() => deck.fling(-1)}>Nope</button>
      <button disabled={!history.length} onclick={undo}>Undo</button>
      <button onclick={() => deck.fling(1)}>Like</button>
    </div>
  </section>

  <section class="panel">
    <h3>Bottom sheet</h3>
    <div class="phone">
      <div bind:this={behindEl} class="behind"><b>Trips</b>{#each [1, 2, 3, 4, 5] as n (n)}<i></i>{/each}</div>
      <div bind:this={backdropEl} class="sheet-backdrop"></div>
      <div bind:this={sheetEl} class="sheet">
        <div class="grip"></div>
        <strong>Kyoto, 6 nights</strong><small>Drag, flick or pull past the ends</small>
        <ul data-sheet-scroll class="sheet-list">{#each sheetRows as r (r)}<li>{r}</li>{/each}</ul>
      </div>
    </div>
    <div class="row">
      {#each snapLabels as l, i (l)}<button aria-pressed={snap === i} onclick={() => sheet.snapTo(i)}>{l}</button>{/each}
    </div>
  </section>

  <section bind:this={lbEl} class="panel lb">
    <h3>Lightbox</h3>
    <div class="grid">
      {#each photos as p (p.id)}
        <div class="tile-slot">
          {#if selected !== p.id}
            <button class="tile" data-layout-id={p.id} style:background={p.color} aria-label={p.title} onclick={() => open(p.id)}></button>
          {/if}
        </div>
      {/each}
    </div>
    {#if selected && photo}
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <div class="lb-backdrop" onclick={close}></div>
      <div class="lb-photo" data-layout-id={selected} style:background={photo.color}><span>{photo.title}</span></div>
    {/if}
  </section>
</div>
