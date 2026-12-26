'use client'
// Generated from registry/resource-library/resource-library.spec.mjs: edit the spec, then run `pnpm generate`.
// Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards go and the new ones rise in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createResourceLibrary, type Resource } from '@uispace/core/blocks/resource-library'

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'

export interface ResourceLibraryProps {
  heading: string
  subheading?: string
  resources: Resource[]
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ResourceLibrary(props: ResourceLibraryProps) {
  const [controller] = useState(() => createResourceLibrary({ heading: props.heading, subheading: props.subheading, resources: props.resources }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setResources(props.resources), [controller, props.resources])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'resource-library', controller: controller, agent: {'actions':{'tab':'Switch the kind of resource: pass the tab id.','open':'Open a resource: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="resource-library" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      <Tabs data-part="resource-library-root" value={state.tabPick} onValueChange={($value: any) => controller.tab($value)}>
        <TabsList data-part="resource-library-tabs" aria-label="Kind" style={{ '--n': state.count } as CSSProperties}>
          {state.tabs.map((t) => (
            <TabsTab key={t.id} value={t.id}>{t.label}</TabsTab>
          ))}
          <TabsIndicator></TabsIndicator>
        </TabsList>
        <TabsPanel data-part="resource-library-panel" value={state.tabPick}>
          <ul data-slot="resource-library-grid">
            {state.cards.map((r) => (
              <li key={r.key} data-slot="resource-library-card" data-kind={r.kindId} style={{ '--hue': r.hue, '--i': r.i } as CSSProperties}>
                <div data-slot="resource-library-art" aria-hidden="true">
                  {r.image ? (
                    <img data-slot="resource-library-image" alt="" draggable="false" decoding="async" src={r.image} />
                  ) : null}
                  <i></i>
                </div>
                <small>{r.kind}{' · '}{r.meta}</small>
                <h3>
                  <button type="button" onClick={() => controller.open(r.id)}>{r.title}</button>
                </h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </TabsPanel>
      </Tabs>
    </section>
  )
}
