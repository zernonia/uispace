<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import VideoCourse from '@registry/svelte/video-course.svelte'
  import { useLog } from '../../components/svelte/log'
  import { lessons, coursePoster } from '../items'

  const log = useLog()

</script>

<VideoCourse heading={'Learn motion'} subheading={'Six short lessons.'} course={'Motion for the web'} lessons={lessons} poster={coursePoster} oncomplete={(e) => log(`${e.done} of ${e.total}`)} />
