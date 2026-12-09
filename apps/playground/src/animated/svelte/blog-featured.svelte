<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BlogFeatured from '@registry/svelte/blog-featured.svelte'
  import { useLog } from '../../components/svelte/log'
  import { featuredPosts } from '../items'

  const log = useLog()

</script>

<BlogFeatured heading={'The uiverse journal'} subheading={'Field notes on motion design, physics and shipping one library to six frameworks.'} posts={featuredPosts} onopen={(e) => log(`Opened ${e.id}`)} />
