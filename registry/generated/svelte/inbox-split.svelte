<script lang="ts">
  // Generated from registry/inbox-split/inbox-split.spec.mjs: edit the spec, then run `pnpm generate`.
  // A mail client in two panes: stars pop, archiving folds a message away, and on a narrow screen the message slides over the list.
  import { onMount, untrack } from 'svelte'
  import { createInboxSplit, type Mail } from '@uispace/core/blocks/inbox-split'

  let { mails, onarchive, onreply, class: className }: {
    mails: Mail[]
    onarchive?: (event: { id: string }) => void
    onreply?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createInboxSplit({
    mails: untrack(() => mails),
    onArchive: (event) => onarchive?.(event),
    onReply: (event) => onreply?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setMails(mails))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'inbox-split', controller: controller, agent: {'actions':{'open':'Open a message: pass its id.','back':'Go back to the list (narrow screens).','star':'Star or unstar a message: pass its id.','archive':'Archive a message: pass its id.','reply':'Start a reply to a message: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="inbox-split" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="inbox-split-app" data-shown={view.shown ? '' : undefined}>
    <div data-slot="inbox-split-list">
      <header><h2>Inbox</h2><small>{view.unread} unread</small></header>
      <ul>
        {#each view.mails as m (m.id)}
          <li data-slot="inbox-split-item" data-on={m.on ? '' : undefined} data-unread={m.unread ? '' : undefined} style:--i={m.i} style:--hue={m.hue}>
            <button type="button" data-slot="inbox-split-open" aria-current={m.on ? 'true' : undefined} onclick={() => controller.open(m.id)}>
              <span data-slot="inbox-split-avatar" aria-hidden="true">
                {#if m.avatar}
                  <img data-slot="inbox-split-image" alt="" draggable="false" decoding="async" src={m.avatar} />
                {/if}
                {m.initials}
              </span>
              <span data-slot="inbox-split-text">
                <span><b>{m.from}</b><small>{m.time}</small></span>
                <span data-slot="inbox-split-subject">{m.subject}</span>
                <small>{m.preview}</small>
              </span>
            </button>
            <button type="button" data-slot="inbox-split-star" aria-pressed={m.starred ? 'true' : 'false'} aria-label={m.starLabel} onclick={() => controller.star(m.id)}></button>
          </li>
        {/each}
      </ul>
      {#if view.empty}
        <p data-slot="inbox-split-zero">Inbox zero. Nice.</p>
      {/if}
    </div>
    <div data-slot="inbox-split-pane" aria-live="polite">
      {#each view.open as o (o.id)}
        <article data-slot="inbox-split-message" style:--hue={o.hue}>
          <div data-slot="inbox-split-tools">
            <button type="button" data-slot="inbox-split-back" onclick={() => controller.back()}>← Inbox</button>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" onclick={() => controller.archive(o.id)}>Archive</button>
            <button type="button" data-slot="button" data-variant="solid" data-size="sm" onclick={() => controller.reply(o.id)}>Reply</button>
          </div>
          <h3>
            {o.subject}
            {#if o.label}
              <em>{o.label}</em>
            {/if}
          </h3>
          <p data-slot="inbox-split-from">
            <span data-slot="inbox-split-avatar" aria-hidden="true">
              {#if o.avatar}
                <img data-slot="inbox-split-image" alt="" draggable="false" decoding="async" src={o.avatar} />
              {/if}
              {o.initials}
            </span>
            <span><b>{o.from}</b><small>{o.email}</small></span>
            <small>{o.time}</small>
          </p>
          <div data-slot="inbox-split-body">
            {#each o.paragraphs as t (t.id)}
              <p>{t.t}</p>
            {/each}
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>
