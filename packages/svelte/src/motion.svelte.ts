// Svelte 5 adapter: an attachment plus an out: transition. No behaviour.
import { untrack } from 'svelte'
import type { Attachment } from 'svelte/attachments'
import { createMotion, controllers, type MotionProps } from '@uiverse/core/motion'

// Pass a getter so prop changes update the controller instead of re-creating it.
export function motion(getProps: () => MotionProps): Attachment<HTMLElement> {
  return (el) => {
    const c = createMotion(el, untrack(getProps))
    $effect(() => c.update(getProps()))
    return () => c.destroy()
  }
}

// Exit animations: Svelte keeps the node for `duration` while the core animates it out.
export function motionExit(node: Element) {
  const c = controllers.get(node)
  if (!c) return { duration: 0 }
  const duration = c.exitDuration()
  c.exit()
  return { duration }
}
