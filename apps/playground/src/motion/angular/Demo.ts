import { Component, ApplicationRef, ElementRef, inject, signal } from '@angular/core'
import { MotionDirective } from '@uiverse/angular'
import { createLayoutGroup, type LayoutGroup } from '@uiverse/core/layout'
import { cards, notesFactory, basics, noteMotion } from '../../shared/data'
const { make: makeNote, initial: initialNotes } = notesFactory()

class DemoComponent {
  private app = inject(ApplicationRef)
  private host = inject(ElementRef).nativeElement as HTMLElement
  cards = cards
  noteMotion = noteMotion
  basics = basics
  rotated = signal(false)
  replay = signal(0)
  notes = signal(initialNotes())
  selected = signal<string | null>(null)
  private group?: LayoutGroup

  // ApplicationRef.tick() renders synchronously: that is Angular's flush.
  ngAfterViewInit() { this.group = createLayoutGroup(this.host.querySelector('.shared') as HTMLElement, () => this.app.tick()) }
  ngOnDestroy() { this.group?.destroy() }
  add() { this.notes.update((l) => [makeNote(), ...l]) }
  drop(id: number) { this.notes.update((l) => l.filter((n) => n.id !== id)) }
  pick(id: string | null) { this.group!.run(() => this.selected.set(id)) }
  card() { return cards.find((c) => c.id === this.selected()) }
}

export const AngularDemo = Component({
  selector: 'angular-demo',
  imports: [MotionDirective],
  template: `
  <div class="col">
    <section class="panel">
      <h3>Gestures and springs</h3>
      <div class="stage">
        @for (k of [replay()]; track k) { <div class="blob" [uiMotion]="basics(rotated())"></div> }
      </div>
      <div class="row">
        <button (click)="rotated.set(!rotated())">Rotate</button>
        <button (click)="replay.set(replay() + 1)">Replay</button>
      </div>
    </section>
    <section class="panel">
      <h3>Exit animations</h3>
      <ul class="notes">
        @for (n of notes(); track n.id) {
          <li class="note" [uiMotion]="noteMotion">
            <span>{{ n.text }}</span>
            <button class="x" aria-label="Dismiss" (click)="drop(n.id)">×</button>
          </li>
        }
      </ul>
      <div class="row"><button (click)="add()">Add notification</button></div>
    </section>
    <section class="panel shared">
      <h3>Shared layout</h3>
      <div class="cards">
        @for (c of cards; track c.id) {
          <div class="slot">
            @if (selected() !== c.id) {
              <button class="card" [attr.data-layout-id]="c.id" [style.background]="c.color" (click)="pick(c.id)">{{ c.title }}</button>
            }
          </div>
        }
      </div>
      @if (card(); as s) {
        <div class="sheet" [attr.data-layout-id]="s.id" [style.background]="s.color">
          <strong>{{ s.title }}</strong>
          <small>{{ s.tag }}</small>
          <p>{{ s.body }}</p>
          <button class="close" (click)="pick(null)">Close</button>
        </div>
      }
    </section>
  </div>`,
})(DemoComponent)
