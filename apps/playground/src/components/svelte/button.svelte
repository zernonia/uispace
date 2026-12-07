<script lang="ts">
  import { Button } from "@ui-sdk/svelte/button"
  import { useLog } from "./log"

  const log = useLog()
</script>

<Button onclick={() => log("Pressed")}>Button</Button>
