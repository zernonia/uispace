// Generated from registry/banner-announcement/banner-announcement.spec.mjs: edit the spec, then run `pnpm generate`.
// An announcement bar for the top of a page: a tag with a sheen, a line and a link; closing it folds the bar away.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createBannerAnnouncement } from '@uispace/core/blocks/banner-announcement'

export interface BannerAnnouncementProps {
  tag?: string
  text: string
  link?: string
  persistent?: boolean
  onAction?: (event: { link: string }) => void
  onDismiss?: (event: { text: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function BannerAnnouncement(props: BannerAnnouncementProps) {
  const controller = createBannerAnnouncement({
    tag: props.tag,
    text: props.text,
    link: props.link,
    persistent: props.persistent,
    onAction: (event) => props.onAction?.(event),
    onDismiss: (event) => props.onDismiss?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.tag, (value) => controller.setTag(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.link, (value) => controller.setLink(value))
  createEffect(() => props.persistent, (value) => controller.setPersistent(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'banner-announcement', controller: controller, agent: {'actions':{'act':'Follow the banner’s link.','dismiss':'Close the banner.','show':'Bring a closed banner back.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="banner-announcement" data-block="" aria-label="Announcement" data-us="" ref={root} data-closing={state().closing ? '' : undefined} data-closed={state().closed ? '' : undefined} class={props.class}>
      <Show when={!state().closed}>
        <div data-slot="banner-announcement-fold">
          <div data-slot="banner-announcement-bar">
            <Show when={state().tag}>
              <span data-slot="banner-announcement-tag">{state().tag}</span>
            </Show>
            <p>{state().text}</p>
            <Show when={state().link}>
              <button type="button" data-slot="banner-announcement-link" onClick={() => controller.act()}>{state().link}<span aria-hidden="true">{' →'}</span></button>
            </Show>
            <Show when={!state().persistent}>
              <button type="button" data-slot="banner-announcement-close" aria-label="Dismiss announcement" onClick={() => controller.dismiss()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>
              </button>
            </Show>
          </div>
        </div>
      </Show>
      <Show when={state().closed}>
        <p data-slot="banner-announcement-gone" role="status">
          {'Announcement dismissed. '}
          <button type="button" onClick={() => controller.show()}>Show it again</button>
        </p>
      </Show>
    </section>
  )
}
