// Generated from registry/limelight-nav/limelight-nav.spec.mjs: edit the spec, then run `pnpm generate`.
// A bar of icon tabs with a lamp over the active one; the lamp and its cone of light glide to whichever you pick.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createLimelightNav, type LimelightItem } from '@uispace/core/limelight-nav'

export interface LimelightNavProps {
  items: LimelightItem[]
  value?: string
  onValueChange?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function LimelightNav(props: LimelightNavProps) {
  const controller = createLimelightNav({
    items: props.items,
    value: props.value,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['nav']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'limelight-nav', controller: controller, agent: {'actions':{'select':'Switch to a tab: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <nav data-slot="limelight-nav" data-us="" ref={root} class={props.class}>
      <span data-slot="limelight-nav-light" aria-hidden="true"></span>
      <For each={state().tabs} keyed={(tab: any) => tab.id}>
        {(tab$: () => any) => (
          <button type="button" data-slot="limelight-nav-tab" data-id={tab$().id} aria-label={tab$().label} aria-current={tab$().active ? 'page' : undefined} onClick={() => controller.select(tab$().id)}>
            <span data-slot="limelight-nav-icon" aria-hidden="true">{tab$().icon}</span>
          </button>
        )}
      </For>
    </nav>
  )
}
