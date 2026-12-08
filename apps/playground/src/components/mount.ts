/// <reference types="vite/client" />
// Mounting any gallery example in any framework: the loaders for every example file and a
// mounter per framework. Shared by the playground gallery and the public site.
import registry from '../animated/index.json'
import names from './names.json'

/** Mounts an example into `el`; returns a function that unmounts it. */
export type Mounter = (el: HTMLElement, mod: Record<string, any>) => () => void

export const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'] as const
export type Framework = (typeof FRAMEWORKS)[number]

// uiverse's own components (demos written by scripts/generate-demos.mjs); Pro ones are marked.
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

// Each example exports one component (usually `Example`); a few export helpers alongside it.
const pick = (mod: Record<string, any>) =>
  mod.default ?? mod.Example ?? mod.mount ?? Object.values(mod).find((v) => typeof v === 'function')

export async function mounter(fw: Framework): Promise<Mounter> {
  switch (fw) {
    case 'react': {
      const [{ createElement }, { flushSync }, { createRoot }] = await Promise.all([import('react'), import('react-dom'), import('react-dom/client')])
      // flushSync: the card is rendered by the time the gallery reports ready.
      return (el, mod) => {
        const root = createRoot(el)
        flushSync(() => root.render(createElement(pick(mod))))
        return () => root.unmount()
      }
    }
    case 'vue': {
      const { createApp } = await import('vue')
      return (el, mod) => {
        const app = createApp(pick(mod))
        app.mount(el)
        return () => app.unmount()
      }
    }
    case 'svelte': {
      const { mount, unmount } = await import('svelte')
      return (el, mod) => {
        const app = mount(pick(mod), { target: el })
        return () => void unmount(app)
      }
    }
    case 'solid': {
      const { render, createComponent } = await import('@solidjs/web')
      return (el, mod) => render(() => createComponent(pick(mod), {}), el)
    }
    case 'angular': {
      await import('@angular/compiler')
      const [{ createComponent }, { createApplication }] = await Promise.all([import('@angular/core'), import('@angular/platform-browser')])
      const app = await createApplication()
      return (el, mod) => {
        const ref = createComponent(pick(mod), { environmentInjector: app.injector, hostElement: el })
        app.attachView(ref.hostView)
        ref.changeDetectorRef.detectChanges()
        return () => ref.destroy()
      }
    }
    case 'web':
      return (el, mod) => {
        const done = pick(mod)(el)
        return () => {
          if (typeof done === 'function') done()
          el.replaceChildren()
        }
      }
  }
}

export const EXT: Record<Framework, string> = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }

/** The loader for one example (a uiverse component's demo, or a UI SDK primitive's example). */
export function loader(fw: Framework, name: string) {
  return ANIMATED.includes(name.split("--")[0]) ? animated[fw][`../animated/${fw}/${name}.${EXT[fw]}`] : modules[fw][`./${fw}/${name}.${EXT[fw]}`]
}
