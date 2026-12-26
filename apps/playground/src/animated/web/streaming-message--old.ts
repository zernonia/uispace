// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStreamingMessage, type StreamingMessageElement } from '@registry/web/streaming-message'
import { log } from '../../components/web/log'
import { streamAnswers } from '../items'

export function mount(root: HTMLElement) {
  defineStreamingMessage()
  let at = 0
  const el = document.createElement('us-streaming-message') as StreamingMessageElement
  const apply = () => {
    el.answers = streamAnswers
    el.index = at
    el.writeIn = false
  }
  apply()

  el.addEventListener('retry', (event) => {
    const e = (event as CustomEvent).detail
    at = at === 1 ? 0 : 1
    apply()
    log(root, `Trying again`)
  })
  el.addEventListener('rate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.value ? "Rated " + e.value : "Rating removed"}`)
  })
  el.addEventListener('answerchange', (event) => {
    const e = (event as CustomEvent).detail
    at = e.index
    apply()
    log(root, `Answer ${e.index + 1}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chatlog"
  scene.innerHTML = "<p class=\"scene-ask\">Which spring should I use for a drawer?</p><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
