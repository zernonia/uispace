// The three DOM helpers generated Web Components use to update their template in place.
// Elements are kept, not rebuilt, so core controllers can animate the nodes they bound to.

/** Set an attribute from a value; null, undefined and false remove it. */
export function attr(el: Element, name: string, value: unknown) {
  if (value == null || value === false) el.removeAttribute(name)
  else el.setAttribute(name, value === true ? '' : String(value))
}

/**
 * A keyed list before `anchor` (a comment). Returns a function to call with the next items:
 * nodes are reused by key, created for new keys, removed for missing ones, and reordered.
 */
export function keyed<T>(
  anchor: Comment,
  key: (item: T) => unknown,
  create: (item: T) => { node: Node; update(item: T): void },
): (items: readonly T[]) => void {
  let rows = new Map<unknown, { node: Node; update(item: T): void }>()
  return (items) => {
    const next = new Map<unknown, { node: Node; update(item: T): void }>()
    for (const item of items) {
      const k = key(item)
      const row = rows.get(k) ?? create(item)
      if (rows.has(k)) row.update(item)
      next.set(k, row)
    }
    for (const [k, row] of rows) if (!next.has(k)) (row.node as ChildNode).remove()
    const parent = anchor.parentNode
    if (parent) {
      // Walk backwards from the anchor so each node lands right before its successor.
      let before: Node = anchor
      for (const row of [...next.values()].reverse()) {
        if (row.node.nextSibling !== before || row.node.parentNode !== parent) parent.insertBefore(row.node, before)
        before = row.node
      }
    }
    rows = next
  }
}

/** A conditional block before `anchor`: builds the branch when it becomes active, updates it while it stays. */
export function toggle(
  anchor: Comment,
  then: () => { nodes: Node[]; update(): void },
  otherwise?: () => { nodes: Node[]; update(): void },
): (on: boolean) => void {
  let current: { on: boolean; nodes: Node[]; update(): void } | undefined
  return (on) => {
    if (current?.on === on) return current.update()
    current?.nodes.forEach((n) => (n as ChildNode).remove())
    const make = on ? then : otherwise
    const built = make?.()
    current = { on, nodes: built?.nodes ?? [], update: built?.update ?? (() => {}) }
    for (const n of current.nodes) anchor.parentNode?.insertBefore(n, anchor)
    current.update()
  }
}

/**
 * The children a page put inside a generated element that belong to one of its slots:
 * those with slot="name", or for "default" those without a slot attribute
 * (whitespace-only text is ignored).
 */
export function slotted(nodes: Node[], name: string): Node[] {
  return nodes.filter((n) => {
    if (n.nodeType === Node.TEXT_NODE) return name === 'default' && n.textContent!.trim() !== ''
    if (!(n instanceof Element)) return false
    return name === 'default' ? !n.hasAttribute('slot') : n.getAttribute('slot') === name
  })
}

/** A bound value as text: null and undefined render as nothing. */
export function text(value: unknown): string {
  return value == null ? '' : String(value)
}
