// Generated from registry/relative-time/relative-time.spec.mjs: edit the spec, then run `pnpm generate`.
// "3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createRelativeTime } from '@uispace/core/relative-time'

export interface RelativeTimeProps {
  date: string | number | Date
  locale?: string

  /** Added to the root element's classes. */
  class?: string
}

export function RelativeTime(props: RelativeTimeProps) {
  const controller = createRelativeTime({
    date: props.date,
    locale: props.locale,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['time']

  createEffect(() => props.date, (value) => controller.setDate(value))
  createEffect(() => props.locale, (value) => controller.setLocale(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'relative-time', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <time data-slot="relative-time" data-us="" ref={root} datetime={state().iso} title={state().title} class={props.class}>{state().text}</time>
  )
}
