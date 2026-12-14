/** @jsxImportSource react */
import { Button } from "@ui-sdk/react/button"

function Example() {
  return (
    <div className="bd-grid">
      <div className="bd-cell">
        <Button>Default</Button>
        <code className="bd-caption">default</code>
      </div>
      <div className="bd-cell">
        <Button data-variant="solid">Solid</Button>
        <code className="bd-caption">solid</code>
      </div>
      <div className="bd-cell">
        <Button data-variant="secondary">Secondary</Button>
        <code className="bd-caption">secondary</code>
      </div>
      <div className="bd-cell">
        <Button data-variant="soft">Soft</Button>
        <code className="bd-caption">soft</code>
      </div>
      <div className="bd-cell">
        <Button data-variant="outline">Outline</Button>
        <code className="bd-caption">outline</code>
      </div>
      <div className="bd-cell">
        <Button data-variant="ghost">Ghost</Button>
        <code className="bd-caption">ghost</code>
      </div>
      <div className="bd-cell">
        <Button data-variant="link">Link</Button>
        <code className="bd-caption">link</code>
      </div>
      <div className="bd-cell">
        <Button data-variant="destructive">Delete</Button>
        <code className="bd-caption">destructive</code>
      </div>
      <div className="bd-cell">
        <Button data-variant="destructive-soft">Remove</Button>
        <code className="bd-caption">destructive-soft</code>
      </div>
    </div>
  )
}

export { Example }
