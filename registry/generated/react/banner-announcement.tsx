'use client'
// Generated from registry/banner-announcement/banner-announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// An announcement bar for the top of a page: a tag with a sheen, a line and a link; closing it folds the bar away.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createBannerAnnouncement } from '@uispace/core/blocks/banner-announcement'

export interface BannerAnnouncementProps {
  tag?: string
  text: string
  link?: string
  persistent?: boolean
  onAction?: (event: { link: string }) => void
  onDismiss?: (event: { text: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function BannerAnnouncement(props: BannerAnnouncementProps) {
  const [controller] = useState(() => createBannerAnnouncement({ tag: props.tag, text: props.text, link: props.link, persistent: props.persistent }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction, onDismiss: props.onDismiss })
  })
  useEffect(() => controller.setTag(props.tag), [controller, props.tag])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setLink(props.link), [controller, props.link])
  useEffect(() => controller.setPersistent(props.persistent), [controller, props.persistent])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'banner-announcement', controller: controller, agent: {'actions':{'act':'Follow the banner’s link.','dismiss':'Close the banner.','show':'Bring a closed banner back.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="banner-announcement" data-block="" aria-label="Announcement" data-us="" ref={root} data-closing={state.closing ? '' : undefined} data-closed={state.closed ? '' : undefined} className={props.className}>
      {!state.closed ? (
        <div data-slot="banner-announcement-fold">
          <div data-slot="banner-announcement-bar">
            {state.tag ? (
              <span data-slot="banner-announcement-tag">{state.tag}</span>
            ) : null}
            <p>{state.text}</p>
            {state.link ? (
              <button type="button" data-slot="banner-announcement-link" onClick={() => controller.act()}>{state.link}<span aria-hidden="true">{' →'}</span></button>
            ) : null}
            {!state.persistent ? (
              <button type="button" data-slot="banner-announcement-close" aria-label="Dismiss announcement" onClick={() => controller.dismiss()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
      {state.closed ? (
        <p data-slot="banner-announcement-gone" role="status">
          {'Announcement dismissed. '}
          <button type="button" onClick={() => controller.show()}>Show it again</button>
        </p>
      ) : null}
    </section>
  )
}
