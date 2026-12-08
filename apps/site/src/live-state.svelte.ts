// Svelte 5 updates a mounted component's props through a $state proxy, which only a
// .svelte.ts module can make.
export function reactiveProps<T extends Record<string, unknown>>(initial: T): T {
  const props = $state(initial)
  return props
}
