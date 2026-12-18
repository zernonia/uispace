// Step 5: change one action. Framework-free, so it is the same file in every framework.
import { createToggleGroup } from '@uispace/core/toggle-group'

/** A toggle group that never ends up with nothing pressed. */
export function createKeepOneOn(options: Parameters<typeof createToggleGroup>[0]) {
  const group = createToggleGroup(options)
  const toggle = group.toggle
  group.toggle = (value) => {
    const on = group.getState().items.filter((i) => i.on)
    if (on.length === 1 && on[0].value === value) return // the last one stays on
    toggle(value)
  }
  return group
}
