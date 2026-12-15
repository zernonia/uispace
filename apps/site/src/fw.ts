// The frameworks, each one's file extension, and how the site gets at their examples: a mounter
// and the loaders for one framework at a time, fetched when something first mounts in it. The
// loaders are thousands of entries (one per example and framework), so none of them are in the
// first script, and a visitor reading React never downloads the other five lists.
import type { Framework, Mounter } from '../../playground/src/components/mounter'

export type { Framework, Mounter }
export const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'] as const satisfies readonly Framework[]
export const EXT: Record<Framework, string> = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }

type Loaders = { animated: Record<string, () => Promise<Record<string, unknown>>>; modules: Record<string, () => Promise<Record<string, unknown>>> }
const LISTS: Record<Framework, () => Promise<Loaders>> = {
  react: () => import('./loaders/react'),
  vue: () => import('./loaders/vue'),
  svelte: () => import('./loaders/svelte'),
  solid: () => import('./loaders/solid'),
  angular: () => import('./loaders/angular'),
  web: () => import('./loaders/web'),
}
const lists = new Map<Framework, Promise<Loaders>>()

/** The loader for one example in one framework (a uispace demo, or a UI SDK primitive's example), if there is one. */
export async function loaderFor(fw: Framework, name: string) {
  if (!lists.has(fw)) lists.set(fw, LISTS[fw]())
  const { animated, modules } = await lists.get(fw)!
  return animated[`../../../playground/src/animated/${fw}/${name}.${EXT[fw]}`] ?? modules[`../../../playground/src/components/${fw}/${name}.${EXT[fw]}`]
}

const mounters = new Map<Framework, Promise<Mounter>>()
/** The framework's mounter (its runtime loads with it). */
export function mounterFor(fw: Framework) {
  if (!mounters.has(fw)) mounters.set(fw, import('../../playground/src/components/mounter').then((m) => m.mounter(fw)))
  return mounters.get(fw)!
}
