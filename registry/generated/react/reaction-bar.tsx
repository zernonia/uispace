'use client'
// Generated from registry/reaction-bar/reaction-bar.spec.mjs: edit the spec, then run `pnpm generate`.
// Emoji reactions: pills with counts that pop when you add yours, and a picker that springs open to add a new one.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createReactionBar, type Reaction } from '@uispace/core/reaction-bar'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'

export interface ReactionBarProps {
  reactions: Reaction[]
  palette?: { emoji: string; label: string }[]
  onReact?: (event: { emoji: string; on: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ReactionBar(props: ReactionBarProps) {
  const [controller] = useState(() => createReactionBar({ reactions: props.reactions, palette: props.palette }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onReact: props.onReact })
  })
  useEffect(() => controller.setReactions(props.reactions), [controller, props.reactions])
  useEffect(() => controller.setPalette(props.palette), [controller, props.palette])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'reaction-bar', controller: controller, agent: {'actions':{'toggle':'Add your reaction, or take it back: pass the emoji.','pick':'Add a new reaction: pass the emoji and its name.','picker':'Open the emoji picker, or close it.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="reaction-bar" role="group" aria-label="Reactions" data-us="" ref={root} className={props.className}>
      {state.pills.map((r) => (
        <button key={r.emoji} type="button" data-slot="reaction-bar-pill" aria-pressed={r.on ? 'true' : 'false'} aria-label={r.aria} data-bump={r.bump ? '' : undefined} onClick={() => controller.toggle(r.emoji)}>
          <span aria-hidden="true">{r.emoji}</span>
          <b aria-hidden="true">{r.count}</b>
        </button>
      ))}
      <span data-slot="reaction-bar-add">
        <Popover open={state.open} onOpenChange={($value: any) => controller.picker($value)}>
          <PopoverTrigger data-part="reaction-bar-more" aria-label="Add a reaction">+</PopoverTrigger>
          <PopoverContent data-part="reaction-bar-picker" aria-label="Pick a reaction" data-us="" side="top" align="start">
            {state.palette.map((x) => (
              <button key={x.emoji} type="button" aria-label={x.label} onClick={() => controller.pick(x.emoji, x.label)} style={{ '--i': x.i } as CSSProperties}><span aria-hidden="true">{x.emoji}</span></button>
            ))}
          </PopoverContent>
        </Popover>
      </span>
    </div>
  )
}
