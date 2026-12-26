'use client'
// Generated from registry/logos-cycle/logos-cycle.spec.mjs: edit the spec, then run `pnpm generate`.
// A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createLogosCycle, type Logo } from '@uispace/core/blocks/logos-cycle'

export interface LogosCycleProps {
  heading?: string
  logos: Logo[]
  visible?: number

  /** Added to the root element's classes. */
  className?: string
}

export function LogosCycle(props: LogosCycleProps) {
  const [controller] = useState(() => createLogosCycle({ heading: props.heading, logos: props.logos, visible: props.visible }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setLogos(props.logos), [controller, props.logos])
  useEffect(() => controller.setVisible(props.visible), [controller, props.visible])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'logos-cycle', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="logos-cycle" data-block="" data-us="" ref={root} className={props.className}>
      <p data-slot="logos-cycle-title">{state.heading}</p>
      <ul data-slot="logos-cycle-grid">
        {state.cells.map((c) => (
          <li key={c.key} data-slot="logos-cycle-cell">
            {c.src ? (
              <img data-slot="logo-image" draggable="false" decoding="async" src={c.src} alt={c.name} />
            ) : (
              <span data-slot="logo-mark">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d={c.mark}></path></svg>
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
