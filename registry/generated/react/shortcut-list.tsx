'use client'
// Generated from registry/shortcut-list/shortcut-list.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut sheet in groups, filtered as you type with the matching words marked.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createShortcutList, type ShortcutGroup } from '@uispace/core/shortcut-list'

export interface ShortcutListProps {
  groups: ShortcutGroup[]
  placeholder?: string

  /** Added to the root element's classes. */
  className?: string
}

export function ShortcutList(props: ShortcutListProps) {
  const [controller] = useState(() => createShortcutList({ groups: props.groups, placeholder: props.placeholder }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setGroups(props.groups), [controller, props.groups])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'shortcut-list', controller: controller, agent: {'actions':{'search':'Filter the shortcuts: pass the search text.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="shortcut-list" data-us="" ref={root} className={props.className}>
      <input type="search" data-slot="shortcut-list-search" placeholder={state.placeholder} aria-label={state.placeholder} />
      {state.groups.map((g) => (
        <section key={g.id} data-slot="shortcut-list-group">
          <h3>{g.label}</h3>
          <ul>
            {g.items.map((it) => (
              <li key={it.id} data-slot="shortcut-list-item" style={{ '--i': it.i } as CSSProperties}>
                <span>{it.before}<mark>{it.hit}</mark>{it.after}</span>
                <span data-slot="shortcut-list-keys">
                  {it.keys.map((k) => (
                    <kbd key={k.id} data-slot="kbd">{k.k}</kbd>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {state.none ? (
        <p data-slot="shortcut-list-empty">No shortcut matches “{state.q}”.</p>
      ) : null}
    </div>
  )
}
