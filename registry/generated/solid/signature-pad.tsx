// Generated from registry/signature-pad/signature-pad.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.
import { createSignal, onSettled, Show } from 'solid-js'
import { createSignaturePad } from '@uispace/core/signature-pad'

export interface SignaturePadProps {

  onChange?: (event: { empty: boolean; dataUrl: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SignaturePad(props: SignaturePadProps) {
  const controller = createSignaturePad({

    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'signature-pad', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','clear':'Clear the signature.','toDataURL':'Read the signature as a PNG data URL.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="signature-pad" data-us="" ref={root} data-empty-pad={state().empty ? '' : undefined} class={props.class}>
      <div data-slot="signature-pad-surface" role="img" aria-label={state().empty ? 'Signature, empty' : 'Signature'}>
        <canvas data-slot="signature-pad-canvas" aria-hidden="true"></canvas>
      </div>
      <Show when={state().empty}>
        <span data-slot="signature-pad-hint" aria-hidden="true">Sign here</span>
      </Show>
      <span data-slot="signature-pad-line" aria-hidden="true"></span>
      <div data-slot="signature-pad-actions">
        <button type="button" data-slot="signature-pad-undo" disabled={state().empty} onClick={() => controller.undo()}>Undo</button>
        <button type="button" data-slot="signature-pad-clear" disabled={state().empty} onClick={() => controller.clear()}>Clear</button>
      </div>
    </div>
  )
}
