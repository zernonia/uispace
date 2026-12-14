<script lang="ts">
  // Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // The scrolling emoji grid, in sections: arrow keys move, Enter or a click picks. Its children (an Empty) sit inside it.
  import type { Snippet } from 'svelte'
  import { getEmojiPickerContext } from './emoji-picker-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getEmojiPickerContext('Grid')
  const controller = context.controller
  let view = $derived(context.state)
</script>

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
  {@render children?.()}
</div>
