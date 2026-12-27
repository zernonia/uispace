import { createRoot } from 'react-dom/client'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { PhoneInput } from './generated/phone-input'
import { StatCard } from './generated/stat-card'
import { ToggleGroup } from './generated/toggle-group'
import { PasswordStrength } from './generated/password-strength'
import { RatingSummary } from './generated/rating-summary'
const items = [{ id: 'left', label: 'Left' }, { id: 'center', label: 'Center' }, { id: 'right', label: 'Right' }]
export const panel = (el: HTMLElement) => createRoot(el.appendChild(document.createElement('div'))).render(<>
  <StatCard label="Monthly revenue" value={48210} previous={42380} format="currency" points={[31, 34, 33, 38, 36, 41, 39, 44, 43, 48]} />
  <PhoneInput value="+60123456789" country="MY" label="Mobile number" />
  <ToggleGroup items={items as any} />
  <PasswordStrength />
  <RatingSummary counts={[812, 241, 64, 19, 23]} />
  <div data-us="" style={{ display: 'flex', gap: 8 }}><Button>Save</Button><Button data-variant="outline">Cancel</Button><Input placeholder="Email" aria-label="Email" /></div>
</>)
export const phone = (el: HTMLElement) => createRoot(el).render(<PhoneInput value="+60123456789" country="MY" label="Mobile number" />)
