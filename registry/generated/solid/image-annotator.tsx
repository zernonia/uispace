// Generated from registry/image-annotator/image-annotator.spec.mjs: edit the spec, then run `pnpm generate`.
// Comments pinned to a picture: press anywhere to leave one, drag it to point better, answer, and settle it when it’s dealt with. For design reviews, repairs and proofs.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createImageAnnotator, type AnnotatorPin } from '@uispace/core/image-annotator'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover'

export interface ImageAnnotatorProps {
  src: string
  pins: AnnotatorPin[]
  me: { name: string; image?: string }
  alt?: string
  readonly?: boolean
  onChange?: (event: { pins: AnnotatorPin[]; pin: AnnotatorPin; action: 'add' | 'reply' | 'move' | 'resolve' | 'reopen' }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ImageAnnotator(props: ImageAnnotatorProps) {
  const controller = createImageAnnotator({
    src: props.src,
    pins: props.pins,
    me: props.me,
    alt: props.alt,
    readonly: props.readonly,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.src, (value) => controller.setSrc(value))
  createEffect(() => props.pins, (value) => controller.setPins(value))
  createEffect(() => props.me, (value) => controller.setMe(value))
  createEffect(() => props.alt, (value) => controller.setAlt(value))
  createEffect(() => props.readonly, (value) => controller.setReadonly(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-annotator', controller: controller, agent: {'actions':{'setOpen':'Open or close a comment: pass its id, and true or false.','settle':'Mark a comment as dealt with, or open it again: pass its id.','toggleSettled':'Show or hide the settled ones.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="image-annotator" data-us="" ref={root} aria-label={state().alt || 'Picture with comments'} data-writable={state().writable ? '' : undefined} class={props.class}>
      <div data-slot="image-annotator-photo">
        <img draggable="false" src={state().src} alt={state().alt} />
        <For each={state().pins} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <span data-slot="image-annotator-spot" data-open={p$().open ? '' : undefined} data-resolved={p$().resolved ? '' : undefined} data-new={p$().isNew ? '' : undefined} data-moving={p$().moving ? '' : undefined} style={{ '--x': p$().x, '--y': p$().y }}>
              <Popover open={p$().open} onOpenChange={($value: any) => controller.setOpen(p$().id, $value)}>
                <PopoverTrigger data-part="image-annotator-pin" data-pin={p$().id} aria-label={p$().label}>
                  <Show when={p$().face}>
                    <img alt="" draggable="false" decoding="async" src={p$().face} />
                  </Show>
                  <b aria-hidden="true">{p$().n}</b>
                </PopoverTrigger>
                <PopoverContent data-part="image-annotator-panel" data-us="" data-pin={p$().id} aria-label={p$().title} side="right" align="start">
                  <header>
                    <b>{p$().title}</b>
                    <Show when={!p$().isNew && state().writable}>
                      <button type="button" onClick={() => controller.settle(p$().id)}>{p$().settle}</button>
                    </Show>
                  </header>
                  <For each={p$().notes} keyed={(x: any) => x.id}>
                    {(x$: () => any) => (
                      <div data-slot="image-annotator-note">
                        <Show when={x$().image} fallback={<i aria-hidden="true">{x$().initial}</i>}>
                          <img alt="" draggable="false" decoding="async" src={x$().image} />
                        </Show>
                        <div>
                          <span><b>{x$().author}</b><small>{x$().time}</small></span>
                          <p>{x$().text}</p>
                        </div>
                      </div>
                    )}
                  </For>
                  <Show when={state().writable}>
                    <div data-slot="image-annotator-write">
                      <textarea placeholder={p$().hint} aria-label={p$().hint}></textarea>
                      <button type="button" data-slot="button" data-variant="solid" data-size="sm" onClick={() => controller.send(p$().id)}>{p$().send}</button>
                    </div>
                  </Show>
                </PopoverContent>
              </Popover>
            </span>
          )}
        </For>
      </div>
      <footer data-slot="image-annotator-foot">
        <span role="status">{state().count}</span>
        <Show when={state().done > 0}>
          <button type="button" data-slot="image-annotator-link" aria-pressed={state().settled ? 'true' : 'false'} onClick={() => controller.toggleSettled()}>{state().doneLabel}</button>
        </Show>
        <Show when={state().writable}>
          <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.add()}>Add a comment</button>
        </Show>
      </footer>
    </section>
  )
}
