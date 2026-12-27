/// <reference types="vite/client" />
declare module 'virtual:catalog' {
  const catalog: import('./catalog').Entry[]
  export default catalog
}
declare module 'virtual:docs' {
  const docs: Record<string, () => Promise<{ default: import('./catalog').Doc | null }>>
  export default docs
}
declare module 'virtual:demos:*' {
  const list: Record<string, () => Promise<{ default: Record<string, () => Promise<Record<string, unknown>>> }>>
  export default list
}
declare module 'virtual:live:*' {
  const list: Record<string, () => Promise<any>>
  export default list
}
declare module 'virtual:names' {
  const names: Pick<import('./catalog').Entry, 'slug' | 'title' | 'kind' | 'category' | 'pro'>[]
  export default names
}
