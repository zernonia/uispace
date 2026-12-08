// Empty: the state shown when there is nothing yet: an icon, a title, a line and actions.
import { createView } from './view'

export function createEmpty(_options: Record<string, never> = {}) {
  return createView({}, ['empty-media', 'empty-title', 'empty-actions'])
}
