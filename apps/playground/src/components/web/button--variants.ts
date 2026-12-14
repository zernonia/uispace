import "@ui-sdk/web/button"

function mount(root: HTMLElement) {
  root.innerHTML = `
    <div class="bd-grid">
      <div class="bd-cell">
        <ui-button><button type="button">Default</button></ui-button>
        <code class="bd-caption">default</code>
      </div>
      <div class="bd-cell">
        <ui-button><button type="button" data-variant="solid">Solid</button></ui-button>
        <code class="bd-caption">solid</code>
      </div>
      <div class="bd-cell">
        <ui-button><button type="button" data-variant="secondary">Secondary</button></ui-button>
        <code class="bd-caption">secondary</code>
      </div>
      <div class="bd-cell">
        <ui-button><button type="button" data-variant="soft">Soft</button></ui-button>
        <code class="bd-caption">soft</code>
      </div>
      <div class="bd-cell">
        <ui-button><button type="button" data-variant="outline">Outline</button></ui-button>
        <code class="bd-caption">outline</code>
      </div>
      <div class="bd-cell">
        <ui-button><button type="button" data-variant="ghost">Ghost</button></ui-button>
        <code class="bd-caption">ghost</code>
      </div>
      <div class="bd-cell">
        <ui-button><button type="button" data-variant="link">Link</button></ui-button>
        <code class="bd-caption">link</code>
      </div>
      <div class="bd-cell">
        <ui-button><button type="button" data-variant="destructive">Delete</button></ui-button>
        <code class="bd-caption">destructive</code>
      </div>
      <div class="bd-cell">
        <ui-button><button type="button" data-variant="destructive-soft">Remove</button></ui-button>
        <code class="bd-caption">destructive-soft</code>
      </div>
    </div>
  `
}

export { mount }
