/** @jsxImportSource react */
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Motion, Presence } from '@uiverse/react'
import { createLayoutGroup, type LayoutGroup } from '@uiverse/core/layout'
import { cards, notesFactory, basics, noteMotion } from '../../shared/data'
const { make: makeNote, initial: initialNotes } = notesFactory()

export default function Demo() {
  const [rotated, setRotated] = useState(false)
  const [replay, setReplay] = useState(0)
  const [notes, setNotes] = useState(initialNotes)
  const [selected, setSelected] = useState<string | null>(null)
  const root = useRef<HTMLElement>(null)
  const group = useRef<LayoutGroup>()

  useEffect(() => {
    group.current = createLayoutGroup(root.current!, () => {})
    return () => group.current?.destroy()
  }, [])
  // flushSync makes React's DOM update synchronous, so the layout group needs no flush.
  const pick = (id: string | null) => group.current!.run(() => flushSync(() => setSelected(id)))
  const card = cards.find((c) => c.id === selected)

  return (
    <div className="col">
      <section className="panel">
        <h3>Gestures and springs</h3>
        <div className="stage"><Motion key={replay} className="blob" {...basics(rotated)} /></div>
        <div className="row">
          <button onClick={() => setRotated(!rotated)}>Rotate</button>
          <button onClick={() => setReplay(replay + 1)}>Replay</button>
        </div>
      </section>

      <section className="panel">
        <h3>Exit animations</h3>
        <ul className="notes">
          <Presence>
            {notes.map((n) => (
              <Motion key={n.id} as="li" className="note" {...noteMotion}>
                <span>{n.text}</span>
                <button className="x" aria-label="Dismiss" onClick={() => setNotes((l) => l.filter((m) => m.id !== n.id))}>×</button>
              </Motion>
            ))}
          </Presence>
        </ul>
        <div className="row"><button onClick={() => setNotes((l) => [makeNote(), ...l])}>Add notification</button></div>
      </section>

      <section ref={root} className="panel shared">
        <h3>Shared layout</h3>
        <div className="cards">
          {cards.map((c) => (
            <div key={c.id} className="slot">
              {selected !== c.id && (
                <button className="card" data-layout-id={c.id} style={{ background: c.color }} onClick={() => pick(c.id)}>{c.title}</button>
              )}
            </div>
          ))}
        </div>
        {card && (
          <div className="sheet" data-layout-id={card.id} style={{ background: card.color }}>
            <strong>{card.title}</strong>
            <small>{card.tag}</small>
            <p>{card.body}</p>
            <button className="close" onClick={() => pick(null)}>Close</button>
          </div>
        )}
      </section>
    </div>
  )
}
