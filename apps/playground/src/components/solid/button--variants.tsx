import { Button } from "@ui-sdk/solid/button"

function Example() {
  return (
    <div class="bd-grid">
      <div class="bd-cell">
        <Button>Default</Button>
        <code class="bd-caption">default</code>
      </div>
      <div class="bd-cell">
        <Button data-variant="solid">Solid</Button>
        <code class="bd-caption">solid</code>
      </div>
      <div class="bd-cell">
        <Button data-variant="secondary">Secondary</Button>
        <code class="bd-caption">secondary</code>
      </div>
      <div class="bd-cell">
        <Button data-variant="soft">Soft</Button>
        <code class="bd-caption">soft</code>
      </div>
      <div class="bd-cell">
        <Button data-variant="outline">Outline</Button>
        <code class="bd-caption">outline</code>
      </div>
      <div class="bd-cell">
        <Button data-variant="ghost">Ghost</Button>
        <code class="bd-caption">ghost</code>
      </div>
      <div class="bd-cell">
        <Button data-variant="link">Link</Button>
        <code class="bd-caption">link</code>
      </div>
      <div class="bd-cell">
        <Button data-variant="destructive">Delete</Button>
        <code class="bd-caption">destructive</code>
      </div>
      <div class="bd-cell">
        <Button data-variant="destructive-soft">Remove</Button>
        <code class="bd-caption">destructive-soft</code>
      </div>
    </div>
  )
}

export { Example }
