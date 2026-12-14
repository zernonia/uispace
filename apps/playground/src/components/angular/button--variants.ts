import { Component } from "@angular/core"
import { Button } from "@ui-sdk/angular/button"

@Component({
  imports: [Button],
  template: `
    <div class="bd-grid">
      <div class="bd-cell">
        <button uiButton type="button">Default</button>
        <code class="bd-caption">default</code>
      </div>
      <div class="bd-cell">
        <button uiButton type="button" data-variant="solid">Solid</button>
        <code class="bd-caption">solid</code>
      </div>
      <div class="bd-cell">
        <button uiButton type="button" data-variant="secondary">Secondary</button>
        <code class="bd-caption">secondary</code>
      </div>
      <div class="bd-cell">
        <button uiButton type="button" data-variant="soft">Soft</button>
        <code class="bd-caption">soft</code>
      </div>
      <div class="bd-cell">
        <button uiButton type="button" data-variant="outline">Outline</button>
        <code class="bd-caption">outline</code>
      </div>
      <div class="bd-cell">
        <button uiButton type="button" data-variant="ghost">Ghost</button>
        <code class="bd-caption">ghost</code>
      </div>
      <div class="bd-cell">
        <button uiButton type="button" data-variant="link">Link</button>
        <code class="bd-caption">link</code>
      </div>
      <div class="bd-cell">
        <button uiButton type="button" data-variant="destructive">Delete</button>
        <code class="bd-caption">destructive</code>
      </div>
      <div class="bd-cell">
        <button uiButton type="button" data-variant="destructive-soft">Remove</button>
        <code class="bd-caption">destructive-soft</code>
      </div>
    </div>
  `,
})
class Example {}

export { Example }
