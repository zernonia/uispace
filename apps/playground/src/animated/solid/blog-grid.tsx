// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BlogGrid } from '@registry/solid/blog-grid'
import { useLog } from '../../components/solid/log'
import { posts } from '../items'

export function Example() {
  const log = useLog()
  return (
    <BlogGrid title={'From the blog'} subtitle={'Notes on motion, physics and shipping components to six frameworks.'} posts={posts} onOpen={(e) => log(`Opened ${e.id}`)} />
  )
}
