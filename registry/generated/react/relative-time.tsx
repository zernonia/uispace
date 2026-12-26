'use client'
// Generated from registry/relative-time/relative-time.spec.mjs: edit the spec, then run `pnpm generate`.
// "3 minutes ago" that stays true: it updates only when the wording changes, and the new words slide in.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRelativeTime } from '@uispace/core/relative-time'

export interface RelativeTimeProps {
  date: string | number | Date
  locale?: string

  /** Added to the root element's classes. */
  className?: string
}

export function RelativeTime(props: RelativeTimeProps) {
  const [controller] = useState(() => createRelativeTime({ date: props.date, locale: props.locale }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['time']>(null)

  useEffect(() => controller.setDate(props.date), [controller, props.date])
  useEffect(() => controller.setLocale(props.locale), [controller, props.locale])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'relative-time', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <time data-slot="relative-time" data-us="" ref={root} dateTime={state.iso} title={state.title} className={props.className}>{state.text}</time>
  )
}
