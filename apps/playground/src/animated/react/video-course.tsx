/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { VideoCourse } from '@registry/react/video-course'
import { useLog } from '../../components/react/log'
import { lessons, coursePoster } from '../items'

export function Example() {
  const log = useLog()
  return (
    <VideoCourse heading={'Learn motion'} subheading={'Six short lessons.'} course={'Motion for the web'} lessons={lessons} poster={coursePoster} onComplete={(e) => log(`${e.done} of ${e.total}`)} />
  )
}
