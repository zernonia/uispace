// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePodcastEpisodes, type PodcastEpisodesElement } from '@registry/web/podcast-episodes'
import { log } from '../../components/web/log'
import { episodes } from '../items'

export function mount(root: HTMLElement) {
  definePodcastEpisodes()

  const el = document.createElement('us-podcast-episodes') as PodcastEpisodesElement
  const apply = () => {
    el.show = 'Spring Loaded · a podcast'
    el.heading = 'Latest episodes'
    el.episodes = episodes
  }
  apply()

  el.addEventListener('play', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.playing ? "Playing" : "Paused"} ${e.id}`)
  })
  root.append(el)
}
