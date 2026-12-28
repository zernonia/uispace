/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SlideToConfirm } from '@registry/react/slide-to-confirm'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <div className="demo-scene ">
      <span className="scene-who"><b>Iceland, 2024</b><small>214 photos, 3.1 GB</small></span>
      <SlideToConfirm label={'Hold to delete 214 photos'} doneLabel={'Deleted'} mode={'hold'} tone={'danger'} onConfirm={(e) => log(`Deleted`)} />
    </div>
  )
}
