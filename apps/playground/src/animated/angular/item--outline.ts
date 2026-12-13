// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Item } from '@registry/angular/item'

@Component({
  selector: 'demo-item--outline',
  imports: [Item],
  template: `
    <us-item [variant]="'outline'"><span>WebGL · updated 2 hours ago</span><span slot="media" class="item-demo-avatar">AU</span><span slot="title">Aurora</span><button slot="actions" data-slot="button" data-variant="outline" type="button">Open</button></us-item>
  `,
})
export class Example {

}
