<script>import { Button, Input, Card, Badge, Checkbox, Alert, Modal, Toggle, Kbd } from 'flowbite-svelte'; let { dialog } = $props(); let open = $state(true)</script>
<Button>Save</Button> <Button color="alternative">Cancel</Button> <Badge>New</Badge><Kbd>K</Kbd><Checkbox checked>Agree</Checkbox><Toggle checked /><Input placeholder="Email" /><Alert color="green">Saved</Alert><Card class="p-4">Card</Card>
{#if dialog}<Modal title="Edit" bind:open><div class="in-dialog"></div></Modal>{/if}
