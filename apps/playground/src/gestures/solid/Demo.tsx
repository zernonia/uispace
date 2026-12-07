import { createSignal, For, Show, onSettled, flush } from 'solid-js'
import { bindSwipeDeck, type DeckController } from '@uiverse/core/gestures'
import { bindSheet, type SheetController } from '@uiverse/core/gestures'
import { bindDragDismiss } from '@uiverse/core/gestures'
import { createLayoutGroup, type LayoutGroup } from '@uiverse/core/layout'
import { deckCards, sheetRows, photos, snapLabels, SNAPS } from '../data'

export default function Demo() {
  const [cards, setCards] = createSignal([...deckCards])
  const [history, setHistory] = createSignal<typeof deckCards>([])
  const [selected, setSelected] = createSignal<string | null>(null)
  const [snap, setSnap] = createSignal(0)
  let deckEl!: HTMLDivElement, sheetEl!: HTMLDivElement, backdropEl!: HTMLDivElement, behindEl!: HTMLDivElement, lbEl!: HTMLElement
  let deck: DeckController, sheet: SheetController, group: LayoutGroup, unbindPhoto: (() => void) | undefined

  onSettled(() => {
    deck = bindSwipeDeck(deckEl, { onSwipe: (id) => {
      const c = cards().find((x) => x.id === id)!
      setHistory([...history(), c]); setCards(cards().filter((x) => x.id !== id))
    } })
    sheet = bindSheet(sheetEl, { snaps: SNAPS, backdrop: backdropEl, behind: behindEl, onSnap: setSnap })
    group = createLayoutGroup(lbEl, () => flush())
    return () => { deck?.destroy(); sheet?.destroy(); group?.destroy(); unbindPhoto?.() }
  })

  const undo = () => { const h = history(); const c = h[h.length - 1]; if (!c) return; setHistory(h.slice(0, -1)); setCards([c, ...cards()]) }
  const photo = () => photos.find((p) => p.id === selected())!
  const open = async (id: string) => {
    await group.run(() => setSelected(id))
    unbindPhoto = bindDragDismiss(lbEl.querySelector('.lb-photo')!, { backdrop: lbEl.querySelector('.lb-backdrop'), onDismiss: close })
  }
  const close = () => { unbindPhoto?.(); unbindPhoto = undefined; group.run(() => setSelected(null)) }

  return (
    <div class="demos">
      <section class="panel">
        <h3>Swipe deck</h3>
        <div ref={deckEl} class="deck">
          <For each={cards()}>{(c) => (
            <article class="dcard" data-card data-id={c.id} style={{ background: c.color }}>
              <span class="stamp like">Like</span><span class="stamp nope">Nope</span>
              <strong>{c.title}</strong><small>{c.sub}</small>
            </article>
          )}</For>
          <Show when={!cards().length}><p class="empty">That’s every trip.</p></Show>
        </div>
        <div class="row">
          <button onClick={() => deck.fling(-1)}>Nope</button>
          <button disabled={!history().length} onClick={undo}>Undo</button>
          <button onClick={() => deck.fling(1)}>Like</button>
        </div>
      </section>

      <section class="panel">
        <h3>Bottom sheet</h3>
        <div class="phone">
          <div ref={behindEl} class="behind"><b>Trips</b><i /><i /><i /><i /><i /></div>
          <div ref={backdropEl} class="sheet-backdrop" />
          <div ref={sheetEl} class="sheet">
            <div class="grip" />
            <strong>Kyoto, 6 nights</strong><small>Drag, flick or pull past the ends</small>
            <ul data-sheet-scroll class="sheet-list"><For each={sheetRows}>{(r) => <li>{r}</li>}</For></ul>
          </div>
        </div>
        <div class="row">
          <For each={snapLabels} keyed={false}>{(l, i) => <button aria-pressed={snap() === i} onClick={() => sheet.snapTo(i)}>{l()}</button>}</For>
        </div>
      </section>

      <section ref={lbEl} class="panel lb">
        <h3>Lightbox</h3>
        <div class="grid">
          <For each={photos}>{(p) => (
            <div class="tile-slot">
              <Show when={selected() !== p.id}>
                <button class="tile" data-layout-id={p.id} style={{ background: p.color }} aria-label={p.title} onClick={() => open(p.id)} />
              </Show>
            </div>
          )}</For>
        </div>
        <Show when={selected()}>
          <div class="lb-backdrop" onClick={close} />
          <div class="lb-photo" data-layout-id={selected()!} style={{ background: photo().color }}><span>{photo().title}</span></div>
        </Show>
      </section>
    </div>
  )
}
