// The frameworks, each one's file extension, and how the site gets at their examples: a mounter
// for one framework at a time, a short list of its components, and then one component's examples
// (virtual:demos and virtual:demo, vite.config.ts). There are thousands of examples in all, so
// nothing here ever lists them together.
import type { Framework, Mounter } from '../../playground/src/components/mounter'

export type { Framework, Mounter }
export const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'] as const satisfies readonly Framework[]
export const EXT: Record<Framework, string> = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }

type Example = () => Promise<Record<string, unknown>>
type List = Record<string, () => Promise<{ default: Record<string, Example> }>>
const LISTS: Record<Framework, () => Promise<{ default: List }>> = {
  react: () => import('virtual:demos:react'),
  vue: () => import('virtual:demos:vue'),
  svelte: () => import('virtual:demos:svelte'),
  solid: () => import('virtual:demos:solid'),
  angular: () => import('virtual:demos:angular'),
  web: () => import('virtual:demos:web'),
}

/** The loader for one example in one framework (a uispace demo, or a UI SDK primitive's example), if there is one. */
export async function loaderFor(fw: Framework, name: string): Promise<Example | undefined> {
  const { default: list } = await LISTS[fw]()
  return (await list[name.split('--')[0]]?.())?.default[name]
}

const mounters = new Map<Framework, Promise<Mounter>>()
/** The framework's mounter (its runtime loads with it). */
export function mounterFor(fw: Framework) {
  if (!mounters.has(fw)) mounters.set(fw, import('../../playground/src/components/mounter').then((m) => m.mounter(fw)))
  return mounters.get(fw)!
}
