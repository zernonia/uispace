import { createSignal, For, Show, onMount, onCleanup } from 'solid-js'
import { Motion, Presence } from '@uiverse/solid'
import { createLayoutGroup, type LayoutGroup } from '@uiverse/core/layout'
import { cards, notesFactory, basics, noteMotion } from '../../shared/data'
const { make: makeNote, initial: initialNotes } = notesFactory()

export default function Demo() {
  const [rotated, setRotated] = createSignal(false)
  const [replay, setReplay] = createSignal(0)
  const [notes, setNotes] = createSignal(initialNotes())
  const [selected, setSelected] = createSignal<string | null>(null)
  let root!: HTMLElement
  let group: LayoutGroup

  onMount(() => { group = createLayoutGroup(root, () => Promise.resolve()) })
  onCleanup(() => group?.destroy())

  const card = () => cards.find((c) => c.id === selected())!

  return (
    <div class="col">
      <section class="panel">
        <h3>Gestures and springs</h3>
        <div class="stage">
          <Show when={replay() + 1} keyed>
            {(_run) => <Motion class="blob" {...basics(false)} animate={basics(rotated()).animate} />}
          </Show>
        </div>
        <div class="row">
          <button onClick={() => setRotated(!rotated())}>Rotate</button>
          <button onClick={() => setReplay(replay() + 1)}>Replay</button>
        </div>
      </section>

      <section class="panel">
        <h3>Exit animations</h3>
        <ul class="notes">
          <Presence>
            <For each={notes()}>
              {(n) => (
                <Motion as="li" class="note" {...noteMotion}>
                  <span>{n.text}</span>
                  <button class="x" aria-label="Dismiss" onClick={() => setNotes(notes().filter((m) => m.id !== n.id))}>×</button>
                </Motion>
              )}
            </For>
          </Presence>
        </ul>
        <div class="row"><button onClick={() => setNotes([makeNote(), ...notes()])}>Add notification</button></div>
      </section>

      <section ref={root} class="panel shared">
        <h3>Shared layout</h3>
        <div class="cards">
          <For each={cards}>
            {(c) => (
              <div class="slot">
                <Show when={selected() !== c.id}>
                  <button class="card" data-layout-id={c.id} style={{ background: c.color }} onClick={() => group.run(() => setSelected(c.id))}>{c.title}</button>
                </Show>
              </div>
            )}
          </For>
        </div>
        <Show when={selected()}>
          <div class="sheet" data-layout-id={selected()!} style={{ background: card().color }}>
            <strong>{card().title}</strong>
            <small>{card().tag}</small>
            <p>{card().body}</p>
            <button class="close" onClick={() => group.run(() => setSelected(null))}>Close</button>
          </div>
        </Show>
      </section>
    </div>
  )
}
