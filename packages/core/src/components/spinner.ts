// Spinner: a loading indicator with an accessible label.
import { createView } from './view'

export function createSpinner(options: { size?: 'sm' | 'md' | 'lg'; label?: string }) {
  return createView({ size: options.size, label: options.label })
}
