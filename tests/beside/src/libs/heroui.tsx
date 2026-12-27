import './heroui.css'
import { createRoot } from 'react-dom/client'
import { Button, Input, Card, Chip, Alert, Modal, Kbd, Checkbox, Switch, TextField, Label } from '@heroui/react'
export default (el: any, dark: boolean, dialog: boolean) => { document.documentElement.classList.add(dark ? 'dark' : 'light'); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; createRoot(el).render(<>
  <Button>Save</Button> <Button variant="secondary">Cancel</Button> <Chip>New</Chip><Kbd>K</Kbd><Checkbox defaultSelected><Checkbox.Control><Checkbox.Indicator /></Checkbox.Control><Checkbox.Content><Label>Agree</Label></Checkbox.Content></Checkbox><Switch defaultSelected><Switch.Control><Switch.Thumb /></Switch.Control></Switch><TextField><Label>Email</Label><Input placeholder="Email" /></TextField><Alert status="success"><Alert.Indicator /><Alert.Content><Alert.Title>Saved</Alert.Title></Alert.Content></Alert>
  <Card><Card.Header><Card.Title>Title</Card.Title></Card.Header><Card.Content>Card</Card.Content></Card>
  {dialog && <Modal defaultOpen><Button>Open</Button><Modal.Backdrop><Modal.Container><Modal.Dialog><Modal.Header><Modal.Heading>Edit</Modal.Heading></Modal.Header><Modal.Body><div className="in-dialog" /></Modal.Body></Modal.Dialog></Modal.Container></Modal.Backdrop></Modal>}</>) }
