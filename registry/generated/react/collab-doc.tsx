'use client'
// Generated from registry/collab-doc/collab-doc.spec.mjs: edit the spec, then run `pnpm generate`.
// A shared document: rename it in place (it saves), see who is editing, react, and read the comments beside it.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCollabDoc, type Avatar, type Reaction, type ThreadComment } from '@uispace/core/blocks/collab-doc'
import { Editable } from './editable'
import { Status } from './status'
import { AvatarStack } from './avatar-stack'
import { ReactionBar } from './reaction-bar'
import { CommentThread } from './comment-thread'

export interface CollabDocProps {
  heading?: string
  subheading?: string
  title: string
  editors: Avatar[]
  reactions: Reaction[]
  comments: ThreadComment[]
  body?: string[]
  onRename?: (event: { title: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CollabDoc(props: CollabDocProps) {
  const [controller] = useState(() => createCollabDoc({ heading: props.heading, subheading: props.subheading, title: props.title, editors: props.editors, reactions: props.reactions, comments: props.comments, body: props.body }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRename: props.onRename })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setEditors(props.editors), [controller, props.editors])
  useEffect(() => controller.setReactions(props.reactions), [controller, props.reactions])
  useEffect(() => controller.setComments(props.comments), [controller, props.comments])
  useEffect(() => controller.setBody(props.body), [controller, props.body])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'collab-doc', controller: controller, agent: {'actions':{'rename':'Rename the document: pass the new title.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="collab-doc" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="collab-doc-grid">
        <article data-slot="collab-doc-page">
          <header>
            <Editable value={state.title} onValueChange={($event) => controller.rename($event.value)} />
            <div>
              <Status status={state.status} label={state.statusLabel} />
              <AvatarStack items={state.editors} max={4} />
            </div>
          </header>
          {state.body.map((b) => (
            <p key={b.id}>{b.t}</p>
          ))}
          <footer><ReactionBar reactions={state.reactions} /></footer>
        </article>
        <CommentThread comments={state.comments} />
      </div>
    </section>
  )
}
