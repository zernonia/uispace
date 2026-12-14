import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Editable from '../editable/editable.spec.mjs'
import Status from '../status/status.spec.mjs'
import AvatarStack from '../avatar-stack/avatar-stack.spec.mjs'
import ReactionBar from '../reaction-bar/reaction-bar.spec.mjs'
import CommentThread from '../comment-thread/comment-thread.spec.mjs'

export default defineComponent({
  name: 'CollabDoc',
  slug: 'collab-doc',
  block: 'Social',
  description: 'A shared document: rename it in place (it saves), see who is editing, react, and read the comments beside it.',
  controller: { create: 'createCollabDoc', from: '@uispace/core/blocks/collab-doc', types: ['Avatar', 'Reaction', 'ThreadComment'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'editors', type: 'Avatar[]', sync: 'setEditors' },
    { name: 'reactions', type: 'Reaction[]', sync: 'setReactions' },
    { name: 'comments', type: 'ThreadComment[]', sync: 'setComments' },
    { name: 'body', type: 'string[]', sync: 'setBody', optional: true },
  ],
  events: [
    { name: 'rename', type: '{ title: string }', option: 'onRename' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      rename: 'Rename the document: pass the new title.',
    },
  },
  mount: 'root',
  template: section('collab-doc', [
    head(),
    el('div', { 'data-slot': 'collab-doc-grid' }, [
      el('article', { 'data-slot': 'collab-doc-page' }, [
        el('header', {}, [
          use(Editable, { ':value': 'state.title', '@valueChange': 'controller.rename($event.value)' }),
          el('div', {}, [use(Status, { ':status': 'state.status', ':label': 'state.statusLabel' }), use(AvatarStack, { ':items': 'state.editors', ':max': '4' })]),
        ]),
        each('b', 'state.body', 'b.id', el('p', {}, [text('b.t')])),
        el('footer', {}, [use(ReactionBar, { ':reactions': 'state.reactions' })]),
      ]),
      use(CommentThread, { ':comments': 'state.comments' }),
    ]),
  ]),
  demo: { imports: ['boardPeople', 'reactions', 'thread', 'docBody'], props: { heading: "'Write together'", subheading: "'Click the title to rename it.'", title: "'Launch plan: uispace 1.0'", editors: 'boardPeople', reactions: 'reactions', comments: 'thread', body: 'docBody' }, events: { rename: '`Renamed to ${e.title}`' } },
})
