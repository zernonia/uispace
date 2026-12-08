// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SignaturePad } from '@registry/angular/signature-pad'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-signature-pad',
  imports: [SignaturePad],
  template: `
    <uv-signature-pad (change)="onChange($event)"></uv-signature-pad>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(e.empty ? 'Cleared' : 'Signed')
  }
}
