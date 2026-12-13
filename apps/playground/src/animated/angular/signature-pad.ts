// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SignaturePad } from '@registry/angular/signature-pad'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-signature-pad',
  imports: [SignaturePad],
  template: `
    <div class="demo-scene scene-doc">
      <p class="scene-text"><b>Freelance agreement</b> I accept the scope, the fee of $4,800 and the dates above.</p>
      <us-signature-pad (change)="onChange($event)"></us-signature-pad>
      <p class="scene-hint">Sign with a mouse, a finger or a pen</p>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(e.empty ? 'Cleared' : 'Signed')
  }
}
