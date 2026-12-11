/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DeployPipeline } from '@registry/react/deploy-pipeline'
import { useLog } from '../../components/react/log'
import { stages, stagesGreen } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DeployPipeline stages={stagesGreen} onFinish={(e) => log(e.ok ? 'Deployed' : `Failed at ${e.stage}`)} />
  )
}
