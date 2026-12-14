// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAppLauncher, type AppLauncherElement } from '@registry/web/app-launcher'
import { log } from '../../components/web/log'
import { apps, actions } from '../items'

export function mount(root: HTMLElement) {
  defineAppLauncher()

  const el = document.createElement('us-app-launcher') as AppLauncherElement
  const apply = () => {
    el.heading = 'Your desktop'
    el.subheading = 'Open an app from the dock.'
    el.apps = apps
    el.actions = actions
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  root.append(el)
}
