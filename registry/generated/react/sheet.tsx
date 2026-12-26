'use client'
// Generated from registry/sheet/sheet.spec.mjs: edit the spec, then run `pnpm generate`.
// A bottom sheet with snap points: drag or flick it between them, it rubber-bands past the ends, and its content scrolls only once it is fully open. Its handle is a button for the keyboard, Escape closes it and focus moves in and back.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createSheet } from '@uispace/core/sheet'

export interface SheetProps {
  snaps?: number[]
  snap?: number
  onSnapChange?: (event: { snap: number }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Sheet(props: SheetProps) {
  const [controller] = useState(() => createSheet({ snaps: props.snaps, snap: props.snap }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSnapChange: props.onSnapChange })
  })
  useEffect(() => controller.setSnaps(props.snaps), [controller, props.snaps])
  useEffect(() => controller.setSnap(props.snap), [controller, props.snap])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sheet', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="sheet" data-us="" ref={root} data-snap={state.snap} className={props.className}>
      <div data-slot="sheet-backdrop"></div>
      <div data-slot="sheet-panel" role="dialog" aria-modal="false" aria-label="Sheet">
        <button type="button" data-slot="sheet-handle" aria-label="Resize sheet" aria-keyshortcuts="ArrowUp ArrowDown Home End"></button>
        <div data-slot="sheet-content" data-sheet-scroll="">{props.children}</div>
      </div>
    </div>
  )
}
