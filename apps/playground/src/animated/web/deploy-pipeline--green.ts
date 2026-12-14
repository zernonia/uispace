// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDeployPipeline, type DeployPipelineElement } from '@registry/web/deploy-pipeline'
import { log } from '../../components/web/log'
import { stages, stagesGreen } from '../items'

export function mount(root: HTMLElement) {
  defineDeployPipeline()

  const el = document.createElement('us-deploy-pipeline') as DeployPipelineElement
  const apply = () => {
    el.stages = stagesGreen
  }
  apply()

  el.addEventListener('finish', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.ok ? 'Deployed' : `Failed at ${e.stage}`)
  })
  root.append(el)
}
