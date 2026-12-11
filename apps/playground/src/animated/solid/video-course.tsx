// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { VideoCourse } from '@registry/solid/video-course'
import { useLog } from '../../components/solid/log'
import { lessons, coursePoster } from '../items'

export function Example() {
  const log = useLog()
  return (
    <VideoCourse heading={'Learn motion'} subheading={'Six short lessons.'} course={'Motion for the web'} lessons={lessons} poster={coursePoster} onComplete={(e) => log(`${e.done} of ${e.total}`)} />
  )
}
