import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ReactionBar from '../reaction-bar/reaction-bar.spec.mjs'
import Clipboard from '../clipboard/clipboard.spec.mjs'
import CommentThread from '../comment-thread/comment-thread.spec.mjs'

export default defineComponent({
  name: 'SocialPost',
  slug: 'social-post',
  block: 'Social',
  description: 'A social post: author, text and image, reactions, a link to copy, Follow, and the comments under it.',
  controller: { create: 'createSocialPost', from: '@uispace/core/blocks/social-post', types: ['Reaction', 'ThreadComment'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'author', type: 'string', sync: 'setAuthor' },
    { name: 'avatar', type: 'string', sync: 'setAvatar', optional: true },
    { name: 'byline', type: 'string', sync: 'setByline', optional: true },
    { name: 'time', type: 'string', sync: 'setTime' },
    { name: 'text', type: 'string', sync: 'setText' },
    { name: 'image', type: 'string', sync: 'setImage', optional: true },
    { name: 'reactions', type: 'Reaction[]', sync: 'setReactions' },
    { name: 'comments', type: 'ThreadComment[]', sync: 'setComments' },
    { name: 'link', type: 'string', sync: 'setLink', optional: true },
  ],
  events: [
    { name: 'follow', type: '{ following: boolean }', option: 'onFollow' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      follow: 'Follow the author, or unfollow.',
    },
  },
  mount: 'root',
  template: section('social-post', [
    head(),
    el('article', { 'data-slot': 'social-post-card' }, [
      el('header', {}, [
        el('span', { 'data-slot': 'social-post-avatar', 'aria-hidden': 'true' }, [when('state.avatar', el('img', { ':src': 'state.avatar', alt: '', decoding: 'async' })), text('state.initials')]),
        el('div', {}, [el('b', {}, [text('state.author')]), el('small', {}, [text('state.byline'), ' · ', text('state.time')])]),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', ':aria-pressed': "state.following ? 'true' : 'false'", '@click': 'controller.follow()' }, [text('state.followLabel')]),
      ]),
      el('p', { 'data-slot': 'social-post-text' }, [text('state.text')]),
      when('state.image', el('img', { 'data-slot': 'social-post-image', ':src': 'state.image', alt: '', decoding: 'async' })),
      el('footer', {}, [use(ReactionBar, { ':reactions': 'state.reactions' }), use(Clipboard, { ':value': 'state.link' })]),
      el('p', { 'data-slot': 'block-note' }, [text('state.commentsText')]),
      use(CommentThread, { ':comments': 'state.comments' }),
    ]),
  ]),
  demo: { imports: ['postImage', 'reactions', 'thread', 'postAvatar'], props: { heading: "'From the community'", subheading: "''", author: "'Maya Chen'", avatar: 'postAvatar', byline: "'Design engineer'", time: "'2h'", text: "'Shipped the blossom picker today: a colour picker that opens like a flower. Petals fold into the centre when you are done.'", image: 'postImage', reactions: 'reactions', comments: 'thread' }, events: { follow: "e.following ? 'Following' : 'Unfollowed'" } },
})
