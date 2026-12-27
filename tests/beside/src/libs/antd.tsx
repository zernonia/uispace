import 'antd/dist/reset.css'
import { createRoot } from 'react-dom/client'
import { ConfigProvider, theme, Button, Input, Card, Tag, Checkbox, Alert, Modal, Table, Switch, Badge } from 'antd'
export default (el: any, dark: boolean, dialog: boolean) => createRoot(el).render(<ConfigProvider theme={{ cssVar: {} as any, algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm }}>
  <Button type="primary">Save</Button> <Button>Cancel</Button> <Tag>New</Tag><Badge count={3} /><Checkbox defaultChecked>Agree</Checkbox><Switch defaultChecked /><Input placeholder="Email" /><Alert title="Saved" type="success" />
  <Card title="Card"><h3>Title</h3></Card><Table dataSource={[{ key: 1, a: 'A' }]} columns={[{ title: 'Name', dataIndex: 'a' }]} pagination={false} />
  {dialog && <Modal open onCancel={() => ((window as any).usClosed = true)} title="Edit"><div className="in-dialog" /></Modal>}</ConfigProvider>)
