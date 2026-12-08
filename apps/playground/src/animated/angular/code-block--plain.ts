// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CodeBlock } from '@registry/angular/code-block'
import { useLog } from '../../components/angular/log'
import { codeSample } from '../items'

@Component({
  selector: 'demo-code-block--plain',
  imports: [CodeBlock],
  template: `
    <uv-code-block [code]="codeSample" [filename]="'trips.ts'" (copied)="onCopied($event)"></uv-code-block>
  `,
})
export class Example {
  protected readonly codeSample = codeSample
  protected readonly log = useLog()
  protected onCopied(e: any) {
    this.log('Copied the code')
  }
}
