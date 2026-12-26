// Generated from registry/org-chart/org-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Who reports to whom. Teams fold and unfold from the person who leads them; drag to look around, zoom, and walk it with the arrow keys.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createOrgChart, type OrgPerson } from '@uispace/core/org-chart'

export interface OrgChartProps {
  people: OrgPerson[]
  picked?: string
  label?: string
  onPick?: (event: { person: OrgPerson }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function OrgChart(props: OrgChartProps) {
  const controller = createOrgChart({
    people: props.people,
    picked: props.picked,
    label: props.label,
    onPick: (event) => props.onPick?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.people, (value) => controller.setPeople(value))
  createEffect(() => props.picked, (value) => controller.setPicked(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'org-chart', controller: controller, agent: {'actions':{'find':'Unfold down to a person and bring them to the middle: pass their id.','fold':'Fold or unfold a person’s team: pass their id.','pick':'Pick a person: pass their id.','zoom':'Closer or further: pass 1 or -1.','fit':'Show the whole chart.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="org-chart" role="group" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <div data-slot="org-chart-view" data-grabbing={state().grabbing ? '' : undefined}>
        <div data-slot="org-chart-sheet" style={{ '--w': state().w, '--h': state().h }}>
          <svg data-slot="org-chart-lines" aria-hidden="true">
            <For each={state().lines} keyed={(l: any) => l.id}>
              {(l$: () => any) => (
                <path d={l$().d} data-lit={l$().lit ? '' : undefined}></path>
              )}
            </For>
          </svg>
          <For each={state().cards} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <div data-slot="org-chart-card" data-id={c$().id} data-picked={c$().picked ? '' : undefined} data-chain={c$().chain ? '' : undefined} style={{ '--c': c$().color, '--x': c$().x, '--y': c$().y }}>
                <button type="button" data-slot="org-chart-press" aria-label={c$().aria} aria-pressed={c$().picked ? 'true' : 'false'} onClick={() => controller.pick(c$().id)}>
                  <Show when={c$().image} fallback={<i>{c$().initials}</i>}>
                    <img alt="" draggable="false" decoding="async" src={c$().image} />
                  </Show>
                  <span><b>{c$().name}</b><small>{c$().role}</small></span>
                </button>
                <Show when={c$().team}>
                  <button type="button" data-slot="org-chart-fold" aria-label={c$().foldLabel} aria-expanded={c$().open ? 'true' : 'false'} onClick={() => controller.fold(c$().id)}>
                    <span>{c$().count}</span>
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.500 3.500 3.500-3.500"></path></svg>
                  </button>
                </Show>
              </div>
            )}
          </For>
        </div>
      </div>
      <div data-slot="org-chart-tools" role="toolbar" aria-label="Zoom">
        <button type="button" data-slot="org-chart-tool" aria-label="Further away" onClick={() => controller.zoom(-1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path></svg>
        </button>
        <span data-slot="org-chart-percent" aria-live="polite">{state().percent}</span>
        <button type="button" data-slot="org-chart-tool" aria-label="Closer" onClick={() => controller.zoom(1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8h9"></path><path d="M8 3.500v9"></path></svg>
        </button>
        <button type="button" data-slot="org-chart-tool" aria-label="Show everyone" onClick={() => controller.fit()}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2.500 6V3.500a1 1 0 0 1 1-1H6"></path>
            <path d="M10 2.500h2.500a1 1 0 0 1 1 1V6"></path>
            <path d="M13.500 10v2.500a1 1 0 0 1-1 1H10"></path>
            <path d="M6 13.500H3.500a1 1 0 0 1-1-1V10"></path>
          </svg>
        </button>
      </div>
    </section>
  )
}
