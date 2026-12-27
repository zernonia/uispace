
import '@angular/compiler'
import { Component, provideZonelessChangeDetection, ChangeDetectionStrategy } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { ButtonModule } from 'primeng/button'; import { InputTextModule } from 'primeng/inputtext'; import { CardModule } from 'primeng/card'; import { TagModule } from 'primeng/tag'; import { MessageModule } from 'primeng/message'; import { DialogModule } from 'primeng/dialog'; import { providePrimeNG } from 'primeng/config'; import Aura from '@primeuix/themes/aura'
export default async (el: any, dark: boolean, dialog: boolean) => { document.documentElement.classList.toggle('p-dark', dark)
  class App { dialog = dialog; on = true; close() { (window as any).usClosed = true } }
  const C: any = Component({ selector: 'app-x', imports: [ButtonModule, InputTextModule, CardModule, TagModule, MessageModule, DialogModule], template: `<p-button label="Save" /> <p-button label="Cancel" [outlined]="true" /><p-tag value="New" /><input pInputText placeholder="Email"><p-message severity="success">Saved</p-message><p-card header="Title">Card</p-card>@if (dialog) {<p-dialog header="Edit" [visible]="true" (visibleChange)="close()" [modal]="true" [style]="{ width: &quot;480px&quot; }"><div class="in-dialog"></div></p-dialog>}` })(App) ?? App
  el.appendChild(document.createElement('app-x')); await bootstrapApplication(C, { providers: [provideZonelessChangeDetection(), providePrimeNG({ theme: { preset: Aura, options: { darkModeSelector: '.p-dark' } } })] }) }
