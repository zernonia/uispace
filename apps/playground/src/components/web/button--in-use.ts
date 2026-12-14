import "@ui-sdk/web/button"

function mount(root: HTMLElement) {
  root.innerHTML = `
    <div class="bd-scenes">
      <div class="bd-panel">
        <b class="bd-title">Delete this project?</b>
        <p class="bd-text">Its 12 pages and their history go for good.</p>
        <div class="bd-actions">
          <ui-button><button type="button" data-variant="ghost">Cancel</button></ui-button>
          <ui-button><button type="button" data-variant="destructive"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>Delete project</button></ui-button>
        </div>
      </div>
      <div class="bd-panel">
        <div class="bd-toolbar">
          <ui-button><button type="button" data-variant="ghost" data-size="icon-sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" /></svg><span data-slot="sr-only">Bold</span></button></ui-button>
          <ui-button><button type="button" data-variant="ghost" data-size="icon-sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 4h-9" /><path d="M14 20H5" /><path d="M15 4 9 20" /></svg><span data-slot="sr-only">Italic</span></button></ui-button>
          <ui-button><button type="button" data-variant="ghost" data-size="icon-sm"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg><span data-slot="sr-only">Link</span></button></ui-button>
          <div class="bd-spacer"></div>
          <ui-button><button type="button" data-variant="solid" data-size="sm">Publish</button></ui-button>
        </div>
        <div class="bd-actions">
          <ui-button><button type="button" data-variant="secondary"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8h12v12H8z" /><path d="M4 16V4h12" /></svg>Copy link</button></ui-button>
          <ui-button><button type="button" data-variant="solid"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" /><path d="m16 6-4-4-4 4" /><path d="M12 2v13" /></svg>Invite</button></ui-button>
        </div>
      </div>
    </div>
  `
}

export { mount }
