/// <reference types="vite/client" />
declare module 'virtual:catalog' {
  const catalog: import('./catalog').Entry[]
  export default catalog
}
