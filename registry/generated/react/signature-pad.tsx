'use client'
// Generated from registry/signature-pad/signature-pad.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createSignaturePad } from '@uispace/core/signature-pad'

export interface SignaturePadProps {

  onChange?: (event: { empty: boolean; dataUrl: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SignaturePad(props: SignaturePadProps) {
  const [controller] = useState(() => createSignaturePad({  }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })

  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'signature-pad', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','clear':'Clear the signature.','toDataURL':'Read the signature as a PNG data URL.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="signature-pad" data-us="" ref={root} data-empty-pad={state.empty ? '' : undefined} className={props.className}>
      <div data-slot="signature-pad-surface" role="img" aria-label={state.empty ? 'Signature, empty' : 'Signature'}>
        <canvas data-slot="signature-pad-canvas" aria-hidden="true"></canvas>
      </div>
      {state.empty ? (
        <span data-slot="signature-pad-hint" aria-hidden="true">Sign here</span>
      ) : null}
      <span data-slot="signature-pad-line" aria-hidden="true"></span>
      <div data-slot="signature-pad-actions">
        <button type="button" data-slot="signature-pad-undo" disabled={state.empty} onClick={() => controller.undo()}>Undo</button>
        <button type="button" data-slot="signature-pad-clear" disabled={state.empty} onClick={() => controller.clear()}>Clear</button>
      </div>
    </div>
  )
}
