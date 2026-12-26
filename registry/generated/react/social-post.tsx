'use client'
// Generated from registry/social-post/social-post.spec.mjs: edit the spec, then run `pnpm generate`.
// A social post: author, text and image, reactions, a link to copy, Follow, and the comments under it.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function SocialPost(props: SocialPostProps) {
  const [controller] = useState(() => createSocialPost({ heading: props.heading, subheading: props.subheading, author: props.author, avatar: props.avatar, byline: props.byline, time: props.time, text: props.text, image: props.image, reactions: props.reactions, comments: props.comments, link: props.link }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFollow: props.onFollow })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setAuthor(props.author), [controller, props.author])
  useEffect(() => controller.setAvatar(props.avatar), [controller, props.avatar])
  useEffect(() => controller.setByline(props.byline), [controller, props.byline])
  useEffect(() => controller.setTime(props.time), [controller, props.time])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setImage(props.image), [controller, props.image])
  useEffect(() => controller.setReactions(props.reactions), [controller, props.reactions])
  useEffect(() => controller.setComments(props.comments), [controller, props.comments])
  useEffect(() => controller.setLink(props.link), [controller, props.link])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'social-post', controller: controller, agent: {'actions':{'follow':'Follow the author, or unfollow.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="social-post" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <article data-slot="social-post-card">
        <header>
          <span data-slot="social-post-avatar" aria-hidden="true">
            {state.avatar ? (
              <img alt="" decoding="async" src={state.avatar} />
            ) : null}
            {state.initials}
          </span>
          <div>
            <b>{state.author}</b>
            <small>{state.byline}{' · '}{state.time}</small>
          </div>
          <button type="button" data-slot="button" data-variant="outline" aria-pressed={state.following ? 'true' : 'false'} onClick={() => controller.follow()}>{state.followLabel}</button>
        </header>
        <p data-slot="social-post-text">{state.text}</p>
        {state.image ? (
          <img data-slot="social-post-image" alt="" decoding="async" src={state.image} />
        ) : null}
        <footer>
          <ReactionBar reactions={state.reactions} />
          <Clipboard value={state.link} />
        </footer>
        <p data-slot="block-note">{state.commentsText}</p>
        <CommentThread comments={state.comments} />
      </article>
    </section>
  )
}
