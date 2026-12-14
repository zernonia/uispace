<script lang="ts">
  // Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // The category tabs: one jumps to its category, and the marker follows your scroll.
  import { getEmojiPickerContext } from './emoji-picker-context'

  const context = getEmojiPickerContext('Tabs')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<nav data-slot="emoji-picker-tabs" aria-label="Categories">
  {#each view.tabs as t (t.id)}
    <button type="button" data-slot="emoji-picker-tab" aria-label={t.label} title={t.label} aria-current={t.on ? 'true' : undefined} onclick={() => controller.go(t.id)}>{t.icon}</button>
  {/each}
  <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
</nav>
