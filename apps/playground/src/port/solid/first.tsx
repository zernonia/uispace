/** @jsxImportSource @solidjs/web */
// The first try: it builds without a complaint, and passes 3 of the 17 checks. Kept for the Port skill's page.
import { createSignal, merge, onCleanup, Show } from 'solid-js'
import { render } from '@solidjs/web'
import { clamp, holding, keyed } from '../stepper-core'

export interface StepperProps {
  value?: number; defaultValue?: number; min?: number; max?: number; step?: number; label: string
  /** Show the − and + buttons. On unless you say no. */
  buttons?: boolean
  onChange?: (value: number) => void
}
export function Stepper(given: StepperProps) {
  const props = merge({ defaultValue: 0, min: 0, max: 10, step: 1, buttons: true }, given)
  const [inner, setInner] = createSignal(props.defaultValue)
  const shown = () => props.value ?? inner()
  const go = (to: number) => {
    const next = clamp(to, props)
    if (next === shown()) return
    setInner(next)
    props.onChange?.(next)
  }
  const less = holding(() => go(shown() - props.step)), more = holding(() => go(shown() + props.step))
  onCleanup(() => { less.stop(); more.stop() })
  const keys = (e: KeyboardEvent) => {
    const to = keyed(e.key, { shown: shown(), min: props.min, max: props.max, step: props.step })
    if (to === undefined) return
    e.preventDefault()
    go(to)
  }
  return (
    <div class="stepper">
      <Show when={props.buttons}><button type="button" tabindex="-1" aria-label={`Less, ${props.label}`} aria-disabled={shown() <= props.min} onPointerDown={less.start} onPointerUp={less.stop} onPointerLeave={less.stop} onPointerCancel={less.stop} onClick={(e) => e.detail === 0 && go(shown() - props.step)}>−</button></Show>
      <span role="spinbutton" tabindex="0" aria-label={props.label} aria-valuenow={shown()} aria-valuemin={props.min} aria-valuemax={props.max} onKeyDown={keys}>{shown()}</span>
      <Show when={props.buttons}><button type="button" tabindex="-1" aria-label={`More, ${props.label}`} aria-disabled={shown() >= props.max} onPointerDown={more.start} onPointerUp={more.stop} onPointerLeave={more.stop} onPointerCancel={more.stop} onClick={(e) => e.detail === 0 && go(shown() + props.step)}>+</button></Show>
    </div>
  )
}
export function mount(el: HTMLElement, first: any) {
  const [p, setP] = createSignal(first)
  const keys = ['value', 'defaultValue', 'min', 'max', 'step', 'label', 'buttons', 'onChange']
  const live = Object.defineProperties({}, Object.fromEntries(keys.map((k) => [k, { enumerable: true, get: () => p()[k] }])))
  const stop = render(() => <Stepper {...(live as any)} />, el)
  return { set: (x: any) => setP(() => x), remove: stop }
}
