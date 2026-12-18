import { Component, signal } from '@angular/core'
import { ToggleGroup } from '../components/uispace/toggle-group'
import { stages, views } from '../data'

@Component({
  selector: 'app-root',
  imports: [ToggleGroup],
  template: `
    <main>
      <section class="demo">
        <h2>2. Use it</h2>
        <us-toggle-group [items]="views" [value]="view()" (valueChange)="view.set($event.value)" />
        <p>Value: {{ view().join(', ') }}</p>
      </section>
      <section class="demo">
        <h2>3–4. Style it, tune its motion</h2>
        <us-toggle-group class="view-switch" [items]="views" [value]="styled()" (valueChange)="styled.set($event.value)" />
        <p>The class and the springs are in app.css.</p>
      </section>
      <section class="demo">
        <h2>5. Change what it does</h2>
        <us-toggle-group [multiple]="true" [items]="stages" [value]="stage()" (valueChange)="stage.set($event.value)" />
        <p>Several can be on, and the last one stays on: {{ stage().join(', ') }}</p>
      </section>
    </main>
  `,
})
export class App {
  views = views
  stages = stages
  view = signal(['grid'])
  styled = signal(['grid'])
  stage = signal(['todo'])
}
