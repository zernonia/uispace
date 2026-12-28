<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PhotoEditor from '@registry/svelte/photo-editor.svelte'
  import { useLog } from '../../components/svelte/log'
  import { editorPhoto, savedPhoto } from '../items'

  const log = useLog()

</script>

<PhotoEditor image={editorPhoto} alt={'Sea stacks off a black beach'} maxSize={512} doneLabel={'Set as cover'} tabs={['crop']} aspects={[{ label: 'Square', value: 1 }]} type={'image/webp'} onsave={(e) => log(savedPhoto(e))} />
