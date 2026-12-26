// Generated from registry/features-compare/features-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// You against the usual way: a two-column comparison whose ticks and crosses land row by row, with a switch for only the rows that differ.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFeaturesCompare, type CompareRow } from '@uispace/core/blocks/features-compare'

export interface FeaturesCompareProps {
  heading: string
  subheading?: string
  us?: string
  them?: string
  rows: CompareRow[]

  /** Added to the root element's classes. */
  class?: string
}

export function FeaturesCompare(props: FeaturesCompareProps) {
  const controller = createFeaturesCompare({
    heading: props.heading,
    subheading: props.subheading,
    us: props.us,
    them: props.them,
    rows: props.rows,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.us, (value) => controller.setUs(value))
  createEffect(() => props.them, (value) => controller.setThem(value))
  createEffect(() => props.rows, (value) => controller.setRows(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-compare', controller: controller, agent: {'actions':{'toggle':'Show only the rows that differ, or every row again.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="features-compare" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      <div data-slot="features-compare-card">
        <div data-slot="features-compare-bar">
          <label data-slot="features-compare-switch">
            <button type="button" role="switch" aria-label="Only differences" aria-checked={state().diff ? 'true' : 'false'} onClick={() => controller.toggle()}><i></i></button>
            Only differences
          </label>
        </div>
        <div data-slot="features-compare-head">
          <span>Feature</span>
          <b data-slot="features-compare-us">{state().us}</b>
          <b>{state().them}</b>
        </div>
        <ul>
          <For each={state().rows} keyed={(r: any) => r.id}>
            {(r$: () => any) => (
              <li data-slot="features-compare-row" style={{ '--i': r$().i }}>
                <span>{r$().label}</span>
                <span data-slot="features-compare-mark" role="img" data-yes={r$().us.yes ? '' : undefined} data-no={r$().us.no ? '' : undefined} aria-label={r$().us.label}>{r$().us.text}</span>
                <span data-slot="features-compare-mark" role="img" data-yes={r$().them.yes ? '' : undefined} data-no={r$().them.no ? '' : undefined} aria-label={r$().them.label}>{r$().them.text}</span>
              </li>
            )}
          </For>
        </ul>
        <Show when={state().hidden}>
          <p data-slot="features-compare-note">{state().hidden}{' rows are the same for both.'}</p>
        </Show>
      </div>
    </section>
  )
}
