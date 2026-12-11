// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CodeBlock } from '@registry/angular/code-block'
import { useLog } from '../../components/angular/log'
import { codeSample, cssSample } from '../items'

@Component({
  selector: 'demo-code-block--css',
  imports: [CodeBlock],
  template: `
    <uv-code-block [code]="cssSample" [filename]="'theme.css'" [highlight]="'6-8'" (copied)="onCopied($event)"></uv-code-block>
  `,
})
export class Example {
  protected readonly codeSample = codeSample
  protected readonly cssSample = cssSample
  protected readonly log = useLog()
  protected onCopied(e: any) {
    this.log('Copied the code')
  }
}
