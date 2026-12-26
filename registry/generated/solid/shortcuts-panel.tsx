// Generated from registry/shortcuts-panel/shortcuts-panel.spec.mjs: edit the spec, then run `pnpm generate`.
// Keyboard shortcuts, searchable, with a macOS / Windows switch that rewrites the keys.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function ShortcutsPanel(props: ShortcutsPanelProps) {
  const controller = createShortcutsPanel({
    heading: props.heading,
    subheading: props.subheading,
    groups: props.groups,
    platform: props.platform,
    onPlatformChange: (event) => props.onPlatformChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.groups, (value) => controller.setGroups(value))
  createEffect(() => props.platform, (value) => controller.setPlatform(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shortcuts-panel', controller: controller, agent: {'actions':{'platform':'Show the keys for a platform: pass [\'mac\'] or [\'windows\'].'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="shortcuts-panel" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="shortcuts-panel-bar">
        <p>{'Open this anytime with '}<Kbd keys={state().hint} /></p>
        <ToggleGroup items={state().platforms} value={state().value} onValueChange={($event) => controller.platform($event.value)} />
      </div>
      <ShortcutList placeholder="Search shortcuts" groups={state().groups} />
      <p data-slot="block-note">{state().count}</p>
    </section>
  )
}
