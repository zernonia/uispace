// Generated from registry/hero-notes/hero-notes.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero for people who find things out: a table of scattered notes that sorts itself into findings, and scatters again when asked.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroNotes, type FieldNote, type Finding } from '@uispace/core/blocks/hero-notes'

export interface HeroNotesProps {
  heading: string
  subheading?: string
  primary?: string
  secondary?: string
  notes: FieldNote[]
  findings: Finding[]
  sort?: string
  scatter?: string
  onAction?: (event: { action: 'primary' | 'secondary' }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroNotes(props: HeroNotesProps) {
  const controller = createHeroNotes({
    heading: props.heading,
    subheading: props.subheading,
    primary: props.primary,
    secondary: props.secondary,
    notes: props.notes,
    findings: props.findings,
    sort: props.sort,
    scatter: props.scatter,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  createEffect(() => props.notes, (value) => controller.setNotes(value))
  createEffect(() => props.findings, (value) => controller.setFindings(value))
  createEffect(() => props.sort, (value) => controller.setSort(value))
  createEffect(() => props.scatter, (value) => controller.setScatter(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-notes', controller: controller, agent: {'actions':{'toggle':'Sort the notes into findings, or scatter them again.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-notes" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-notes-layout">
        <div data-slot="hero-notes-copy">
          <h1>{state().heading}</h1>
          <Show when={state().subheading}>
            <p data-slot="hero-notes-subheading">{state().subheading}</p>
          </Show>
          <div data-slot="hero-notes-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state().primary}</button>
            <Show when={state().secondary}>
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state().secondary}</button>
            </Show>
          </div>
        </div>
        <div data-slot="hero-notes-stage">
          <div data-slot="hero-notes-table" data-sorted={state().sorted ? '' : undefined} style={{ '--cols': state().cols, '--rows': state().rows }}>
            <For each={state().findings} keyed={(f: any) => f.id}>
              {(f$: () => any) => (
                <h2 data-slot="hero-notes-finding" style={{ '--i': f$().i }}>{f$().title}</h2>
              )}
            </For>
            <ul>
              <For each={state().notes} keyed={(n: any) => n.id}>
                {(n$: () => any) => (
                  <li data-slot="hero-notes-note" style={{ '--g': n$().g, '--i': n$().i, '--x': n$().x, '--y': n$().y, '--turn': n$().turn }}>
                    <p>{n$().text}</p>
                    <Show when={n$().who}>
                      <small>{n$().who}</small>
                    </Show>
                  </li>
                )}
              </For>
            </ul>
          </div>
          <button type="button" data-slot="button" data-variant="outline" aria-pressed={state().sorted ? 'true' : 'false'} onClick={() => controller.toggle()}>{state().button}</button>
        </div>
      </div>
    </section>
  )
}
