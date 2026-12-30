// The number stepper of the Port skill's page, in six frameworks, and the first tries that built and were
// still wrong. Each file exports mount(element, props), which gives back { set, remove }.
type Mount = (el: HTMLElement, props: any) => Promise<Mounted> | Mounted
export interface Mounted { set(props: any): void; remove(): void }
export const MOUNTS: Record<string, () => Promise<{ mount: Mount }>> = {
  react: () => import('./react/mount'),
  vue: () => import('./vue/mount'),
  svelte: () => import('./svelte/mount.svelte'),
  solid: () => import('./solid/mount'),
  angular: () => import('./angular/mount'),
  web: () => import('./web/mount'),
  'solid-first': () => import('./solid/first'),
  'angular-first': () => import('./angular/first'),
}
