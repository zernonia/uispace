// Button group: buttons joined into one control, horizontal or vertical.
import { createView } from './view'

export function createButtonGroup(options: { orientation?: 'horizontal' | 'vertical' }) {
  return createView({ orientation: options.orientation })
}
