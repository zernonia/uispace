/** @jsxImportSource react */
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'

export interface StepperProps {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  label: string
  /** Show the − and + buttons. On unless you say no. */
  buttons?: boolean
  onChange?: (value: number) => void
}

export function Stepper(props: StepperProps) {
  const { value, defaultValue = 0, min = 0, max = 10, step = 1, label, buttons = true } = props
  const [inner, setInner] = useState(defaultValue)
  const shown = value ?? inner
  const now = useRef({ shown, min, max, onChange: props.onChange })
  now.current = { shown, min, max, onChange: props.onChange }
  const timer = useRef(0)

  const go = (to: number) => {
    const { shown, min, max, onChange } = now.current
    const next = Math.min(max, Math.max(min, to))
    if (next === shown) return
    setInner(next)
    onChange?.(next)
  }
  const stop = () => window.clearTimeout(timer.current)
  const hold = (by: number) => {
    stop()
    go(now.current.shown + by)
    const again = () => { go(now.current.shown + by); timer.current = window.setTimeout(again, 60) }
    timer.current = window.setTimeout(again, 400)
  }
  useEffect(() => stop, [])

  const keys = (e: KeyboardEvent) => {
    const to = { ArrowUp: shown + step, ArrowRight: shown + step, ArrowDown: shown - step, ArrowLeft: shown - step, PageUp: shown + step * 10, PageDown: shown - step * 10, Home: min, End: max }[e.key]
    if (to === undefined) return
    e.preventDefault()
    go(to)
  }
  const press = (by: number) => ({
    type: 'button' as const, tabIndex: -1,
    'aria-disabled': by < 0 ? shown <= min : shown >= max,
    onPointerDown: () => hold(by), onPointerUp: stop, onPointerLeave: stop, onPointerCancel: stop,
    onClick: (e: { detail: number }) => { if (e.detail === 0) go(now.current.shown + by) },
  })
  return (
    <div className="stepper">
      {buttons && <button {...press(-step)} aria-label={`Less, ${label}`}>−</button>}
      <span role="spinbutton" tabIndex={0} aria-label={label} aria-valuenow={shown} aria-valuemin={min} aria-valuemax={max} onKeyDown={keys}>{shown}</span>
      {buttons && <button {...press(step)} aria-label={`More, ${label}`}>+</button>}
    </div>
  )
}

export function mount(el: HTMLElement, props: any) {
  const root = createRoot(el)
  const draw = (p: any) => flushSync(() => root.render(<Stepper {...p} />))
  draw(props)
  return { set: draw, remove: () => root.unmount() }
}
