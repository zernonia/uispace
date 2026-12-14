// The frameworks, and each one's file extension, without the loaders for every example
// (playground/src/components/mount.ts holds those: thousands of entries the first paint doesn't
// need, so the site loads that module only when something is about to mount).
import type { Framework } from '../../playground/src/components/mount'

export type { Framework }
export const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'] as const satisfies readonly Framework[]
export const EXT: Record<Framework, string> = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }

let lib: Promise<typeof import('../../playground/src/components/mount')> | undefined
/** The loaders and mounters, fetched the first time something mounts. */
export const mountLib = () => (lib ??= import('../../playground/src/components/mount'))
