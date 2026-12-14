// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVideoCourse, type VideoCourseElement } from '@registry/web/video-course'
import { log } from '../../components/web/log'
import { lessons, coursePoster } from '../items'

export function mount(root: HTMLElement) {
  defineVideoCourse()

  const el = document.createElement('us-video-course') as VideoCourseElement
  const apply = () => {
    el.heading = 'Learn motion'
    el.subheading = 'Six short lessons.'
    el.course = 'Motion for the web'
    el.lessons = lessons
    el.poster = coursePoster
  }
  apply()

  el.addEventListener('complete', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.done} of ${e.total}`)
  })
  root.append(el)
}
