// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AiResearch } from '@registry/angular/ai-research'
import { useLog } from '../../components/angular/log'
import { thought, researchAnswer, sourceLinks, promptModels } from '../items'

@Component({
  selector: 'demo-ai-research',
  imports: [AiResearch],
  template: `
    <uv-ai-research [heading]="'Research'" [subheading]="'Ask anything about building components.'" [thought]="thought" [answer]="researchAnswer" [sources]="sourceLinks" [models]="promptModels" (ask)="onAsk($event)"></uv-ai-research>
  `,
})
export class Example {
  protected readonly thought = thought
  protected readonly researchAnswer = researchAnswer
  protected readonly sourceLinks = sourceLinks
  protected readonly promptModels = promptModels
  protected readonly log = useLog()
  protected onAsk(e: any) {
    this.log(`Asked: ${e.text}`)
  }
}
