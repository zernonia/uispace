// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The category tabs: one jumps to its category, and the marker follows your scroll.
import { For } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useEmojiPickerContext } from './emoji-picker-context'

export interface EmojiPickerTabsProps {
}

export function EmojiPickerTabs() {
  const { controller, state } = useEmojiPickerContext('Tabs')

  return (
    <nav data-slot="emoji-picker-tabs" aria-label="Categories">
      <For each={state().tabs} keyed={(t: any) => t.id}>
        {(t$: () => any) => (
          <button type="button" data-slot="emoji-picker-tab" aria-label={t$().label} title={t$().label} aria-current={t$().on ? 'true' : undefined} onClick={() => controller.go(t$().id)}>{t$().icon}</button>
        )}
      </For>
      <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
    </nav>
  )
}
