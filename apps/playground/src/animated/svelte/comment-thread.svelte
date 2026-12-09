<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CommentThread from '@registry/svelte/comment-thread.svelte'
  import { useLog } from '../../components/svelte/log'
  import { thread } from '../items'

  const log = useLog()

</script>

<CommentThread comments={thread} onlike={(e) => log(`${e.liked ? "Liked" : "Unliked"} ${e.id}`)} />
