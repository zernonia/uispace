// Generated from registry/collab-doc/collab-doc.spec.mjs: edit the spec, then run `pnpm generate`.
// A shared document: rename it in place (it saves), see who is editing, react, and read the comments beside it.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function CollabDoc(props: CollabDocProps) {
  const controller = createCollabDoc({
    heading: props.heading,
    subheading: props.subheading,
    title: props.title,
    editors: props.editors,
    reactions: props.reactions,
    comments: props.comments,
    body: props.body,
    onRename: (event) => props.onRename?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.editors, (value) => controller.setEditors(value))
  createEffect(() => props.reactions, (value) => controller.setReactions(value))
  createEffect(() => props.comments, (value) => controller.setComments(value))
  createEffect(() => props.body, (value) => controller.setBody(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'collab-doc', controller: controller, agent: {'actions':{'rename':'Rename the document: pass the new title.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="collab-doc" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="collab-doc-grid">
        <article data-slot="collab-doc-page">
          <header>
            <Editable value={state().title} onValueChange={($event) => controller.rename($event.value)} />
            <div>
              <Status status={state().status} label={state().statusLabel} />
              <AvatarStack items={state().editors} max={4} />
            </div>
          </header>
          <For each={state().body} keyed={(b: any) => b.id}>
            {(b$: () => any) => (
              <p>{b$().t}</p>
            )}
          </For>
          <footer><ReactionBar reactions={state().reactions} /></footer>
        </article>
        <CommentThread comments={state().comments} />
      </div>
    </section>
  )
}
