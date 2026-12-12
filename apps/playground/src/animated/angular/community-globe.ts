// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CommunityGlobe } from '@registry/angular/community-globe'
import { useLog } from '../../components/angular/log'
import { worldAtlas, communityMembers } from '../items'

@Component({
  selector: 'demo-community-globe',
  imports: [CommunityGlobe],
  template: `
    <uv-community-globe [heading]="'Our community'" [subheading]="'Members everywhere, and who is up right now.'" [geo]="worldAtlas" [members]="communityMembers" (select)="onSelect($event)"></uv-community-globe>
  `,
})
export class Example {
  protected readonly worldAtlas = worldAtlas
  protected readonly communityMembers = communityMembers
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Facing ${e.id}`)
  }
}
