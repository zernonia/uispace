// Generated from registry/number-ticker/number-ticker.spec.mjs: edit the spec, then run `pnpm generate`.
// A number whose digits roll to their new value on a spring, place by place.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createNumberTicker } from '@uispace/core/number-ticker'

export interface NumberTickerProps {
  value: number
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function NumberTicker(props: NumberTickerProps) {
  const controller = createNumberTicker({
    value: props.value,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'number-ticker', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="number-ticker" role="img" data-us="" ref={root} aria-label={state().label} class={props.class}>
      <For each={state().chars} keyed={(char: any) => char.key}>
        {(char$: () => any) => (
          <span data-slot="number-ticker-char" aria-hidden="true" data-digit={char$().digit} style={{ '--digit': char$().digit ?? 0 }}>
            <Show when={char$().digit !== null} fallback={<>
              {char$().char}
            </>}>
              <span data-slot="number-ticker-reel">
                <For each={state().reel} keyed={(n: any) => n}>
                  {(n$: () => any) => (
                    <span>{n$()}</span>
                  )}
                </For>
              </span>
            </Show>
          </span>
        )}
      </For>
    </span>
  )
}
