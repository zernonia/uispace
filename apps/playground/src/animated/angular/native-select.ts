// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NativeSelect } from '@registry/angular/native-select'
import { useLog } from '../../components/angular/log'
import { selectOptions } from '../items'

@Component({
  selector: 'demo-native-select',
  imports: [NativeSelect],
  template: `
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">New project</small><b>Which framework do you use?</b>
      <us-native-select [options]="selectOptions" [placeholder]="'Framework'" (valueChange)="onValueChange($event)"></us-native-select>
      <p class="scene-hint">We copy the components in that framework’s idiom.</p>
    </div>
  `,
})
export class Example {
  protected readonly selectOptions = selectOptions
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Picked ${e.value}`)
  }
}
