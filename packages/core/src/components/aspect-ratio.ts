// Aspect ratio: keeps its content at a ratio (16 / 9 by default) at any width.
import { createView } from './view'

export function createAspectRatio(options: { ratio?: number }) {
  return createView({ ratio: options.ratio })
}
