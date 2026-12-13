import { Component, ApplicationRef, ElementRef, inject, signal } from '@angular/core'
import { bindSwipeDeck, type DeckController } from '@uispace/core/gestures'
import { bindSheet, type SheetController } from '@uispace/core/gestures'
import { bindDragDismiss } from '@uispace/core/gestures'
import { createLayoutGroup, type LayoutGroup } from '@uispace/core/layout'
import { deckCards, sheetRows, photos, snapLabels, SNAPS } from '../data'

class DemoComponent {
  private app = inject(ApplicationRef)
  private host = inject(ElementRef).nativeElement as HTMLElement
  sheetRows = sheetRows; photos = photos; snapLabels = snapLabels; five = [1, 2, 3, 4, 5]
  cards = signal([...deckCards])
  history = signal<typeof deckCards>([])
  selected = signal<string | null>(null)
  snap = signal(0)
  deck!: DeckController
  sheet!: SheetController
  private group!: LayoutGroup
  private unbindPhoto?: () => void
  private q = <T extends HTMLElement>(s: string) => this.host.querySelector<T>(s)!

  ngAfterViewInit() {
    this.deck = bindSwipeDeck(this.q('.deck'), { onSwipe: (id) => {
      const c = this.cards().find((x) => x.id === id)!
      this.history.update((h) => [...h, c]); this.cards.update((cs) => cs.filter((x) => x.id !== id))
    } })
    this.sheet = bindSheet(this.q('.sheet'), { snaps: SNAPS, backdrop: this.q('.sheet-backdrop'), behind: this.q('.behind'), onSnap: (i) => this.snap.set(i) })
    // ApplicationRef.tick() renders synchronously: that is Angular's flush.
    this.group = createLayoutGroup(this.q('.lb'), () => this.app.tick())
  }
  ngOnDestroy() { this.deck?.destroy(); this.sheet?.destroy(); this.group?.destroy(); this.unbindPhoto?.() }
  undo() { const h = this.history(); const c = h[h.length - 1]; if (!c) return; this.history.set(h.slice(0, -1)); this.cards.update((cs) => [c, ...cs]) }
  photo() { return photos.find((p) => p.id === this.selected()) }
  async open(id: string) {
    await this.group.run(() => this.selected.set(id))
    this.unbindPhoto = bindDragDismiss(this.q('.lb-photo'), { backdrop: this.q('.lb-backdrop'), onDismiss: () => this.close() })
  }
  close() { this.unbindPhoto?.(); this.unbindPhoto = undefined; this.group.run(() => this.selected.set(null)) }
}

export const GestureDemo = Component({
  selector: 'gesture-demo',
  template: `
  <div class="demos">
    <section class="panel">
      <h3>Swipe deck</h3>
      <div class="deck">
        @for (c of cards(); track c.id) {
          <article class="dcard" data-card [attr.data-id]="c.id" [style.background]="c.color">
            <span class="stamp like">Like</span><span class="stamp nope">Nope</span>
            <strong>{{ c.title }}</strong><small>{{ c.sub }}</small>
          </article>
        }
        @if (!cards().length) { <p class="empty">That’s every trip.</p> }
      </div>
      <div class="row">
        <button (click)="deck.fling(-1)">Nope</button>
        <button [disabled]="!history().length" (click)="undo()">Undo</button>
        <button (click)="deck.fling(1)">Like</button>
      </div>
    </section>
    <section class="panel">
      <h3>Bottom sheet</h3>
      <div class="phone">
        <div class="behind"><b>Trips</b>@for (n of five; track n) {<i></i>}</div>
        <div class="sheet-backdrop"></div>
        <div class="sheet">
          <div class="grip"></div>
          <strong>Kyoto, 6 nights</strong><small>Drag, flick or pull past the ends</small>
          <ul data-sheet-scroll class="sheet-list">@for (r of sheetRows; track r) {<li>{{ r }}</li>}</ul>
        </div>
      </div>
      <div class="row">
        @for (l of snapLabels; track l; let i = $index) {
          <button [attr.aria-pressed]="snap() === i" (click)="sheet.snapTo(i)">{{ l }}</button>
        }
      </div>
    </section>
    <section class="panel lb">
      <h3>Lightbox</h3>
      <div class="grid">
        @for (p of photos; track p.id) {
          <div class="tile-slot">
            @if (selected() !== p.id) {
              <button class="tile" [attr.data-layout-id]="p.id" [style.background]="p.color" [attr.aria-label]="p.title" (click)="open(p.id)"></button>
            }
          </div>
        }
      </div>
      @if (photo(); as s) {
        <div class="lb-backdrop" (click)="close()"></div>
        <div class="lb-photo" [attr.data-layout-id]="s.id" [style.background]="s.color"><span>{{ s.title }}</span></div>
      }
    </section>
  </div>`,
})(DemoComponent)
