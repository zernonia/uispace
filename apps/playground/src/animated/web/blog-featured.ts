// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBlogFeatured, type BlogFeaturedElement } from '@registry/web/blog-featured'
import { log } from '../../components/web/log'
import { featuredPosts } from '../items'

export function mount(root: HTMLElement) {
  defineBlogFeatured()

  const el = document.createElement('us-blog-featured') as BlogFeaturedElement
  const apply = () => {
    el.heading = 'The uispace journal'
    el.subheading = 'Field notes on motion design, physics and shipping one library to six frameworks.'
    el.posts = featuredPosts
  }
  apply()

  el.addEventListener('open', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  root.append(el)
}
