// A simple geometric mark for a name, so a wall of customers reads as logos before you have the
// real ones: the same name always gets the same mark. Pass `src` to use a real logo.
export type Logo = string | { name: string; /** The logo's file; its colour is kept. */ src?: string }

const MARKS = [
  'M12 2 22 12 12 22 2 12Z',
  'M2 12a10 10 0 0 1 20 0ZM7 15h10v2H7Zm-2 4h14v2H5Z',
  'M3 3h8v8H3Zm10 0h8v8h-8Zm0 10h8v8h-8ZM3 17a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z',
  'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
  'M2 21 12 3l10 18h-6l-4-8-4 8Z',
  'M3 3h6v18H3Zm12 0h6v18h-6ZM9 9.5h6v5H9Z',
  'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z',
  'M3 12a9 9 0 0 1 9-9v9Zm18 0a9 9 0 0 1-9 9v-9Z',
  'M3 6c3-4 6-4 9 0s6 4 9 0v5c-3 4-6 4-9 0s-6-4-9 0Zm0 9c3-4 6-4 9 0s6 4 9 0v4c-3 4-6 4-9 0s-6-4-9 0Z',
  'M5 3h14v5h-4.5v13h-5V8H5Z',
]
/** One view per name, in order. The mark comes from the name; two names in one list only share a
 *  mark once every mark is taken. */
export const logoViews = (logos: Logo[] | undefined) => {
  const used = new Set<number>()
  return (logos ?? []).map((logo) => {
    const { name, src } = typeof logo === 'string' ? { name: logo, src: '' } : { name: logo.name, src: logo.src ?? '' }
    let h = 0
    for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0
    let m = h % MARKS.length
    if (used.size === MARKS.length) used.clear()
    while (used.has(m)) m = (m + 1) % MARKS.length
    used.add(m)
    return { name, src, mark: MARKS[m] }
  })
}
