<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PhotoEditor from '@registry/svelte/photo-editor.svelte'
  import { useLog } from '../../components/svelte/log'
  import { editorPhoto, savedPhoto, lakePhoto, lakeEdits } from '../items'

  const log = useLog()

</script>

<PhotoEditor image={lakePhoto} alt={'A desk by the window'} maxSize={2400} doneLabel={'Done'} edits={lakeEdits} tab={'draw'} onsave={(e) => log(savedPhoto(e))} />
