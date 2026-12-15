// A mounter per framework, and nothing else: the public site loads this without the loaders for
// every example (mount.ts), which it fetches one framework at a time.

/** Mounts an example into `el`; returns a function that unmounts it. */
export type Mounter = (el: HTMLElement, mod: Record<string, any>) => () => void

export const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'] as const
export type Framework = (typeof FRAMEWORKS)[number]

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
