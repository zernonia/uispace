<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import EmojiPicker from '@registry/svelte/emoji-picker.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<EmojiPicker columns={10} placeholder={'Find a reaction…'} onpick={(e) => log(`Picked ${e.emoji} ${e.name}`)} />
