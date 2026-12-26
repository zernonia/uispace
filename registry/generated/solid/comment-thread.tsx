// Generated from registry/comment-thread/comment-thread.spec.mjs: edit the spec, then run `pnpm generate`.
// A comment thread with avatars, likes that pop and count up, and replies that unfold under their comment.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCommentThread, type ThreadComment } from '@uispace/core/comment-thread'

export interface CommentThreadProps {
  comments: ThreadComment[]
  onLike?: (event: { id: string; liked: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CommentThread(props: CommentThreadProps) {
  const controller = createCommentThread({
    comments: props.comments,
    onLike: (event) => props.onLike?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['ul']

  createEffect(() => props.comments, (value) => controller.setComments(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'comment-thread', controller: controller, agent: {'actions':{'toggle':'Unfold or fold the replies under a comment: pass its id.','like':'Like or unlike a comment: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <ul data-slot="comment-thread" data-us="" ref={root} class={props.class}>
      <For each={state().comments} keyed={(c: any) => c.id}>
        {(c$: () => any) => (
          <li data-slot="comment-thread-item" style={{ '--i': c$().i }}>
            <article data-slot="comment-thread-comment">
              <span data-slot="comment-thread-avatar" aria-hidden="true" style={{ '--hue': c$().hue }}>
                <Show when={c$().avatar}>
                  <img data-slot="comment-thread-photo" alt="" draggable="false" decoding="async" src={c$().avatar} />
                </Show>
                {c$().initials}
              </span>
              <div data-slot="comment-thread-body">
                <p data-slot="comment-thread-meta"><b>{c$().author}</b><time>{c$().time}</time></p>
                <p data-slot="comment-thread-text">{c$().text}</p>
                <div data-slot="comment-thread-actions">
                  <button type="button" data-slot="comment-thread-like" aria-pressed={c$().liked ? 'true' : 'false'} onClick={() => controller.like(c$().id)}><span aria-hidden="true">♥</span>{c$().likes}</button>
                  <Show when={c$().hasReplies}>
                    <button type="button" data-slot="comment-thread-toggle" aria-expanded={c$().open ? 'true' : 'false'} onClick={() => controller.toggle(c$().id)}>{c$().toggleLabel}</button>
                  </Show>
                </div>
              </div>
            </article>
            <Show when={c$().open}>
              <ul data-slot="comment-thread-replies">
                <For each={c$().replies} keyed={(r: any) => r.id}>
                  {(r$: () => any) => (
                    <li data-slot="comment-thread-item" style={{ '--i': r$().i }}>
                      <article data-slot="comment-thread-comment">
                        <span data-slot="comment-thread-avatar" aria-hidden="true" style={{ '--hue': r$().hue }}>
                          <Show when={r$().avatar}>
                            <img data-slot="comment-thread-photo" alt="" draggable="false" decoding="async" src={r$().avatar} />
                          </Show>
                          {r$().initials}
                        </span>
                        <div data-slot="comment-thread-body">
                          <p data-slot="comment-thread-meta"><b>{r$().author}</b><time>{r$().time}</time></p>
                          <p data-slot="comment-thread-text">{r$().text}</p>
                          <div data-slot="comment-thread-actions">
                            <button type="button" data-slot="comment-thread-like" aria-pressed={r$().liked ? 'true' : 'false'} onClick={() => controller.like(r$().id)}><span aria-hidden="true">♥</span>{r$().likes}</button>
                          </div>
                        </div>
                      </article>
                    </li>
                  )}
                </For>
              </ul>
            </Show>
          </li>
        )}
      </For>
    </ul>
  )
}
