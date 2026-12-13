// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFileUpload, type FileUploadElement } from '@registry/web/file-upload'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineFileUpload()

  const el = document.createElement('us-file-upload') as FileUploadElement
  const apply = () => {
    el.accept = 'image/*'
    el.maxMb = 2
    el.hint = 'PNG or JPG, up to 2 MB'
  }
  apply()
  el.addEventListener('upload', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Uploaded ${e.name}`)
  })
  root.append(el)
}
