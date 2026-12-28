// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SlideToConfirm } from '@registry/solid/slide-to-confirm'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <div class="demo-scene ">
      <span class="scene-who"><b>Iceland, 2024</b><small>214 photos, 3.1 GB</small></span>
      <SlideToConfirm label={'Hold to delete 214 photos'} doneLabel={'Deleted'} mode={'hold'} tone={'danger'} onConfirm={(e) => log(`Deleted`)} />
    </div>
  )
}
