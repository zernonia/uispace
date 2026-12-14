// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBlogGrid, type BlogGridElement } from '@registry/web/blog-grid'
import { log } from '../../components/web/log'
import { posts } from '../items'

export function mount(root: HTMLElement) {
  defineBlogGrid()

  const el = document.createElement('us-blog-grid') as BlogGridElement
  const apply = () => {
    el.title = 'From the blog'
    el.subtitle = 'Notes on motion, physics and shipping components to six frameworks.'
    el.posts = posts
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  root.append(el)
}
