/// <reference types="vite/client" />
// Mounting any gallery example in any framework: the loaders for every example file and a
// mounter per framework. Shared by the playground gallery and the public site.
import registry from '../animated/index.json'
import names from './names.json'

import { EXT, type Framework } from './mounter'

export { EXT, FRAMEWORKS, mounter, type Framework, type Mounter } from './mounter'

// uispace's own components (demos written by scripts/generate-demos.mjs); Pro ones are marked.
export const PRO: string[] = registry.pro
export const ANIMATED: string[] = [...registry.pro, ...registry.open, ...((registry as { templates?: string[] }).templates ?? [])]
export const PRIMITIVES: string[] = names
export const animated: Record<Framework, Record<string, () => Promise<any>>> = {
  react: import.meta.glob('../animated/react/*.tsx'),
  vue: import.meta.glob('../animated/vue/*.vue'),
  svelte: import.meta.glob('../animated/svelte/*.svelte'),
  solid: import.meta.glob('../animated/solid/*.tsx'),
  angular: import.meta.glob('../animated/angular/*.ts'),
  web: import.meta.glob('../animated/web/*.ts'),
}

export const modules: Record<Framework, Record<string, () => Promise<any>>> = {
  react: import.meta.glob(['./react/*.tsx']),
  vue: import.meta.glob(['./vue/*.vue']),
  svelte: import.meta.glob(['./svelte/*.svelte']),
  solid: import.meta.glob(['./solid/*.tsx']),
  angular: import.meta.glob(['./angular/*.ts', '!./angular/log.ts']),
  web: import.meta.glob(['./web/*.ts', '!./web/log.ts']),
}

// The Forms page's examples: the same sign-up form, plain and with each framework's form libraries.
export const FORMS = 'form-example'
const forms: Record<Framework, Record<string, () => Promise<any>>> = {
  react: import.meta.glob('../forms/react/*.tsx'),
  vue: import.meta.glob('../forms/vue/*.vue'),
  svelte: import.meta.glob('../forms/svelte/*.svelte'),
  solid: import.meta.glob('../forms/solid/*.tsx'),
  angular: import.meta.glob('../forms/angular/*.ts'),
  web: import.meta.glob('../forms/web/*.ts'),
}

// The guides' examples (site: /guides/), each a small app around one component.
export const GUIDES = 'guide--'
const guides: Record<Framework, Record<string, () => Promise<any>>> = {
  react: import.meta.glob('../guides/react/*.tsx'),
  vue: import.meta.glob('../guides/vue/*.vue'),
  svelte: import.meta.glob('../guides/svelte/*.svelte'),
  solid: import.meta.glob('../guides/solid/*.tsx'),
  angular: import.meta.glob('../guides/angular/*.ts'),
  web: import.meta.glob('../guides/web/*.ts'),
}

/** The loader for one example (a uispace component's demo, or a UI SDK primitive's example). */
export function loader(fw: Framework, name: string) {
  if (name.startsWith(GUIDES)) return guides[fw][`../guides/${fw}/${name}.${EXT[fw]}`]
  if (name.startsWith(FORMS)) return forms[fw][`../forms/${fw}/${name}.${EXT[fw]}`]
  return ANIMATED.includes(name.split("--")[0]) ? animated[fw][`../animated/${fw}/${name}.${EXT[fw]}`] : modules[fw][`./${fw}/${name}.${EXT[fw]}`]
}
