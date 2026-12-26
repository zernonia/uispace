'use client'
// Generated from registry/inbox-split/inbox-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A mail client in two panes: stars pop, archiving folds a message away, and on a narrow screen the message slides over the list.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createInboxSplit, type Mail } from '@uispace/core/blocks/inbox-split'

export interface InboxSplitProps {
  mails: Mail[]
  onArchive?: (event: { id: string }) => void
  onReply?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function InboxSplit(props: InboxSplitProps) {
  const [controller] = useState(() => createInboxSplit({ mails: props.mails }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onArchive: props.onArchive, onReply: props.onReply })
  })
  useEffect(() => controller.setMails(props.mails), [controller, props.mails])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'inbox-split', controller: controller, agent: {'actions':{'open':'Open a message: pass its id.','back':'Go back to the list (narrow screens).','star':'Star or unstar a message: pass its id.','archive':'Archive a message: pass its id.','reply':'Start a reply to a message: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="inbox-split" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="inbox-split-app" data-shown={state.shown ? '' : undefined}>
        <div data-slot="inbox-split-list">
          <header><h2>Inbox</h2><small>{state.unread}{' unread'}</small></header>
          <ul>
            {state.mails.map((m) => (
              <li key={m.id} data-slot="inbox-split-item" data-on={m.on ? '' : undefined} data-unread={m.unread ? '' : undefined} style={{ '--i': m.i, '--hue': m.hue } as CSSProperties}>
                <button type="button" data-slot="inbox-split-open" aria-current={m.on ? 'true' : undefined} onClick={() => controller.open(m.id)}>
                  <span data-slot="inbox-split-avatar" aria-hidden="true">
                    {m.avatar ? (
                      <img data-slot="inbox-split-image" alt="" draggable="false" decoding="async" src={m.avatar} />
                    ) : null}
                    {m.initials}
                  </span>
                  <span data-slot="inbox-split-text">
                    <span><b>{m.from}</b><small>{m.time}</small></span>
                    <span data-slot="inbox-split-subject">{m.subject}</span>
                    <small>{m.preview}</small>
                  </span>
                </button>
                <button type="button" data-slot="inbox-split-star" aria-pressed={m.starred ? 'true' : 'false'} aria-label={m.starLabel} onClick={() => controller.star(m.id)}></button>
              </li>
            ))}
          </ul>
          {state.empty ? (
            <p data-slot="inbox-split-zero">Inbox zero. Nice.</p>
          ) : null}
        </div>
        <div data-slot="inbox-split-pane" aria-live="polite">
          {state.open.map((o) => (
            <article key={o.id} data-slot="inbox-split-message" style={{ '--hue': o.hue } as CSSProperties}>
              <div data-slot="inbox-split-tools">
                <button type="button" data-slot="inbox-split-back" onClick={() => controller.back()}>← Inbox</button>
                <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.archive(o.id)}>Archive</button>
                <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.reply(o.id)}>Reply</button>
              </div>
              <h3>
                {o.subject}
                {o.label ? (
                  <em>{o.label}</em>
                ) : null}
              </h3>
              <p data-slot="inbox-split-from">
                <span data-slot="inbox-split-avatar" aria-hidden="true">
                  {o.avatar ? (
                    <img data-slot="inbox-split-image" alt="" draggable="false" decoding="async" src={o.avatar} />
                  ) : null}
                  {o.initials}
                </span>
                <span><b>{o.from}</b><small>{o.email}</small></span>
                <small>{o.time}</small>
              </p>
              <div data-slot="inbox-split-body">
                {o.paragraphs.map((t) => (
                  <p key={t.id}>{t.t}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
