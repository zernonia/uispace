// Card: a surface with a header (title, description, action), content and a footer.
import { createView } from './view'

export function createCard(_options: Record<string, never> = {}) {
  return createView({}, ['card-header', 'card-title', 'card-description', 'card-action', 'card-footer'])
}
