/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { FallingTags } from '@registry/react/falling-tags'
import { useLog } from '../../components/react/log'
import { weekendTags, moreTags } from '../items'

export function Example() {
  const log = useLog()
  const [tags, setTags] = useState(weekendTags)
  return (
    <div data-slot="stack">
      <FallingTags items={tags} label={'A good weekend'} onSelect={(e) => log(`${e.item.label}, noted`)} />
      <div data-slot="controls"><button type="button" onClick={() => setTags(moreTags(tags))}>Add a few</button><button type="button" onClick={() => setTags(moreTags([]))}>Start again</button></div>
    </div>
  )
}
