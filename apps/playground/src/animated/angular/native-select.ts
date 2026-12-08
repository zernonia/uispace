// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NativeSelect } from '@registry/angular/native-select'
import { useLog } from '../../components/angular/log'
import { selectOptions } from '../items'

@Component({
  selector: 'demo-native-select',
  imports: [NativeSelect],
  template: `
    <uv-native-select [options]="selectOptions" [placeholder]="'Framework'" (valueChange)="onValueChange($event)"></uv-native-select>
  `,
})
export class Example {
  protected readonly selectOptions = selectOptions
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Picked ${e.value}`)
  }
}
