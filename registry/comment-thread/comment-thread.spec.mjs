import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'CommentThread',
  slug: 'comment-thread',
  description: 'A comment thread with avatars, likes that pop and count up, and replies that unfold under their comment.',
  controller: { create: 'createCommentThread', from: '@uispace/core/comment-thread', types: ['ThreadComment'] },
  props: [{ name: 'comments', type: 'ThreadComment[]', sync: 'setComments' }],
  events: [{ name: 'like', type: '{ id: string; liked: boolean }', option: 'onLike' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Unfold or fold the replies under a comment: pass its id.',
      like: 'Like or unlike a comment: pass its id.',
    },
  },
  mount: 'root',
  template: el('ul', { 'data-slot': 'comment-thread', ref: 'root' }, [
    each('c', 'state.comments', 'c.id', el('li', { 'data-slot': 'comment-thread-item', '--i': 'c.i' }, [
      el('article', { 'data-slot': 'comment-thread-comment' }, [
        el('span', { 'data-slot': 'comment-thread-avatar', 'aria-hidden': 'true', '--hue': 'c.hue' }, [when('c.avatar', el('img', { 'data-slot': 'comment-thread-photo', ':src': 'c.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('c.initials')]),
        el('div', { 'data-slot': 'comment-thread-body' }, [
          el('p', { 'data-slot': 'comment-thread-meta' }, [el('b', {}, [text('c.author')]), el('time', {}, [text('c.time')])]),
          el('p', { 'data-slot': 'comment-thread-text' }, [text('c.text')]),
          el('div', { 'data-slot': 'comment-thread-actions' }, [
            el('button', { type: 'button', 'data-slot': 'comment-thread-like', ':aria-pressed': "c.liked ? 'true' : 'false'", '@click': 'controller.like(c.id)' }, [el('span', { 'aria-hidden': 'true' }, ['♥']), text('c.likes')]),
            when('c.hasReplies', el('button', { type: 'button', 'data-slot': 'comment-thread-toggle', ':aria-expanded': "c.open ? 'true' : 'false'", '@click': 'controller.toggle(c.id)' }, [text('c.toggleLabel')])),
          ]),
        ]),
      ]),
      when('c.open', el('ul', { 'data-slot': 'comment-thread-replies' }, [
        each('r', 'c.replies', 'r.id', el('li', { 'data-slot': 'comment-thread-item', '--i': 'r.i' }, [
          el('article', { 'data-slot': 'comment-thread-comment' }, [
            el('span', { 'data-slot': 'comment-thread-avatar', 'aria-hidden': 'true', '--hue': 'r.hue' }, [when('r.avatar', el('img', { 'data-slot': 'comment-thread-photo', ':src': 'r.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('r.initials')]),
            el('div', { 'data-slot': 'comment-thread-body' }, [
              el('p', { 'data-slot': 'comment-thread-meta' }, [el('b', {}, [text('r.author')]), el('time', {}, [text('r.time')])]),
              el('p', { 'data-slot': 'comment-thread-text' }, [text('r.text')]),
              el('div', { 'data-slot': 'comment-thread-actions' }, [
                el('button', { type: 'button', 'data-slot': 'comment-thread-like', ':aria-pressed': "r.liked ? 'true' : 'false'", '@click': 'controller.like(r.id)' }, [el('span', { 'aria-hidden': 'true' }, ['♥']), text('r.likes')]),
              ]),
            ]),
          ]),
        ])),
      ])),
    ])),
  ]),
  demo: { imports: ['thread'], props: { comments: 'thread' }, events: { like: '`${e.liked ? "Liked" : "Unliked"} ${e.id}`' } },
})
