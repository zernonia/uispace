// Generated from registry/resource-library/resource-library.spec.mjs: edit the spec, then run `pnpm generate`.
// Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards go and the new ones rise in.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createResourceLibrary, type Resource } from '@uispace/core/blocks/resource-library'

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/solid/tabs'

export interface ResourceLibraryProps {
  heading: string
  subheading?: string
  resources: Resource[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ResourceLibrary(props: ResourceLibraryProps) {
  const controller = createResourceLibrary({
    heading: props.heading,
    subheading: props.subheading,
    resources: props.resources,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.resources, (value) => controller.setResources(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'resource-library', controller: controller, agent: {'actions':{'tab':'Switch the kind of resource: pass the tab id.','open':'Open a resource: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="resource-library" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      <Tabs data-part="resource-library-root" value={state().tabPick} onValueChange={($value: any) => controller.tab($value)}>
        <TabsList data-part="resource-library-tabs" aria-label="Kind" style={{ '--n': state().count }}>
          <For each={state().tabs} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <TabsTab value={t$().id}>{t$().label}</TabsTab>
            )}
          </For>
          <TabsIndicator></TabsIndicator>
        </TabsList>
        <TabsPanel data-part="resource-library-panel" value={state().tabPick}>
          <ul data-slot="resource-library-grid">
            <For each={state().cards} keyed={(r: any) => r.key}>
              {(r$: () => any) => (
                <li data-slot="resource-library-card" data-kind={r$().kindId} style={{ '--hue': r$().hue, '--i': r$().i }}>
                  <div data-slot="resource-library-art" aria-hidden="true">
                    <Show when={r$().image}>
                      <img data-slot="resource-library-image" alt="" draggable="false" decoding="async" src={r$().image} />
                    </Show>
                    <i></i>
                  </div>
                  <small>{r$().kind}{' · '}{r$().meta}</small>
                  <h3>
                    <button type="button" onClick={() => controller.open(r$().id)}>{r$().title}</button>
                  </h3>
                  <p>{r$().text}</p>
                </li>
              )}
            </For>
          </ul>
        </TabsPanel>
      </Tabs>
    </section>
  )
}
