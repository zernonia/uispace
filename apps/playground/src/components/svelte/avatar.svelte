<script lang="ts">
  import { Avatar, AvatarFallback, AvatarImage } from "@ui-sdk/svelte/avatar"

  const person = {
    name: "Ada Lovelace",
    src: "/demo/avatar.svg",
  }
</script>

<div data-slot="row">
  <Avatar>
    <AvatarImage src={person.src} alt={person.name} />
    <AvatarFallback
      ><span aria-hidden="true">AL</span><span data-slot="visually-hidden"
        >Ada Lovelace</span
      ></AvatarFallback
    >
  </Avatar>
</div>
