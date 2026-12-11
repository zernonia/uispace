// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { JsonViewer } from '@registry/solid/json-viewer'
import { jsonSample } from '../items'

export function Example() {
  return (
    <JsonViewer data={jsonSample} expand={0} label={'response'} />
  )
}
