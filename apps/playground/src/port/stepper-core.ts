/** Everything about the stepper that isn't about a framework. */
export interface Now { shown: number; min: number; max: number; step: number }
export const clamp = (to: number, { min, max }: Pick<Now, 'min' | 'max'>) => Math.min(max, Math.max(min, to))
/** Where a key leads, or nothing if it isn't one of ours. */
export const keyed = (key: string, { shown, min, max, step }: Now): number | undefined =>
  ({ ArrowUp: shown + step, ArrowRight: shown + step, ArrowDown: shown - step, ArrowLeft: shown - step, PageUp: shown + step * 10, PageDown: shown - step * 10, Home: min, End: max })[key]
/** Once at the press, and after 400ms again and again, until stop. */
export function holding(go: () => void) {
  let timer = 0
  const stop = () => window.clearTimeout(timer)
  return { stop, start() { stop(); go(); const again = () => { go(); timer = window.setTimeout(again, 60) }; timer = window.setTimeout(again, 400) } }
}
