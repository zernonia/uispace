<script>import { Dialog, Checkbox, Switch } from 'bits-ui'; let { dialog } = $props()</script>
<Checkbox.Root checked>x</Checkbox.Root><Switch.Root><Switch.Thumb /></Switch.Root>
{#if dialog}<Dialog.Root open onOpenChange={() => (window.usClosed = true)}><Dialog.Portal><Dialog.Overlay /><Dialog.Content style="position:fixed;top:80px;left:300px;width:460px;padding:24px;background:#fff;z-index:50"><Dialog.Title>Edit</Dialog.Title><div class="in-dialog"></div></Dialog.Content></Dialog.Portal></Dialog.Root>{/if}
