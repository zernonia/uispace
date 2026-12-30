// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFileUploadParts } from '@registry/web/file-upload-parts'
import { log } from '../../components/web/log'
import { pretendSend } from '../items'

export function mount(root: HTMLElement) {
  defineFileUploadParts()
  const host = document.createElement('div')
  host.innerHTML = "<us-file-upload-root>\n  <us-file-upload-dropzone>\n    <us-file-upload-trigger>Choose files</us-file-upload-trigger>\n  </us-file-upload-dropzone>\n  <us-file-upload-list></us-file-upload-list>\n</us-file-upload-root>"
  const el = host.querySelector('us-file-upload-root') as any
  el.accept = 'image/*,.pdf'
  el.maxMb = 5
  el.send = pretendSend
  el.addEventListener('upload', (event: Event) => {
    const e = (event as CustomEvent).detail
    log(root, `Uploaded ${e.name}`)
  })
  root.append(...host.childNodes)
}
