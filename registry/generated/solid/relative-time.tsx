// Generated from registry/relative-time/relative-time.spec.mjs: edit the spec, then run `pnpm generate`.
// "3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createRelativeTime } from '@uiverse/core/relative-time'

export interface RelativeTimeProps {
  date: string | number | Date
  locale?: string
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
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <time data-slot="relative-time" ref={root} datetime={state().iso} title={state().title}>{state().text}</time>
  )
}
