// The Functions part of the Sound page. Same rules as core-functions.mjs.
const S = '@uispace/sound'
export default [
  { id: 'functions', title: 'Functions', icon: 'code', text: '`createSound` is all most apps need. These are the pieces under it, for a pack editor, a preview button or a sound outside a component.', items: [
    { name: 'CUES, packs', from: S, sig: 'readonly Cue[], Record<PackName, Pack>', text: 'The eleven cues, and the three packs as data.', code: `import { CUES, packs } from '${S}'

CUES.length // → 11
Object.keys(packs) // → ['felt', 'kalimba', 'soft']
packs.soft.tap[0].f // → 540` },
    { name: 'render, room', from: S, dom: true, sig: '(ctx, out: AudioNode, voices: Voice[], time: number, pitch?: number) => void, (ctx, out: AudioNode, amount: number) => AudioNode', text: '`render` plays a cue’s voices on any audio node at a time you choose; a `pitch` of 2 is an octave up. `room` gives a node to play into, with a small room’s echo.', code: `import { packs, render, room } from '${S}'

document.querySelector('button')!.addEventListener('click', () => {
  const ctx = new AudioContext()
  const out = room(ctx, ctx.destination, 0.3)
  render(ctx, out, packs.felt.success, ctx.currentTime)
})` },
    { name: 'isUispace', from: S, dom: true, sig: '(el: Element) => boolean', text: 'Whether an element belongs to a uispace component: the test that decides what is heard.', code: `import { isUispace } from '${S}'

document.addEventListener('click', (e) => {
  if (e.target instanceof Element && isUispace(e.target)) console.log('one of ours')
})` },
  ] },
]
