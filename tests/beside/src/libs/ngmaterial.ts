import './ngmaterial.css'
import '@angular/compiler'
import { Component, provideZonelessChangeDetection, ChangeDetectionStrategy } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { MatButtonModule } from '@angular/material/button'; import { MatCheckboxModule } from '@angular/material/checkbox'; import { MatCardModule } from '@angular/material/card'; import { MatInputModule } from '@angular/material/input'; import { MatSlideToggleModule } from '@angular/material/slide-toggle'; import { MatChipsModule } from '@angular/material/chips'; import { MatDialog, MatDialogModule } from '@angular/material/dialog'; import { inject } from '@angular/core'
class Dlg {}
const DlgC: any = Component({ selector: 'dlg-x', imports: [MatDialogModule], template: '<h2 mat-dialog-title>Edit</h2><mat-dialog-content><div class="in-dialog"></div></mat-dialog-content>' })(Dlg) ?? Dlg
export default async (el: any, dark: boolean, dialog: boolean) => { document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
  class App { d = inject(MatDialog); constructor() { if (dialog) this.d.open(DlgC, { width: '480px' }) } }
  const C: any = Component({ selector: 'app-x', imports: [MatButtonModule, MatCheckboxModule, MatCardModule, MatInputModule, MatSlideToggleModule, MatChipsModule], template: `<button mat-flat-button>Save</button> <button mat-stroked-button>Cancel</button><mat-chip>New</mat-chip><mat-checkbox [checked]="true">Agree</mat-checkbox><mat-slide-toggle [checked]="true">On</mat-slide-toggle><mat-form-field><mat-label>Email</mat-label><input matInput></mat-form-field><mat-card><mat-card-content>Card</mat-card-content></mat-card>` })(App) ?? App
  el.appendChild(document.createElement('app-x')); await bootstrapApplication(C, { providers: [provideZonelessChangeDetection()] }) }
