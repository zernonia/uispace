import '@radix-ui/themes/styles.css'
import { createRoot } from 'react-dom/client'
import { Theme, Button, TextField, Card, Badge, Checkbox, Callout, Dialog, Table, Switch, Kbd, Heading } from '@radix-ui/themes'
export default (el: any, dark: boolean, dialog: boolean) => createRoot(el).render(<Theme appearance={dark ? 'dark' : 'light'} hasBackground>
  <Button>Save</Button> <Button variant="outline">Cancel</Button> <Badge>New</Badge><Kbd>K</Kbd><Checkbox defaultChecked /><Switch defaultChecked /><TextField.Root placeholder="Email" /><Callout.Root><Callout.Text>Saved</Callout.Text></Callout.Root>
  <Card><Heading>Title</Heading></Card><Table.Root><Table.Body><Table.Row><Table.Cell>A</Table.Cell></Table.Row></Table.Body></Table.Root>
  {dialog && <Dialog.Root open onOpenChange={() => ((window as any).usClosed = true)}><Dialog.Content><Dialog.Title>Edit</Dialog.Title><Dialog.Description>Phone</Dialog.Description><div className="in-dialog" /></Dialog.Content></Dialog.Root>}</Theme>)
