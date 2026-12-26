// Generated from registry/social-post/social-post.spec.mjs: edit the spec, then run `pnpm generate`.
// A social post: author, text and image, reactions, a link to copy, Follow, and the comments under it.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createSocialPost, type Reaction, type ThreadComment } from '@uispace/core/blocks/social-post'
import { ReactionBar } from './reaction-bar'
import { Clipboard } from './clipboard'
import { CommentThread } from './comment-thread'

export interface SocialPostProps {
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
  onFollow?: (event: { following: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SocialPost(props: SocialPostProps) {
  const controller = createSocialPost({
    heading: props.heading,
    subheading: props.subheading,
    author: props.author,
    avatar: props.avatar,
    byline: props.byline,
    time: props.time,
    text: props.text,
    image: props.image,
    reactions: props.reactions,
    comments: props.comments,
    link: props.link,
    onFollow: (event) => props.onFollow?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.author, (value) => controller.setAuthor(value))
  createEffect(() => props.avatar, (value) => controller.setAvatar(value))
  createEffect(() => props.byline, (value) => controller.setByline(value))
  createEffect(() => props.time, (value) => controller.setTime(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.image, (value) => controller.setImage(value))
  createEffect(() => props.reactions, (value) => controller.setReactions(value))
  createEffect(() => props.comments, (value) => controller.setComments(value))
  createEffect(() => props.link, (value) => controller.setLink(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'social-post', controller: controller, agent: {'actions':{'follow':'Follow the author, or unfollow.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="social-post" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <article data-slot="social-post-card">
        <header>
          <span data-slot="social-post-avatar" aria-hidden="true">
            <Show when={state().avatar}>
              <img alt="" decoding="async" src={state().avatar} />
            </Show>
            {state().initials}
          </span>
          <div>
            <b>{state().author}</b>
            <small>{state().byline}{' · '}{state().time}</small>
          </div>
          <button type="button" data-slot="button" data-variant="outline" aria-pressed={state().following ? 'true' : 'false'} onClick={() => controller.follow()}>{state().followLabel}</button>
        </header>
        <p data-slot="social-post-text">{state().text}</p>
        <Show when={state().image}>
          <img data-slot="social-post-image" alt="" decoding="async" src={state().image} />
        </Show>
        <footer>
          <ReactionBar reactions={state().reactions} />
          <Clipboard value={state().link} />
        </footer>
        <p data-slot="block-note">{state().commentsText}</p>
        <CommentThread comments={state().comments} />
      </article>
    </section>
  )
}
