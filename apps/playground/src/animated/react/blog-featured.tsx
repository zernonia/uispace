/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BlogFeatured } from '@registry/react/blog-featured'
import { useLog } from '../../components/react/log'
import { featuredPosts } from '../items'

export function Example() {
  const log = useLog()
  return (
    <BlogFeatured heading={'The uispace journal'} subheading={'Field notes on motion design, physics and shipping one library to six frameworks.'} posts={featuredPosts} onOpen={(e) => log(`Opened ${e.id}`)} />
  )
}
