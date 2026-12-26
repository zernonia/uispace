// Generated from registry/loader/loader.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator in 130-odd styles: dots, bars, rings, spinners, morphing shapes, Apple-style and text loaders. Pure CSS, announced once by its label.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createLoader, type LoaderVariant } from '@uispace/core/loader'

export interface LoaderProps {
  variant?: LoaderVariant
  label?: string
  text?: string
  size?: 'sm' | 'md' | 'lg'

  /** Added to the root element's classes. */
  class?: string
}

export function Loader(props: LoaderProps) {
  const controller = createLoader({
    variant: props.variant,
    label: props.label,
    text: props.text,
    size: props.size,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.variant, (value) => controller.setVariant(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.size, (value) => controller.setSize(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'loader', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span role="status" data-slot="loader" data-us="" ref={root} data-size={state().size} class={props.class}>
      <span data-slot="loader-art" aria-hidden="true" data-loader={state().variant} style={{ '--n': state().count }}>
        <For each={state().parts} keyed={(p: any) => p.i}>
          {(p$: () => any) => (
            <i style={{ '--i': p$().i }}>{p$().t}</i>
          )}
        </For>
      </span>
      <span data-slot="loader-label">{state().label}</span>
    </span>
  )
}
