// Generated from registry/announcement/announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// A pill that links to news ("New · Page templates are here →"), with a light running across it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createAnnouncement } from '@uispace/core/announcement'

export interface AnnouncementProps {
  href?: string

  tag?: JSX.Element
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Announcement(props: AnnouncementProps) {
  const controller = createAnnouncement({
    href: props.href,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['a']

  createEffect(() => props.href, (value) => controller.setHref(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'announcement', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <a data-slot="announcement" data-us="" ref={root} href={state().href ?? '#'} class={props.class}>
      <span data-slot="announcement-tag">{props.tag}</span>
      <span data-slot="announcement-title">{props.children}</span>
      <span data-slot="announcement-arrow" aria-hidden="true">→</span>
    </a>
  )
}
