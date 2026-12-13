/** @jsxImportSource react */
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { bindSwipeDeck, type DeckController } from '@uispace/core/gestures'
import { bindSheet, type SheetController } from '@uispace/core/gestures'
import { bindDragDismiss } from '@uispace/core/gestures'
import { createLayoutGroup, type LayoutGroup } from '@uispace/core/layout'
import { deckCards, sheetRows, photos, snapLabels, SNAPS } from '../data'

export default function Demo() {
  const [cards, setCards] = useState([...deckCards])
  const [history, setHistory] = useState<typeof deckCards>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [snap, setSnap] = useState(0)
  const deckEl = useRef<HTMLDivElement>(null), sheetEl = useRef<HTMLDivElement>(null), backdropEl = useRef<HTMLDivElement>(null), behindEl = useRef<HTMLDivElement>(null), lbEl = useRef<HTMLElement>(null)
  const deck = useRef<DeckController>(), sheet = useRef<SheetController>(), group = useRef<LayoutGroup>(), unbindPhoto = useRef<() => void>()

  useEffect(() => {
    deck.current = bindSwipeDeck(deckEl.current!, { onSwipe: (id) => {
      setCards((cs) => {
        const c = cs.find((x) => x.id === id)!
        setHistory((h) => [...h, c])
        return cs.filter((x) => x.id !== id)
      })
    } })
    sheet.current = bindSheet(sheetEl.current!, { snaps: SNAPS, backdrop: backdropEl.current, behind: behindEl.current, onSnap: setSnap })
    group.current = createLayoutGroup(lbEl.current!, () => {})
    return () => { deck.current?.destroy(); sheet.current?.destroy(); group.current?.destroy(); unbindPhoto.current?.() }
  }, [])

  const undo = () => { const c = history[history.length - 1]; if (!c) return; setHistory(history.slice(0, -1)); setCards([c, ...cards]) }
  const photo = photos.find((p) => p.id === selected)
  // flushSync makes React's DOM update synchronous, so the layout group needs no flush.
  const close = () => { unbindPhoto.current?.(); unbindPhoto.current = undefined; group.current!.run(() => flushSync(() => setSelected(null))) }
  const open = async (id: string) => {
    await group.current!.run(() => flushSync(() => setSelected(id)))
    unbindPhoto.current = bindDragDismiss(lbEl.current!.querySelector('.lb-photo')!, { backdrop: lbEl.current!.querySelector('.lb-backdrop'), onDismiss: close })
  }

  return (
    <div className="demos">
      <section className="panel">
        <h3>Swipe deck</h3>
        <div ref={deckEl} className="deck">
          {cards.map((c) => (
            <article key={c.id} className="dcard" data-card="" data-id={c.id} style={{ background: c.color }}>
              <span className="stamp like">Like</span><span className="stamp nope">Nope</span>
              <strong>{c.title}</strong><small>{c.sub}</small>
            </article>
          ))}
          {!cards.length && <p className="empty">That’s every trip.</p>}
        </div>
        <div className="row">
          <button onClick={() => deck.current!.fling(-1)}>Nope</button>
          <button disabled={!history.length} onClick={undo}>Undo</button>
          <button onClick={() => deck.current!.fling(1)}>Like</button>
        </div>
      </section>

      <section className="panel">
        <h3>Bottom sheet</h3>
        <div className="phone">
          <div ref={behindEl} className="behind"><b>Trips</b><i /><i /><i /><i /><i /></div>
          <div ref={backdropEl} className="sheet-backdrop" />
          <div ref={sheetEl} className="sheet">
            <div className="grip" />
            <strong>Kyoto, 6 nights</strong><small>Drag, flick or pull past the ends</small>
            <ul data-sheet-scroll="" className="sheet-list">{sheetRows.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </div>
        <div className="row">
          {snapLabels.map((l, i) => <button key={l} aria-pressed={snap === i} onClick={() => sheet.current!.snapTo(i)}>{l}</button>)}
        </div>
      </section>

      <section ref={lbEl} className="panel lb">
        <h3>Lightbox</h3>
        <div className="grid">
          {photos.map((p) => (
            <div key={p.id} className="tile-slot">
              {selected !== p.id && <button className="tile" data-layout-id={p.id} style={{ background: p.color }} aria-label={p.title} onClick={() => open(p.id)} />}
            </div>
          ))}
        </div>
        {photo && <>
          <div className="lb-backdrop" onClick={close} />
          <div className="lb-photo" data-layout-id={photo.id} style={{ background: photo.color }}><span>{photo.title}</span></div>
        </>}
      </section>
    </div>
  )
}
