// Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
// A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open. Its handle is a button for the keyboard, Escape closes it and focus moves in and back.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSheet } from '@uispace/core/sheet'

export interface SheetProps {
  snaps?: number[]
  snap?: number
  onSnapChange?: (event: { snap: number }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Sheet(props: SheetProps) {
  const controller = createSheet({
    snaps: props.snaps,
    snap: props.snap,
    onSnapChange: (event) => props.onSnapChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.snaps, (value) => controller.setSnaps(value))
  createEffect(() => props.snap, (value) => controller.setSnap(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sheet', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="sheet" data-us="" ref={root} data-snap={state().snap} class={props.class}>
      <div data-slot="sheet-backdrop"></div>
      <div data-slot="sheet-panel" role="dialog" aria-modal="false" aria-label="Sheet">
        <button type="button" data-slot="sheet-handle" aria-label="Resize sheet" aria-keyshortcuts="ArrowUp ArrowDown Home End"></button>
        <div data-slot="sheet-content" data-sheet-scroll="">{props.children}</div>
      </div>
    </div>
  )
}
