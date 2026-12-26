'use client'
// Generated from registry/announcement/announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill that links to news ("New · Page templates are here →"), with a light running across it.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createAnnouncement } from '@uispace/core/announcement'

export interface AnnouncementProps {
  href?: string

  tag?: ReactNode
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Announcement(props: AnnouncementProps) {
  const [controller] = useState(() => createAnnouncement({ href: props.href }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['a']>(null)

  useEffect(() => controller.setHref(props.href), [controller, props.href])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'announcement', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <a data-slot="announcement" data-us="" ref={root} href={state.href ?? '#'} className={props.className}>
      <span data-slot="announcement-tag">{props.tag}</span>
      <span data-slot="announcement-title">{props.children}</span>
      <span data-slot="announcement-arrow" aria-hidden="true">→</span>
    </a>
  )
}
