import { Component } from "@angular/core"
import { Button } from "@ui-sdk/angular/button"

@Component({
  imports: [Button],
  template: `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px">
      <button uiButton type="button">Default</button>
      <button uiButton type="button" data-variant="solid">Solid</button>
      <button uiButton type="button" data-variant="secondary">Secondary</button>
      <button uiButton type="button" data-variant="soft">Soft</button>
      <button uiButton type="button" data-variant="outline">Outline</button>
      <button uiButton type="button" data-variant="ghost">Ghost</button>
      <button uiButton type="button" data-variant="link">Link</button>
      <button uiButton type="button" data-variant="destructive">Delete</button>
      <button uiButton type="button" data-variant="destructive-soft">Remove</button>
    </div>
  `,
})
class Example {}

export { Example }
