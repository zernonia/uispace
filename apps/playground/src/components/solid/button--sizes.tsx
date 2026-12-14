import { Button } from "@ui-sdk/solid/button"

function Example() {
  return (
    <div class="bd-rows">
      <div class="bd-row">
        <div class="bd-cell">
          <Button data-size="sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Small</Button>
          <code class="bd-caption">sm</code>
        </div>
        <div class="bd-cell">
          <Button><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Default</Button>
          <code class="bd-caption">default</code>
        </div>
        <div class="bd-cell">
          <Button data-size="lg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Large</Button>
          <code class="bd-caption">lg</code>
        </div>
      </div>
      <div class="bd-row">
        <div class="bd-cell">
          <Button data-size="icon-sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></Button>
          <code class="bd-caption">icon-sm</code>
        </div>
        <div class="bd-cell">
          <Button data-size="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></Button>
          <code class="bd-caption">icon</code>
        </div>
        <div class="bd-cell">
          <Button data-size="icon-lg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></Button>
          <code class="bd-caption">icon-lg</code>
        </div>
      </div>
    </div>
  )
}

export { Example }
