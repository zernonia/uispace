// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DeployPipeline } from '@registry/solid/deploy-pipeline'
import { useLog } from '../../components/solid/log'
import { stages } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DeployPipeline stages={stages} speed={3} onFinish={(e) => log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)} />
  )
}
