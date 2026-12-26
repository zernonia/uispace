/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PdfViewer } from '@registry/react/pdf-viewer'
import { useLog } from '../../components/react/log'
import { ferryGuide } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PdfViewer src={ferryGuide} name={'Ferry guide'} page={4} thumbnails={false} height={420} onPageChange={(e) => log(`Page ${e.page} of ${e.pages}`)} />
  )
}
