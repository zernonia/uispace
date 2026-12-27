import './ngzorro.css'
import '@angular/compiler'
import { Component, provideZonelessChangeDetection, ChangeDetectionStrategy } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { NzButtonModule } from 'ng-zorro-antd/button'; import { NzInputModule } from 'ng-zorro-antd/input'; import { NzCardModule } from 'ng-zorro-antd/card'; import { NzTagModule } from 'ng-zorro-antd/tag'; import { NzAlertModule } from 'ng-zorro-antd/alert'; import { NzModalModule } from 'ng-zorro-antd/modal'
export default async (el: any, dark: boolean, dialog: boolean) => { 
  class App { dialog = dialog; on = true; close() { (window as any).usClosed = true } }
  const C: any = Component({ selector: 'app-x', imports: [NzButtonModule, NzInputModule, NzCardModule, NzTagModule, NzAlertModule, NzModalModule], template: `<button nz-button nzType="primary">Save</button> <button nz-button>Cancel</button><nz-tag>New</nz-tag><input nz-input placeholder="Email"><nz-alert nzType="success" nzMessage="Saved" /><nz-card nzTitle="Title">Card</nz-card>@if (dialog) {<nz-modal [nzVisible]="true" (nzOnCancel)="close()" nzTitle="Edit"><ng-container *nzModalContent><div class="in-dialog"></div></ng-container></nz-modal>}` })(App) ?? App
  el.appendChild(document.createElement('app-x')); await bootstrapApplication(C, { providers: [provideZonelessChangeDetection()] }) }
