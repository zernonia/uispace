import { createRoot } from 'react-dom/client'
import { ThemeProvider, createTheme, CssBaseline, Button, TextField, Card, CardContent, Chip, Checkbox, Alert, Dialog, DialogTitle, DialogContent, Table, TableBody, TableRow, TableCell, Switch } from '@mui/material'
export default (el: any, dark: boolean, dialog: boolean) => createRoot(el).render(<ThemeProvider theme={createTheme({ cssVariables: true, palette: { mode: dark ? 'dark' : 'light' } })}><CssBaseline />
  <Button variant="contained">Save</Button> <Button variant="outlined">Cancel</Button> <Chip label="New" /><Checkbox defaultChecked /><Switch defaultChecked /><TextField label="Email" size="small" /><Alert>Saved</Alert>
  <Card><CardContent>Card <h3>Title</h3></CardContent></Card><Table><TableBody><TableRow><TableCell>A</TableCell><TableCell>B</TableCell></TableRow></TableBody></Table>
  {dialog && <Dialog open onClose={() => ((window as any).usClosed = true)}><DialogTitle>Edit</DialogTitle><DialogContent><div className="in-dialog" /></DialogContent></Dialog>}</ThemeProvider>)
