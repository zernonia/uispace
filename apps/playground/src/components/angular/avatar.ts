import { Component } from "@angular/core"
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/angular/avatar"

@Component({
  imports: [Avatar, AvatarFallback, AvatarImage],
  template: `
    <div data-slot="row">
      <span uiAvatar>
        <img uiAvatarImage [src]="person.src" [alt]="person.name" />
        <span *uiAvatarFallback
          ><span aria-hidden="true">AL</span
          ><span data-slot="visually-hidden">Ada Lovelace</span></span
        >
      </span>
    </div>
  `,
})
class Example {
  readonly person = {
    name: "Ada Lovelace",
    src: "/demo/avatar.svg",
  }
}

export { Example }
