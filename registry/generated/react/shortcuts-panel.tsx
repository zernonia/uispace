'use client'
// Generated from registry/shortcuts-panel/shortcuts-panel.spec.mjs: edit the spec, then run `pnpm generate`.
// Keyboard shortcuts, searchable, with a macOS / Windows switch that rewrites the keys.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createShortcutsPanel, type ShortcutGroup } from '@uispace/core/blocks/shortcuts-panel'
import { Kbd } from './kbd'
import { ToggleGroup } from './toggle-group'
import { ShortcutList } from './shortcut-list'

export interface ShortcutsPanelProps {
  heading?: string
  subheading?: string
  groups: ShortcutGroup[]
  platform?: 'mac' | 'windows'
  onPlatformChange?: (event: { platform: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ShortcutsPanel(props: ShortcutsPanelProps) {
  const [controller] = useState(() => createShortcutsPanel({ heading: props.heading, subheading: props.subheading, groups: props.groups, platform: props.platform }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPlatformChange: props.onPlatformChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setGroups(props.groups), [controller, props.groups])
  useEffect(() => controller.setPlatform(props.platform), [controller, props.platform])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'shortcuts-panel', controller: controller, agent: {'actions':{'platform':'Show the keys for a platform: pass [\'mac\'] or [\'windows\'].'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="shortcuts-panel" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="shortcuts-panel-bar">
        <p>{'Open this anytime with '}<Kbd keys={state.hint} /></p>
        <ToggleGroup items={state.platforms} value={state.value} onValueChange={($event) => controller.platform($event.value)} />
      </div>
      <ShortcutList placeholder="Search shortcuts" groups={state.groups} />
      <p data-slot="block-note">{state.count}</p>
    </section>
  )
}
