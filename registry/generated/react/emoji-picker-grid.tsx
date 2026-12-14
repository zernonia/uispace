'use client'
// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The scrolling emoji grid, in sections: arrow keys move, Enter or a click picks. Its children (an Empty) sit inside it.
import { type ReactNode } from 'react'
import { useEmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerGridProps {

  children?: ReactNode
}

export function EmojiPickerGrid(props: EmojiPickerGridProps) {
  const { controller, state } = useEmojiPickerContext('Grid')

  return (
    <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
      {state.sections.map((s) => (
        <section key={s.id} data-slot="emoji-picker-section" data-section={s.id}>
          <h4>{s.label}</h4>
          <div data-slot="emoji-picker-items">
            {s.items.map((x) => (
              <button key={x.id} type="button" data-slot="emoji-picker-emoji" aria-label={x.n} tabIndex={x.on ? 0 : -1} data-active={x.on ? '' : undefined} data-picked={x.picked ? '' : undefined} onPointerEnter={() => controller.hover(x.id)} onFocus={() => controller.hover(x.id)} onClick={() => controller.pick(x.id)}>{x.e}</button>
            ))}
          </div>
        </section>
      ))}
      {props.children}
    </div>
  )
}
