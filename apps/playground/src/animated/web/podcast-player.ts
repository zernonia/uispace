// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePodcastPlayer, type PodcastPlayerElement } from '@registry/web/podcast-player'
import { log } from '../../components/web/log'
import { demoTone, playerEpisodes } from '../items'

export function mount(root: HTMLElement) {
  definePodcastPlayer()

  const el = document.createElement('us-podcast-player') as PodcastPlayerElement
  const apply = () => {
    el.heading = 'Listen'
    el.subheading = 'New episodes every Thursday.'
    el.show = 'Spring Loaded'
    el.src = demoTone
    el.episodes = playerEpisodes
  }
  apply()

  el.addEventListener('pick', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Episode ${e.id}`)
  })
  root.append(el)
}
