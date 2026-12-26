// Generated from registry/swipe-deck/swipe-deck.spec.mjs: edit the spec, then run `pnpm generate`.
// A stack of cards you throw left or right; the stack behind follows your drag and undo flies a card back in.
// Slot "card": <ng-template #card let-item>…</ng-template>
// Slot "empty": an element with slot="empty"
import { afterNextRender, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createSwipeDeck, type SwipeDeckItem, type SwipeDeckSwipe } from '@uispace/core/swipe-deck'

@Component({
  selector: 'us-swipe-deck',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="swipe-deck" data-us [attr.class]="hostClass()">
      <div data-slot="swipe-deck-stack">
        @for (item of state().cards; track item.id) {
          <article data-slot="swipe-deck-card" data-card [attr.data-id]="item.id" [style.--swipe-deck-card-color]="item.color">
            @if (item.image) {
              <img data-slot="swipe-deck-card-image" alt draggable="false" decoding="async" [attr.src]="item.image" />
            }
            @if (cardTemplate(); as template) {
              <ng-container *ngTemplateOutlet="template; context: { $implicit: item }" />
            } @else {
              <h3 data-slot="swipe-deck-card-title">{{ item.title }}</h3>
              <p data-slot="swipe-deck-card-subtitle">{{ item.subtitle }}</p>
            }
          </article>
        }
        @if (state().cards.length === 0) {
          <p data-slot="swipe-deck-empty">
            <ng-content select="[slot=empty]">
              That’s every card.
            </ng-content>
          </p>
        }
      </div>
      <div data-slot="swipe-deck-actions">
        <button type="button" data-slot="button" [disabled]="state().cards.length === 0" (click)="controller.fling(-1)">Nope</button>
        <button type="button" data-slot="button" data-variant="ghost" [disabled]="!state().canUndo" (click)="controller.undo()">Undo</button>
        <button type="button" data-slot="button" data-variant="solid" [disabled]="state().cards.length === 0" (click)="controller.fling(1)">Like</button>
      </div>
    </div>
  `,
})
export class SwipeDeck {
  readonly items = input.required<SwipeDeckItem[]>()
  readonly swipe = output<SwipeDeckSwipe>()
  readonly undo = output<SwipeDeckSwipe>()
  /** The class on <us-swipe-deck>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })
  readonly cardTemplate = contentChild<TemplateRef<{ $implicit: SwipeDeckItem }>>('card')

  protected readonly controller = createSwipeDeck({
    items: [] as SwipeDeckItem[],
    onSwipe: (event) => this.swipe.emit(event),
    onUndo: (event) => this.undo.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="swipe-deck-stack"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'swipe-deck', controller: this.controller, agent: {'actions':{'fling':'Swipe the top card away: pass 1 for right, -1 for left.','undo':'Bring the last card back.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
