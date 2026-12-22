// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroGame } from '@registry/angular/hero-game'
import { useLog } from '../../components/angular/log'
import { gameRounds, gameCheers } from '../items'

@Component({
  selector: 'demo-hero-game',
  imports: [HeroGame],
  template: `
    <us-hero-game [heading]="'Maths that feels like playing'" [subheading]="'Ten-minute games about numbers, shapes and patterns, for ages 4 to 11. Try this one.'" [primary]="'Play free'" [secondary]="'For schools'" [note]="'No ads. No streaks. No shouting.'" [rounds]="gameRounds" [cheers]="gameCheers" (action)="onAction($event)" (win)="onWin($event)"></us-hero-game>
  `,
})
export class Example {
  protected readonly gameRounds = gameRounds
  protected readonly gameCheers = gameCheers
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
  protected onWin(e: any) {
    this.log(`${e.numbers.join(" + ")} makes ten`)
  }
}
