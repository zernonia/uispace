// Generated from registry/inbox-split/inbox-split.spec.mjs: edit the spec, then run `pnpm generate`.
// A mail client in two panes: stars pop, archiving folds a message away, and on a narrow screen the message slides over the list.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createInboxSplit, type Mail } from '@uispace/core/blocks/inbox-split'

export interface InboxSplitProps {
  mails: Mail[]
  onArchive?: (event: { id: string }) => void
  onReply?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function InboxSplit(props: InboxSplitProps) {
  const controller = createInboxSplit({
    mails: props.mails,
    onArchive: (event) => props.onArchive?.(event),
    onReply: (event) => props.onReply?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.mails, (value) => controller.setMails(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'inbox-split', controller: controller, agent: {'actions':{'open':'Open a message: pass its id.','back':'Go back to the list (narrow screens).','star':'Star or unstar a message: pass its id.','archive':'Archive a message: pass its id.','reply':'Start a reply to a message: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="inbox-split" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="inbox-split-app" data-shown={state().shown ? '' : undefined}>
        <div data-slot="inbox-split-list">
          <header><h2>Inbox</h2><small>{state().unread}{' unread'}</small></header>
          <ul>
            <For each={state().mails} keyed={(m: any) => m.id}>
              {(m$: () => any) => (
                <li data-slot="inbox-split-item" data-on={m$().on ? '' : undefined} data-unread={m$().unread ? '' : undefined} style={{ '--i': m$().i, '--hue': m$().hue }}>
                  <button type="button" data-slot="inbox-split-open" aria-current={m$().on ? 'true' : undefined} onClick={() => controller.open(m$().id)}>
                    <span data-slot="inbox-split-avatar" aria-hidden="true">
                      <Show when={m$().avatar}>
                        <img data-slot="inbox-split-image" alt="" draggable="false" decoding="async" src={m$().avatar} />
                      </Show>
                      {m$().initials}
                    </span>
                    <span data-slot="inbox-split-text">
                      <span><b>{m$().from}</b><small>{m$().time}</small></span>
                      <span data-slot="inbox-split-subject">{m$().subject}</span>
                      <small>{m$().preview}</small>
                    </span>
                  </button>
                  <button type="button" data-slot="inbox-split-star" aria-pressed={m$().starred ? 'true' : 'false'} aria-label={m$().starLabel} onClick={() => controller.star(m$().id)}></button>
                </li>
              )}
            </For>
          </ul>
          <Show when={state().empty}>
            <p data-slot="inbox-split-zero">Inbox zero. Nice.</p>
          </Show>
        </div>
        <div data-slot="inbox-split-pane" aria-live="polite">
          <For each={state().open} keyed={(o: any) => o.id}>
            {(o$: () => any) => (
              <article data-slot="inbox-split-message" style={{ '--hue': o$().hue }}>
                <div data-slot="inbox-split-tools">
                  <button type="button" data-slot="inbox-split-back" onClick={() => controller.back()}>← Inbox</button>
                  <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.archive(o$().id)}>Archive</button>
                  <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.reply(o$().id)}>Reply</button>
                </div>
                <h3>
                  {o$().subject}
                  <Show when={o$().label}>
                    <em>{o$().label}</em>
                  </Show>
                </h3>
                <p data-slot="inbox-split-from">
                  <span data-slot="inbox-split-avatar" aria-hidden="true">
                    <Show when={o$().avatar}>
                      <img data-slot="inbox-split-image" alt="" draggable="false" decoding="async" src={o$().avatar} />
                    </Show>
                    {o$().initials}
                  </span>
                  <span><b>{o$().from}</b><small>{o$().email}</small></span>
                  <small>{o$().time}</small>
                </p>
                <div data-slot="inbox-split-body">
                  <For each={o$().paragraphs} keyed={(t: any) => t.id}>
                    {(t$: () => any) => (
                      <p>{t$().t}</p>
                    )}
                  </For>
                </div>
              </article>
            )}
          </For>
        </div>
      </div>
    </section>
  )
}
