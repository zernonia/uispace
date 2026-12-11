import "@ui-sdk/web/avatar"

const person = {
  name: "Ada Lovelace",
  src: "/demo/avatar.svg",
}

function mount(root: HTMLElement) {
  root.innerHTML = `
    <div data-slot="row">
      <ui-avatar>
        <img src="${person.src}" alt="${person.name}" />
        <ui-avatar-fallback><span aria-hidden="true">AL</span><span data-slot="visually-hidden">Ada Lovelace</span></ui-avatar-fallback>
      </ui-avatar>
    </div>
  `
}

export { mount }
