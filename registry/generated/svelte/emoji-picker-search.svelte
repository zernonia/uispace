<script lang="ts">
  // Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
  // The search field: typing filters every category; Down moves into the grid, Enter picks the first match.
  import { getEmojiPickerContext } from './emoji-picker-context'

  const context = getEmojiPickerContext('Search')
  let view = $derived(context.state)
</script>

<input type="search" data-slot="emoji-picker-search" autocomplete="off" placeholder={view.placeholder} aria-label={view.placeholder} />
