'use client'
// Generated from registry/features-scroll/features-scroll.spec.mjs: edit the spec, then run `pnpm generate`.
// Features told as you scroll: steps pass on one side while a sticky panel on the other cross-fades to the one in the middle of the screen.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFeaturesScroll, type ScrollFeature } from '@uispace/core/blocks/features-scroll'

export interface FeaturesScrollProps {
  heading: string
  subheading?: string
  items: ScrollFeature[]

  /** Added to the root element's classes. */
  className?: string
}

export function FeaturesScroll(props: FeaturesScrollProps) {
  const [controller] = useState(() => createFeaturesScroll({ heading: props.heading, subheading: props.subheading, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'features-scroll', controller: controller, agent: {'actions':{'show':'Show one step in the sticky panel by its index.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="features-scroll" data-block="" data-us="" ref={root} className={props.className}>
      <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      <div data-slot="features-scroll-body">
        <ol data-slot="features-scroll-steps">
          {state.items.map((it) => (
            <li key={it.id} data-slot="features-scroll-step" data-index={it.i} data-active={it.on ? '' : undefined}>
              <button type="button" aria-current={it.on ? 'step' : undefined} onClick={() => controller.show(it.i)}><span>{it.n}</span><b>{it.title}</b></button>
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
        <div data-slot="features-scroll-sticky">
          <div data-slot="features-scroll-panel" aria-hidden="true">
            {state.items.map((it) => (
              <div key={it.id} data-slot="features-scroll-scene" data-active={it.on ? '' : undefined} style={{ '--hue': it.hue } as CSSProperties}>
                {it.image ? (
                  <img alt="" draggable="false" decoding="async" src={it.image} />
                ) : null}
                {it.plain ? (
                  <i></i>
                ) : null}
                {it.plain ? (
                  <i></i>
                ) : null}
                {it.plain ? (
                  <i></i>
                ) : null}
                {it.stat ? (
                  <b>{it.stat}</b>
                ) : null}
                {it.plain ? (
                  <span>{it.title}</span>
                ) : null}
                <ul>
                  {it.lines.map((x) => (
                    <li key={x.id} data-tone={x.tone} style={{ '--j': x.j } as CSSProperties}>
                      <span>{x.label}</span>
                      {x.meta ? (
                        <small>{x.meta}</small>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <span data-slot="features-scroll-progress" style={{ '--p': state.progress } as CSSProperties}></span>
          </div>
        </div>
      </div>
    </section>
  )
}
