<script lang="ts">
  // Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // The emoji picker as parts: holds the controller, and the parts inside (search, tabs, grid, empty, preview) go in any order.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'
  import { setEmojiPickerContext } from './emoji-picker-context'

  let { categories, recent, columns, placeholder, onpick, children, class: className }: {
    categories?: EmojiCategory[]
    recent?: string[]
    columns?: number
    placeholder?: string
    onpick?: (event: { emoji: string; name: string }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createEmojiPicker({
    categories: untrack(() => categories),
    recent: untrack(() => recent),
    columns: untrack(() => columns),
    placeholder: untrack(() => placeholder),
    onPick: (event) => onpick?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement
  setEmojiPickerContext({ controller, get state() { return (view) } })

  $effect(() => controller.setCategories(categories))
  $effect(() => controller.setRecent(recent))
  $effect(() => controller.setColumns(columns))
  $effect(() => controller.setPlaceholder(placeholder))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'emoji-picker', controller: controller, agent: {'actions':{'search':'Filter the emoji: pass the search text.','go':'Scroll to a category: pass its id.','pick':'Choose an emoji: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="emoji-picker" data-us="" bind:this={root} data-searching={view.searching ? '' : undefined} class={className} style:--cols={view.columns} style:--tab={view.tab} style:--tabs={view.tabs.length}>{@render children?.()}</div>
