<script lang="ts">
  // Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // An emoji picker: search, category tabs that follow your scroll, arrow-key navigation, a live preview and your recent picks on top.
  import { onMount, untrack } from 'svelte'
  import { createEmojiPicker, type EmojiCategory } from '@uispace/core/emoji-picker'

  let { categories, recent, columns, placeholder, onpick, class: className }: {
    categories?: EmojiCategory[]
    recent?: string[]
    columns?: number
    placeholder?: string
    onpick?: (event: { emoji: string; name: string }) => void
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

<div data-slot="emoji-picker" data-us="" bind:this={root} data-searching={view.searching ? '' : undefined} class={className} style:--cols={view.columns} style:--tab={view.tab} style:--tabs={view.tabs.length}>
  <input type="search" data-slot="emoji-picker-search" autocomplete="off" placeholder={view.placeholder} aria-label={view.placeholder} />
  <nav data-slot="emoji-picker-tabs" aria-label="Categories">
    {#each view.tabs as t (t.id)}
      <button type="button" data-slot="emoji-picker-tab" aria-label={t.label} title={t.label} aria-current={t.on ? 'true' : undefined} onclick={() => controller.go(t.id)}>{t.icon}</button>
    {/each}
    <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
  </nav>
  <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
    {#each view.sections as s (s.id)}
      <section data-slot="emoji-picker-section" data-section={s.id}>
        <h4>{s.label}</h4>
        <div data-slot="emoji-picker-items">
          {#each s.items as x (x.id)}
            <button type="button" data-slot="emoji-picker-emoji" aria-label={x.n} tabindex={x.on ? 0 : -1} data-active={x.on ? '' : undefined} data-picked={x.picked ? '' : undefined} onpointerenter={() => controller.hover(x.id)} onfocus={() => controller.hover(x.id)} onclick={() => controller.pick(x.id)}>{x.e}</button>
          {/each}
        </div>
      </section>
    {/each}
    {#if view.none}
      <p data-slot="emoji-picker-empty">No emoji for “{view.q}”.</p>
    {/if}
  </div>
  <footer data-slot="emoji-picker-preview" aria-live="polite">
    <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{view.preview}</span>
    <span data-slot="emoji-picker-preview-name">{view.previewName}</span>
  </footer>
</div>
