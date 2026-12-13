// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SocialPost } from '@registry/angular/social-post'
import { useLog } from '../../components/angular/log'
import { postImage, reactions, thread, postAvatar } from '../items'

@Component({
  selector: 'demo-social-post',
  imports: [SocialPost],
  template: `
    <us-social-post [heading]="'From the community'" [subheading]="''" [author]="'Maya Chen'" [avatar]="postAvatar" [byline]="'Design engineer'" [time]="'2h'" [text]="'Shipped the blossom picker today: a colour picker that opens like a flower. Petals fold into the centre when you are done.'" [image]="postImage" [reactions]="reactions" [comments]="thread" (follow)="onFollow($event)"></us-social-post>
  `,
})
export class Example {
  protected readonly postImage = postImage
  protected readonly reactions = reactions
  protected readonly thread = thread
  protected readonly postAvatar = postAvatar
  protected readonly log = useLog()
  protected onFollow(e: any) {
    this.log(e.following ? 'Following' : 'Unfollowed')
  }
}
