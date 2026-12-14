import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import VideoPlayer from '../video-player/video-player.spec.mjs'
import ProgressRing from '../progress-ring/progress-ring.spec.mjs'

export default defineComponent({
  name: 'VideoCourse',
  slug: 'video-course',
  block: 'Education',
  description: 'A video course: the lesson playing, the lesson list with progress, Mark complete and a course ring.',
  controller: { create: 'createVideoCourse', from: '@uispace/core/blocks/video-course', types: ['Lesson'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'course', type: 'string', sync: 'setCourse' },
    { name: 'lessons', type: 'Lesson[]', sync: 'setLessons' },
    { name: 'poster', type: 'string', sync: 'setPoster', optional: true },
    { name: 'src', type: 'string', sync: 'setSrc', optional: true },
  ],
  events: [
    { name: 'complete', type: '{ id: string; done: number; total: number }', option: 'onComplete' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Play a lesson: pass its id.',
      complete: 'Mark the lesson playing as complete.',
    },
  },
  mount: 'root',
  template: section('video-course', [
    head(),
    el('div', { 'data-slot': 'video-course-grid' }, [
      el('div', { 'data-slot': 'video-course-main' }, [
        use(VideoPlayer, { ':src': 'state.src', ':poster': 'state.poster', ':caption': 'state.caption', ':duration': 'state.duration' }),
        el('div', { 'data-slot': 'block-actions' }, [el('small', {}, [text('state.caption')]), el('button', { type: 'button', 'data-slot': 'button', ':disabled': 'state.curDone', '@click': 'controller.complete()' }, [text('state.markLabel')])]),
      ]),
      panel('lessons', text('state.course'), [
        el('div', { 'data-slot': 'video-course-progress' }, [use(ProgressRing, { ':value': 'state.percent' }), el('b', { 'aria-live': 'polite' }, [text('state.doneText')])]),
        el('ol', { 'data-slot': 'video-course-list' }, [
          each('x', 'state.list', 'x.id', el('li', {}, [el('button', { type: 'button', ':aria-current': "x.on ? 'true' : undefined", ':data-done': "x.finished ? '' : undefined", '@click': 'controller.pick(x.id)' }, [el('span', { 'aria-hidden': 'true' }, [text('x.n')]), el('span', {}, [el('b', {}, [text('x.title')]), el('small', {}, [text('x.meta')])])])])),
        ]),
      ]),
    ]),
  ]),
  demo: { imports: ['lessons', 'coursePoster'], props: { heading: "'Learn motion'", subheading: "'Six short lessons.'", course: "'Motion for the web'", lessons: 'lessons', poster: 'coursePoster' }, events: { complete: '`${e.done} of ${e.total}`' } },
})
