<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BlogGrid from '@registry/svelte/blog-grid.svelte'
  import { useLog } from '../../components/svelte/log'
  import { posts } from '../items'

  const log = useLog()

</script>

<BlogGrid title={'From the blog'} subtitle={'Notes on motion, physics and shipping components to six frameworks.'} posts={posts} onopen={(e) => log(`Opened ${e.id}`)} />
