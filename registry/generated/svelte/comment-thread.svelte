<script lang="ts">
  // Generated from registry/comment-thread/comment-thread.spec.mjs: edit the spec, then run `pnpm generate`.
  // A comment thread with avatars, likes that pop and count up, and replies that unfold under their comment.
  import { onMount, untrack } from 'svelte'
  import { createCommentThread, type ThreadComment } from '@uispace/core/comment-thread'

  let { comments, onlike, class: className }: {
    comments: ThreadComment[]
    onlike?: (event: { id: string; liked: boolean }) => void
    class?: string
  } = $props()

  const controller = createCommentThread({
    comments: untrack(() => comments),
    onLike: (event) => onlike?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setComments(comments))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'comment-thread', controller: controller, agent: {'actions':{'toggle':'Unfold or fold the replies under a comment: pass its id.','like':'Like or unlike a comment: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<ul data-slot="comment-thread" data-us="" bind:this={root} class={className}>
  {#each view.comments as c (c.id)}
    <li data-slot="comment-thread-item" style:--i={c.i}>
      <article data-slot="comment-thread-comment">
        <span data-slot="comment-thread-avatar" aria-hidden="true" style:--hue={c.hue}>
          {#if c.avatar}
            <img data-slot="comment-thread-photo" alt="" draggable="false" decoding="async" src={c.avatar} />
          {/if}
          {c.initials}
        </span>
        <div data-slot="comment-thread-body">
          <p data-slot="comment-thread-meta"><b>{c.author}</b><time>{c.time}</time></p>
          <p data-slot="comment-thread-text">{c.text}</p>
          <div data-slot="comment-thread-actions">
            <button type="button" data-slot="comment-thread-like" aria-pressed={c.liked ? 'true' : 'false'} onclick={() => controller.like(c.id)}><span aria-hidden="true">♥</span>{c.likes}</button>
            {#if c.hasReplies}
              <button type="button" data-slot="comment-thread-toggle" aria-expanded={c.open ? 'true' : 'false'} onclick={() => controller.toggle(c.id)}>{c.toggleLabel}</button>
            {/if}
          </div>
        </div>
      </article>
      {#if c.open}
        <ul data-slot="comment-thread-replies">
          {#each c.replies as r (r.id)}
            <li data-slot="comment-thread-item" style:--i={r.i}>
              <article data-slot="comment-thread-comment">
                <span data-slot="comment-thread-avatar" aria-hidden="true" style:--hue={r.hue}>
                  {#if r.avatar}
                    <img data-slot="comment-thread-photo" alt="" draggable="false" decoding="async" src={r.avatar} />
                  {/if}
                  {r.initials}
                </span>
                <div data-slot="comment-thread-body">
                  <p data-slot="comment-thread-meta"><b>{r.author}</b><time>{r.time}</time></p>
                  <p data-slot="comment-thread-text">{r.text}</p>
                  <div data-slot="comment-thread-actions">
                    <button type="button" data-slot="comment-thread-like" aria-pressed={r.liked ? 'true' : 'false'} onclick={() => controller.like(r.id)}><span aria-hidden="true">♥</span>{r.likes}</button>
                  </div>
                </div>
              </article>
            </li>
          {/each}
        </ul>
      {/if}
    </li>
  {/each}
</ul>
