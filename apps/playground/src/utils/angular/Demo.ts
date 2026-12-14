import { Component, ElementRef, inject, signal } from '@angular/core'
import { injectMagicKeys, injectHotkey, injectElementSize, injectLocalStorage, injectSpring, injectMediaQuery, injectDark, injectNow } from '@uispace/angular'

class Demo {
  round = Math.round
  keys = injectMagicKeys()
  hits = signal(0)
  private host = inject(ElementRef).nativeElement as HTMLElement
  size = injectElementSize(() => this.host.querySelector<HTMLElement>('.ud-box'))
  count = injectLocalStorage('ud-count', 0)
  spring = injectSpring(0)
  wide = injectMediaQuery('(min-width: 600px)')
  dark = injectDark({ storageKey: 'ud-scheme' })
  now = injectNow({ interval: 200 })
  constructor() { injectHotkey('mod+k', () => this.hits.update((h) => h + 1)) }
  inc() { this.count.set((c) => c + 1) }
}


export const UtilsDemo = Component({
  selector: 'utils-demo',
  template: `
    <div class="ud">
      <p data-out="keys">{{ keys().pressed.join('+') }}</p>
      <p data-out="hotkey">{{ hits() }}</p>
      <div class="ud-box"><span data-out="width">{{ round(size().width) }}</span></div>
      <button type="button" data-act="count" (click)="inc()">{{ count.state() }}</button>
      <button type="button" data-act="spring" (click)="spring.set(100)">Spring</button>
      <p data-out="spring">{{ round(spring.state().value) }}</p>
      <p data-out="wide">{{ wide() ? 'yes' : 'no' }}</p>
      <button type="button" data-act="dark" (click)="dark.toggle()">Dark</button>
      <p data-out="dark">{{ '' + dark.state().dark }}</p>
      <p data-out="now">{{ now().getTime() }}</p>
    </div>`,
})(Demo)
