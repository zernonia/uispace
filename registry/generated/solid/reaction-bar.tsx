// Generated from registry/reaction-bar/reaction-bar.spec.mjs: edit the spec, then run `pnpm generate`.
// Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createReactionBar, type Reaction } from '@uispace/core/reaction-bar'

export interface ReactionBarProps {
  reactions: Reaction[]
  palette?: { emoji: string; label: string }[]
  onReact?: (event: { emoji: string; on: boolean }) => void
}

export function ReactionBar(props: ReactionBarProps) {
  const controller = createReactionBar({
    reactions: props.reactions,
    palette: props.palette,
    onReact: (event) => props.onReact?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.reactions, (value) => controller.setReactions(value))
  createEffect(() => props.palette, (value) => controller.setPalette(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'reaction-bar', controller: controller, agent: {'actions':{'toggle':'Add your reaction, or take it back: pass the emoji.','pick':'Add a new reaction: pass the emoji and its name.','picker':'Open the emoji picker, or close it.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="reaction-bar" role="group" aria-label="Reactions" ref={root}>
      <For each={state().pills} keyed={(r: any) => r.emoji}>
        {(r$: () => any) => (
          <button type="button" data-slot="reaction-bar-pill" aria-pressed={r$().on ? 'true' : 'false'} aria-label={r$().aria} data-bump={r$().bump ? '' : undefined} onClick={() => controller.toggle(r$().emoji)}>
            <span aria-hidden="true">{r$().emoji}</span>
            <b aria-hidden="true">{r$().count}</b>
          </button>
        )}
      </For>
      <span data-slot="reaction-bar-add">
        <button type="button" data-slot="reaction-bar-more" aria-label="Add a reaction" aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.picker()}>+</button>
        <Show when={state().open}>
          <span data-slot="reaction-bar-picker" role="group" aria-label="Pick a reaction">
            <For each={state().palette} keyed={(x: any) => x.emoji}>
              {(x$: () => any) => (
                <button type="button" aria-label={x$().label} onClick={() => controller.pick(x$().emoji, x$().label)} style={{ '--i': x$().i }}>{x$().emoji}</button>
              )}
            </For>
          </span>
        </Show>
      </span>
    </div>
  )
}
