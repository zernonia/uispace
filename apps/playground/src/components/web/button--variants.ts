import "@ui-sdk/web/button"

function mount(root: HTMLElement) {
  root.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px">
      <ui-button><button type="button">Default</button></ui-button>
      <ui-button><button type="button" data-variant="solid">Solid</button></ui-button>
      <ui-button><button type="button" data-variant="secondary">Secondary</button></ui-button>
      <ui-button><button type="button" data-variant="soft">Soft</button></ui-button>
      <ui-button><button type="button" data-variant="outline">Outline</button></ui-button>
      <ui-button><button type="button" data-variant="ghost">Ghost</button></ui-button>
      <ui-button><button type="button" data-variant="link">Link</button></ui-button>
      <ui-button><button type="button" data-variant="destructive">Delete</button></ui-button>
      <ui-button><button type="button" data-variant="destructive-soft">Remove</button></ui-button>
    </div>
  `
}

export { mount }
