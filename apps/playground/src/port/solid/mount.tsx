/** @jsxImportSource @solidjs/web */
import { createSignal, onCleanup, Show } from 'solid-js'
import { render } from '@solidjs/web'
import { clamp, holding, keyed } from '../stepper-core'

export interface StepperProps {
  value?: number; defaultValue?: number; min?: number; max?: number; step?: number; label: string
  /** Show the − and + buttons. On unless you say no. */
  buttons?: boolean
  onChange?: (value: number) => void
}
export function Stepper(props: StepperProps) {
  // Solid 2's merge() lets a prop that is there but undefined win over the default: so each default is read in place.
  const min = () => props.min ?? 0, max = () => props.max ?? 10, step = () => props.step ?? 1, buttons = () => props.buttons ?? true
  const [inner, setInner] = createSignal(props.defaultValue ?? 0)
  const shown = () => props.value ?? inner()
  const go = (to: number) => {
    const next = clamp(to, { min: min(), max: max() })
    if (next === shown()) return
    setInner(next)
    props.onChange?.(next)
  }
  const less = holding(() => go(shown() - step())), more = holding(() => go(shown() + step()))
  onCleanup(() => { less.stop(); more.stop() })
  const keys = (e: KeyboardEvent) => {
    const to = keyed(e.key, { shown: shown(), min: min(), max: max(), step: step() })
    if (to === undefined) return
    e.preventDefault()
    go(to)
  }
  return (
    <div class="stepper">
      <Show when={buttons()}><button type="button" tabindex="-1" aria-label={`Less, ${props.label}`} aria-disabled={shown() <= min() ? 'true' : 'false'} onPointerDown={less.start} onPointerUp={less.stop} onPointerLeave={less.stop} onPointerCancel={less.stop} onClick={(e) => e.detail === 0 && go(shown() - step())}>−</button></Show>
      <span role="spinbutton" tabindex="0" aria-label={props.label} aria-valuenow={shown()} aria-valuemin={min()} aria-valuemax={max()} onKeyDown={keys}>{shown()}</span>
      <Show when={buttons()}><button type="button" tabindex="-1" aria-label={`More, ${props.label}`} aria-disabled={shown() >= max() ? 'true' : 'false'} onPointerDown={more.start} onPointerUp={more.stop} onPointerLeave={more.stop} onPointerCancel={more.stop} onClick={(e) => e.detail === 0 && go(shown() + step())}>+</button></Show>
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
