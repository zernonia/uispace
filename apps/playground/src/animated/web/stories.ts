// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStories, type StoriesElement } from '@registry/web/stories'
import { log } from '../../components/web/log'
import { tripStories, storyAuthor, storyFace } from '../items'

export function mount(root: HTMLElement) {
  defineStories()

  const el = document.createElement('us-stories') as StoriesElement
  const apply = () => {
    el.items = tripStories
    el.author = storyAuthor
    el.avatar = storyFace
    el.time = '2 h'
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Story ${e.index + 1}: ${e.item.title}`)
  })
  el.addEventListener('close', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Closed${e.swiped ? " with a swipe" : ""}`)
  })
  el.addEventListener('end', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `That was the last one`)
  })
  root.append(el)
}
