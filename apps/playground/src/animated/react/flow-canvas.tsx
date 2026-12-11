/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FlowCanvas } from '@registry/react/flow-canvas'
import { flowNodes, flowEdges } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-flow">
      <FlowCanvas nodes={flowNodes} edges={flowEdges} fitView={true} minimap={true} controls={true} />
    </div>
  )
}
