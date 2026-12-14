// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The scrolling emoji grid, in sections: arrow keys move, Enter or a click picks. Its children (an Empty) sit inside it.
import { For } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useEmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerGridProps {

  children?: JSX.Element
}

export function EmojiPickerGrid(props: EmojiPickerGridProps) {
  const { controller, state } = useEmojiPickerContext('Grid')

  return (
    <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
      <For each={state().sections} keyed={(s: any) => s.id}>
        {(s$: () => any) => (
          <section data-slot="emoji-picker-section" data-section={s$().id}>
            <h4>{s$().label}</h4>
            <div data-slot="emoji-picker-items">
              <For each={s$().items} keyed={(x: any) => x.id}>
                {(x$: () => any) => (
                  <button type="button" data-slot="emoji-picker-emoji" aria-label={x$().n} tabindex={x$().on ? 0 : -1} data-active={x$().on ? '' : undefined} data-picked={x$().picked ? '' : undefined} onPointerEnter={() => controller.hover(x$().id)} onFocus={() => controller.hover(x$().id)} onClick={() => controller.pick(x$().id)}>{x$().e}</button>
                )}
              </For>
            </div>
          </section>
        )}
      </For>
      {props.children}
    </div>
  )
}
