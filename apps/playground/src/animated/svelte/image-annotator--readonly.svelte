<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ImageAnnotator from '@registry/svelte/image-annotator.svelte'
  import { useLog } from '../../components/svelte/log'
  import { deskPhoto, deskPins, annotatorMe } from '../items'

  const log = useLog()

</script>

<ImageAnnotator src={deskPhoto} pins={deskPins} me={annotatorMe} alt={'A desk by the window, before the shoot'} readonly={true} onchange={(e) => log(`${e.action}: ${e.pin.notes.at(-1)?.text ?? ""}`)} />
