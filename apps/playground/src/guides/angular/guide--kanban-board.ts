import { afterNextRender, Component, signal } from '@angular/core'
import { Kanban } from '@registry/angular/kanban'
import { add, load, move, save } from '../shared/board'

@Component({
  selector: 'app-board',
  imports: [Kanban],
  template: `
    <div class="board">
      <form class="board-add" (submit)="addCard($event, title)">
        <input #title data-slot="input" aria-label="New card" placeholder="Add a card" />
        <button type="submit" data-slot="button" data-variant="solid">Add</button>
      </form>
      <us-kanban [columns]="columns()" (move)="moved($event)" />
    </div>
  `,
})
export class Board {
  readonly columns = signal<ReturnType<typeof load>>([])

  constructor() {
    // Read after rendering: the server has no localStorage.
    afterNextRender(() => this.columns.set(load()))
  }

  moved(event: Parameters<typeof move>[1]) {
    this.columns.set(save(move(this.columns(), event)))
  }

  addCard(event: Event, title: HTMLInputElement) {
    event.preventDefault()
    if (title.value.trim()) this.columns.set(save(add(this.columns(), title.value.trim())))
    title.value = ''
  }
}
