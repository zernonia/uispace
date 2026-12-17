// The map blocks hand derived lists to the maps inside them. A map redraws when it gets a new
// array, so each derived list is kept until what it is made from changes.
export function keep<T>() {
  let last: { keys: unknown[]; value: T } | undefined
  return (keys: unknown[], make: () => T): T => {
    if (last && last.keys.length === keys.length && last.keys.every((k, i) => Object.is(k, keys[i]))) return last.value
    last = { keys, value: make() }
    return last.value
  }
}
