'use client'
// Generated from registry/features-alternating/features-alternating.spec.mjs: edit the spec, then run `pnpm generate`.
// Features in rows that swap sides, words on one side and a picture or a chart on the other, each row sliding in from its own side.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesAlternating, type FeatureRow } from '@uispace/core/blocks/features-alternating'

export interface FeaturesAlternatingProps {
  heading?: string
  items: FeatureRow[]

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesAlternating(props: FeaturesAlternatingProps) {
  const [controller] = useState(() => createFeaturesAlternating({ heading: props.heading, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-alternating', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-alternating" data-block="" data-us="" ref={root} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2></header>
      ) : null}
      <div data-slot="features-alternating-list">
        {state.rows.map((r) => (
          <article key={r.id} data-slot="features-alternating-row" data-id={r.id} data-flip={r.flip ? '' : undefined} data-visible={r.visible ? '' : undefined}>
            <div data-slot="features-alternating-copy">
              {r.eyebrow ? (
                <p data-slot="features-alternating-eyebrow">{r.eyebrow}</p>
              ) : null}
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <ul>
                {r.points.map((p) => (
                  <li key={p.id}>{p.text}</li>
                ))}
              </ul>
            </div>
            {r.image ? (
              <img data-slot="features-alternating-image" draggable="false" decoding="async" src={r.image} alt={r.alt} />
            ) : (
              <div data-slot="features-alternating-art" aria-hidden="true">
                <div data-slot="features-alternating-bars">
                  {r.bars.map((b) => (
                    <span key={b.id} style={{ '--h': b.h, '--i': b.i } as CSSProperties}></span>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
