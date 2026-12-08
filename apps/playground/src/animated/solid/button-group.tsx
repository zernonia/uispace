// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ButtonGroup } from '@registry/solid/button-group'

export function Example() {
  const [orientation, setOrientation] = createSignal('horizontal')
  return (
    <div data-slot="stack">
      <ButtonGroup orientation={orientation()}><div class="group-demo"><button data-slot="button" data-variant="outline" type="button">Archive</button><button data-slot="button" data-variant="outline" type="button">Report</button><button data-slot="button" data-variant="outline" type="button">Snooze</button></div></ButtonGroup>
      <div data-slot="controls"><button type="button" onClick={() => setOrientation(orientation() === 'horizontal' ? 'vertical' : 'horizontal')}>Flip</button></div>
    </div>
  )
}
