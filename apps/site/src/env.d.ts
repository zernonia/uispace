/// <reference types="vite/client" />
declare module 'virtual:catalog' {
  const catalog: import('./catalog').Entry[]
  export default catalog
}
declare module 'virtual:docs' {
  const docs: Record<string, () => Promise<{ default: import('./catalog').Doc | null }>>
  export default docs
}
