/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SocialPost } from '@registry/react/social-post'
import { useLog } from '../../components/react/log'
import { postImage, reactions, thread, postAvatar } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SocialPost heading={'From the community'} subheading={''} author={'Maya Chen'} avatar={postAvatar} byline={'Design engineer'} time={'2h'} text={'Shipped the blossom picker today: a colour picker that opens like a flower. Petals fold into the centre when you are done.'} image={postImage} reactions={reactions} comments={thread} onFollow={(e) => log(e.following ? 'Following' : 'Unfollowed')} />
  )
}
