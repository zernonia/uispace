/** @jsxImportSource react */
import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/react/avatar"

const person = {
  name: "Ada Lovelace",
  src: "/demo/avatar.svg",
}

export function Example() {
  return (
    <div data-slot="row">
      <Avatar>
        <AvatarImage src={person.src} alt={person.name} />
        <AvatarFallback>
          <span aria-hidden="true">AL</span>
          <span data-slot="visually-hidden">Ada Lovelace</span>
        </AvatarFallback>
      </Avatar>
    </div>
  )
}
