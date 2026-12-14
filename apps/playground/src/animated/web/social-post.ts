// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSocialPost, type SocialPostElement } from '@registry/web/social-post'
import { log } from '../../components/web/log'
import { postImage, reactions, thread, postAvatar } from '../items'

export function mount(root: HTMLElement) {
  defineSocialPost()

  const el = document.createElement('us-social-post') as SocialPostElement
  const apply = () => {
    el.heading = 'From the community'
    el.subheading = ''
    el.author = 'Maya Chen'
    el.avatar = postAvatar
    el.byline = 'Design engineer'
    el.time = '2h'
    el.text = 'Shipped the blossom picker today: a colour picker that opens like a flower. Petals fold into the centre when you are done.'
    el.image = postImage
    el.reactions = reactions
    el.comments = thread
  }
  apply()

  el.addEventListener('follow', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.following ? 'Following' : 'Unfollowed')
  })
  root.append(el)
}
