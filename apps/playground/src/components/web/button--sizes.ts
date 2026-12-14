import "@ui-sdk/web/button"

function mount(root: HTMLElement) {
  root.innerHTML = `
    <div class="bd-rows">
      <div class="bd-row">
        <div class="bd-cell">
          <ui-button><button type="button" data-size="sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Small</button></ui-button>
          <code class="bd-caption">sm</code>
        </div>
        <div class="bd-cell">
          <ui-button><button type="button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Default</button></ui-button>
          <code class="bd-caption">default</code>
        </div>
        <div class="bd-cell">
          <ui-button><button type="button" data-size="lg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg>Large</button></ui-button>
          <code class="bd-caption">lg</code>
        </div>
      </div>
      <div class="bd-row">
        <div class="bd-cell">
          <ui-button><button type="button" data-size="icon-sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></button></ui-button>
          <code class="bd-caption">icon-sm</code>
        </div>
        <div class="bd-cell">
          <ui-button><button type="button" data-size="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></button></ui-button>
          <code class="bd-caption">icon</code>
        </div>
        <div class="bd-cell">
          <ui-button><button type="button" data-size="icon-lg"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="M12 5v14" /></svg><span data-slot="sr-only">Add</span></button></ui-button>
          <code class="bd-caption">icon-lg</code>
        </div>
      </div>
    </div>
  `
}

export { mount }
