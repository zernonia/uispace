/** @jsxImportSource react */
import { Button } from "@ui-sdk/react/button"

function Example() {
  return (
    <div className="bd-rows">
      <div className="bd-row">
        <div className="bd-cell">
          <Button data-size="sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Small</Button>
          <code className="bd-caption">sm</code>
        </div>
        <div className="bd-cell">
          <Button><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Default</Button>
          <code className="bd-caption">default</code>
        </div>
        <div className="bd-cell">
          <Button data-size="lg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Large</Button>
          <code className="bd-caption">lg</code>
        </div>
      </div>
      <div className="bd-row">
        <div className="bd-cell">
          <Button data-size="icon-sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></Button>
          <code className="bd-caption">icon-sm</code>
        </div>
        <div className="bd-cell">
          <Button data-size="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></Button>
          <code className="bd-caption">icon</code>
        </div>
        <div className="bd-cell">
          <Button data-size="icon-lg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></Button>
          <code className="bd-caption">icon-lg</code>
        </div>
      </div>
    </div>
  )
}

export { Example }
