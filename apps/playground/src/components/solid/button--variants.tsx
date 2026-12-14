import { Button } from "@ui-sdk/solid/button"

function Example() {
  return (
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px">
      <Button>Default</Button>
      <Button data-variant="solid">Solid</Button>
      <Button data-variant="secondary">Secondary</Button>
      <Button data-variant="soft">Soft</Button>
      <Button data-variant="outline">Outline</Button>
      <Button data-variant="ghost">Ghost</Button>
      <Button data-variant="link">Link</Button>
      <Button data-variant="destructive">Delete</Button>
      <Button data-variant="destructive-soft">Remove</Button>
    </div>
  )
}

export { Example }
