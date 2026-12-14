<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import { FileUploadDropzone, FileUploadTrigger, FileUploadList, FileUploadRoot } from '@registry/svelte/file-upload-parts'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
</script>

<FileUploadRoot accept={'image/*,.pdf'} maxMb={5} onupload={(e) => log(`Uploaded ${e.name}`)}>
  <FileUploadDropzone>
    <FileUploadTrigger>Choose files</FileUploadTrigger>
  </FileUploadDropzone>
  <FileUploadList />
</FileUploadRoot>
