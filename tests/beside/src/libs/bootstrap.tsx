import 'bootstrap/dist/css/bootstrap.css'
import { createRoot } from 'react-dom/client'
import { Button, Form, Card, Badge, Alert, Modal, Table } from 'react-bootstrap'
export default (el: any, dark: boolean, dialog: boolean) => { document.documentElement.dataset.bsTheme = dark ? 'dark' : 'light'; createRoot(el).render(<>
  <Button>Save</Button> <Button variant="outline-secondary">Cancel</Button> <Badge>New</Badge><kbd>K</kbd><Form.Check defaultChecked label="Agree" /><Form.Control placeholder="Email" /><Alert variant="success">Saved</Alert><Card body><h3>Title</h3></Card><Table><tbody><tr><td>A</td></tr></tbody></Table>
  {dialog && <Modal show onHide={() => ((window as any).usClosed = true)}><Modal.Header><Modal.Title>Edit</Modal.Title></Modal.Header><Modal.Body><div className="in-dialog" /></Modal.Body></Modal>}</>) }
