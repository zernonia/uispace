// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLimelightNav, type LimelightNavElement } from '@registry/web/limelight-nav'
import { log } from '../../components/web/log'
import { limelightItems } from '../items'

export function mount(root: HTMLElement) {
  defineLimelightNav()

  const el = document.createElement('us-limelight-nav') as LimelightNavElement
  const apply = () => {
    el.items = limelightItems
    el.value = 'likes'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Went to ${e.value}`)
  })
  root.append(el)
}
