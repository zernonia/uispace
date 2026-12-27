import { createRoot } from 'react-dom/client'
import { FluentProvider, webLightTheme, webDarkTheme, Button, Input, Card, Badge, Checkbox, Switch, MessageBar, Dialog, DialogSurface, DialogBody, DialogTitle, DialogContent } from '@fluentui/react-components'
export default (el: any, dark: boolean, dialog: boolean) => createRoot(el).render(<FluentProvider theme={dark ? webDarkTheme : webLightTheme}>
  <Button appearance="primary">Save</Button> <Button>Cancel</Button> <Badge>New</Badge><Checkbox defaultChecked label="Agree" /><Switch defaultChecked /><Input placeholder="Email" /><MessageBar intent="success">Saved</MessageBar><Card>Card</Card>
  {dialog && <Dialog open onOpenChange={() => ((window as any).usClosed = true)}><DialogSurface><DialogBody><DialogTitle>Edit</DialogTitle><DialogContent><div className="in-dialog" /></DialogContent></DialogBody></DialogSurface></Dialog>}</FluentProvider>)
