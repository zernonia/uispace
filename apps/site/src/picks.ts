// The visitor's framework pick, sent to the count on the home page (the Worker's /api/picks,
// ../picks.ts). Small on purpose: it is in the entry, since a pick can come from any page.
import type { Counts, Pickable } from '../picks'

export type { Counts, Pickable }

/** Fired on document for every pick, so the home hero can play it. */
export interface PickEvent { fw: Pickable; from: Pickable | null; counts: Promise<Counts | null> }

// A random id, made with the first pick, only so that picking again moves a pick, not adds one.
const KEY = 'us-pick-id'
let id: string | null = null
try {
  id = localStorage.getItem(KEY)
} catch {}

const read = async (res: Promise<Response>): Promise<Counts | null> => {
  try {
    const r = await res
    return r.ok ? ((await r.json()) as Counts) : null
  } catch {
    return null
  }
}

export const getCounts = () => read(fetch('/api/picks'))

// One at a time, so quick changes of mind arrive in order.
let queue: Promise<unknown> = Promise.resolve()

/** `from`: the framework chosen before (null on a first pick). */
export function sendPick(fw: Pickable, from: Pickable | null) {
  const first = id === null
  if (first) {
    id = crypto.randomUUID()
    try {
      localStorage.setItem(KEY, id)
    } catch {}
  }
  const body = JSON.stringify({ id, fw, from: first ? from : null })
  const counts = queue.then(() => read(fetch('/api/picks', { method: 'POST', body, keepalive: true })))
  queue = counts
  document.dispatchEvent(new CustomEvent<PickEvent>('us:pick', { detail: { fw, from, counts } }))
}
