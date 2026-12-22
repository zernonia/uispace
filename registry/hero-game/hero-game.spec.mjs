import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'HeroGame',
  slug: 'hero-game',
  block: 'Hero',
  description: 'A hero with a game in it: tap numbers until they make ten, fill the ten-frame and earn a star.',
  controller: { create: 'createHeroGame', from: '@uispace/core/blocks/hero-game', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'primary', type: 'string', sync: 'setPrimary', optional: true },
    { name: 'secondary', type: 'string', sync: 'setSecondary', optional: true },
    { name: 'note', type: 'string', sync: 'setNote', optional: true },
    { name: 'goal', type: 'number', sync: 'setGoal', optional: true },
    { name: 'rounds', type: 'number[][]', sync: 'setRounds' },
    { name: 'cheers', type: 'string[]', sync: 'setCheers', optional: true },
    { name: 'prompt', type: 'string', sync: 'setPrompt', optional: true },
    { name: 'over', type: 'string', sync: 'setOver', optional: true },
  ],
  events: [
    { name: 'action', type: "{ action: 'primary' | 'secondary' }", option: 'onAction' },
    { name: 'win', type: '{ round: number; numbers: number[] }', option: 'onWin' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      tap: 'Put a number in or take it out: pass its position, from 0.',
      act: 'Follow a button: pass "primary" or "secondary".',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'hero-game', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'hero-game-layout' }, [
      el('div', { 'data-slot': 'hero-game-copy' }, [
        el('h1', {}, [text('state.heading')]),
        when('state.subheading', el('p', { 'data-slot': 'hero-game-subheading' }, [text('state.subheading')])),
        el('div', { 'data-slot': 'hero-game-actions' }, [
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'lg', '@click': "controller.act('primary')" }, [text('state.primary')]),
          when('state.secondary', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'lg', '@click': "controller.act('secondary')" }, [text('state.secondary')])),
        ]),
        when('state.note', el('p', { 'data-slot': 'hero-game-note' }, [text('state.note')])),
      ]),
      el('div', { 'data-slot': 'hero-game-board', ':data-won': "state.won ? '' : undefined" }, [
        el('header', {}, [el('h2', {}, [text('state.prompt')]), el('p', { 'data-slot': 'hero-game-stars' }, [el('i', { 'aria-hidden': 'true' }, ['★']), text('state.starsLabel')])]),
        el('div', { 'data-slot': 'hero-game-frame', 'aria-hidden': 'true' }, [each('c', 'state.cells', 'c.id', el('span', { ':data-c': 'c.c', ':data-on': "c.on ? '' : undefined" }, []))]),
        el('div', { 'data-slot': 'hero-game-numbers', role: 'group', ':aria-label': 'state.prompt' }, [
          each('n', 'state.numbers', 'n.id', el('button', { type: 'button', ':data-c': 'n.c', '--i': 'n.i', ':aria-pressed': "n.on ? 'true' : 'false'", '@click': 'controller.tap(n.i)' }, [text('n.n')])),
        ]),
        el('p', { 'data-slot': 'hero-game-message', role: 'status' }, [text('state.message')]),
      ]),
    ]),
  ]),
  demo: { imports: ['gameRounds', 'gameCheers'], props: { heading: "'Maths that feels like playing'", subheading: "'Ten-minute games about numbers, shapes and patterns, for ages 4 to 11. Try this one.'", primary: "'Play free'", secondary: "'For schools'", note: "'No ads. No streaks. No shouting.'", rounds: 'gameRounds', cheers: 'gameCheers' }, events: { action: '`Clicked ${e.action}`', win: '`${e.numbers.join(" + ")} makes ten`' } },
})
