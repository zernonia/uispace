import '@mantine/core/styles.css'
import { createRoot } from 'react-dom/client'
import { MantineProvider, Button, TextInput, Card, Badge, Checkbox, Alert, Modal, Table, Switch, Kbd, Title } from '@mantine/core'
export default (el: any, dark: boolean, dialog: boolean) => createRoot(el).render(<MantineProvider forceColorScheme={dark ? 'dark' : 'light'}>
  <Button>Save</Button> <Button variant="default">Cancel</Button> <Badge>New</Badge><Kbd>K</Kbd><Checkbox defaultChecked label="Agree" /><Switch defaultChecked /><TextInput label="Email" /><Alert title="Saved">Ok</Alert>
  <Card withBorder><Title order={3}>Title</Title></Card><Table data={{ head: ['Name'], body: [['A']] }} />
  {dialog && <Modal opened onClose={() => ((window as any).usClosed = true)} title="Edit"><div className="in-dialog" /></Modal>}</MantineProvider>)
