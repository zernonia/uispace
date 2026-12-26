'use client'
// Generated from registry/features-bento/features-bento.spec.mjs: edit the spec, then run `pnpm generate`.
// A bento grid of feature tiles in different sizes that rise in one after another as the section comes into view.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesBento, type BentoTile } from '@uispace/core/blocks/features-bento'

export interface FeaturesBentoProps {
  title: string
  subtitle?: string
  items: BentoTile[]

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesBento(props: FeaturesBentoProps) {
  const [controller] = useState(() => createFeaturesBento({ title: props.title, subtitle: props.subtitle, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-bento', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-bento" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <header data-slot="block-head"><h2>{state.title}</h2><p>{state.subtitle}</p></header>
      <div data-slot="features-bento-grid">
        {state.items.map((t) => (
          <article key={t.id} data-slot="features-bento-tile" data-size={t.size} style={{ '--i': t.index } as CSSProperties}>
            {t.stat ? (
              <strong data-slot="features-bento-stat">{t.stat}</strong>
            ) : null}
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
