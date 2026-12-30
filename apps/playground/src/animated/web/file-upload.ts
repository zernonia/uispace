// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFileUpload, type FileUploadElement } from '@registry/web/file-upload'
import { log } from '../../components/web/log'
import { pretendSend } from '../items'

export function mount(root: HTMLElement) {
  defineFileUpload()

  const el = document.createElement('us-file-upload') as FileUploadElement
  const apply = () => {
    el.accept = 'image/*,.pdf'
    el.maxMb = 5
    el.send = pretendSend
  }
  apply()

  el.addEventListener('upload', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Uploaded ${e.name}`)
  })
  root.append(el)
}
