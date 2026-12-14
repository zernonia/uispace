// Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
// A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSheet } from '@uispace/core/sheet'

export interface SheetProps {
  snaps?: number[]
  snap?: number
  onSnapChange?: (event: { snap: number }) => void
  children?: JSX.Element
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
    <div data-slot="sheet" ref={root} data-snap={state().snap}>
      <div data-slot="sheet-backdrop"></div>
      <div data-slot="sheet-panel" role="dialog" aria-modal="false" aria-label="Sheet">
        <div data-slot="sheet-handle" aria-hidden="true"></div>
        <div data-slot="sheet-content" data-sheet-scroll="">{props.children}</div>
      </div>
    </div>
  )
}
