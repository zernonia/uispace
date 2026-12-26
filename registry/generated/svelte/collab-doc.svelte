<script lang="ts">
  // Generated from registry/collab-doc/collab-doc.spec.mjs: edit the spec, then run `pnpm generate`.
  // A shared document: rename it in place (it saves), see who is editing, react, and read the comments beside it.
  import { onMount, untrack } from 'svelte'
  import { createCollabDoc, type Avatar, type Reaction, type ThreadComment } from '@uispace/core/blocks/collab-doc'
  import Editable from './editable.svelte'
  import Status from './status.svelte'
  import AvatarStack from './avatar-stack.svelte'
  import ReactionBar from './reaction-bar.svelte'
  import CommentThread from './comment-thread.svelte'

  let { heading, subheading, title, editors, reactions, comments, body, onrename, class: className }: {
    heading?: string
    subheading?: string
    title: string
    editors: Avatar[]
    reactions: Reaction[]
    comments: ThreadComment[]
    body?: string[]
    onrename?: (event: { title: string }) => void
    class?: string
  } = $props()

  const controller = createCollabDoc({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    title: untrack(() => title),
    editors: untrack(() => editors),
    reactions: untrack(() => reactions),
    comments: untrack(() => comments),
    body: untrack(() => body),
    onRename: (event) => onrename?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setTitle(title))
  $effect(() => controller.setEditors(editors))
  $effect(() => controller.setReactions(reactions))
  $effect(() => controller.setComments(comments))
  $effect(() => controller.setBody(body))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'collab-doc', controller: controller, agent: {'actions':{'rename':'Rename the document: pass the new title.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="collab-doc" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="collab-doc-grid">
    <article data-slot="collab-doc-page">
      <header>
        <Editable value={view.title} onvaluechange={($event) => controller.rename($event.value)} />
        <div>
          <Status status={view.status} label={view.statusLabel} />
          <AvatarStack items={view.editors} max={4} />
        </div>
      </header>
      {#each view.body as b (b.id)}
        <p>{b.t}</p>
      {/each}
      <footer><ReactionBar reactions={view.reactions} /></footer>
    </article>
    <CommentThread comments={view.comments} />
  </div>
</section>
