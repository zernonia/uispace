<script lang="ts">
  // Generated from registry/social-post/social-post.spec.mjs: edit the spec, then run `pnpm generate`.
  // A social post: author, text and image, reactions, a link to copy, Follow, and the comments under it.
  import { onMount, untrack } from 'svelte'
  import { createSocialPost, type Reaction, type ThreadComment } from '@uispace/core/blocks/social-post'
  import ReactionBar from './reaction-bar.svelte'
  import Clipboard from './clipboard.svelte'
  import CommentThread from './comment-thread.svelte'

  let { heading, subheading, author, avatar, byline, time, text, image, reactions, comments, link, onfollow, class: className }: {
    heading?: string
    subheading?: string
    author: string
    avatar?: string
    byline?: string
    time: string
    text: string
    image?: string
    reactions: Reaction[]
    comments: ThreadComment[]
    link?: string
    onfollow?: (event: { following: boolean }) => void
    class?: string
  } = $props()

  const controller = createSocialPost({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    author: untrack(() => author),
    avatar: untrack(() => avatar),
    byline: untrack(() => byline),
    time: untrack(() => time),
    text: untrack(() => text),
    image: untrack(() => image),
    reactions: untrack(() => reactions),
    comments: untrack(() => comments),
    link: untrack(() => link),
    onFollow: (event) => onfollow?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setAuthor(author))
  $effect(() => controller.setAvatar(avatar))
  $effect(() => controller.setByline(byline))
  $effect(() => controller.setTime(time))
  $effect(() => controller.setText(text))
  $effect(() => controller.setImage(image))
  $effect(() => controller.setReactions(reactions))
  $effect(() => controller.setComments(comments))
  $effect(() => controller.setLink(link))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'social-post', controller: controller, agent: {'actions':{'follow':'Follow the author, or unfollow.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="social-post" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <article data-slot="social-post-card">
    <header>
      <span data-slot="social-post-avatar" aria-hidden="true">
        {#if view.avatar}
          <img alt="" decoding="async" src={view.avatar} />
        {/if}
        {view.initials}
      </span>
      <div>
        <b>{view.author}</b>
        <small>{view.byline} · {view.time}</small>
      </div>
      <button type="button" data-slot="button" data-variant="outline" aria-pressed={view.following ? 'true' : 'false'} onclick={() => controller.follow()}>{view.followLabel}</button>
    </header>
    <p data-slot="social-post-text">{view.text}</p>
    {#if view.image}
      <img data-slot="social-post-image" alt="" decoding="async" src={view.image} />
    {/if}
    <footer>
      <ReactionBar reactions={view.reactions} />
      <Clipboard value={view.link} />
    </footer>
    <p data-slot="block-note">{view.commentsText}</p>
    <CommentThread comments={view.comments} />
  </article>
</section>
