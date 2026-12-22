// Sign-in, sign-up, a lost password and the 404 for Tally. Replace the brand and the copy.
import type { AppScreen } from '@uispace/core/blocks/auth-split'
// The portrait is from Unsplash (images.unsplash.com); swap in your own.
export const face = 'https://images.unsplash.com/photo-1611432579699-484f7990b127?auto=format&fit=crop&w=160&h=160&q=75&crop=faces'
export const providers = ['Google', 'Apple']

export const app: AppScreen = {
  name: 'Tally', url: 'app.tally.studio/invoices', nav: ['Overview', 'Invoices', 'Clients', 'Expenses', 'Reports', 'Settings'], active: 'Invoices', heading: 'Invoices', action: 'New invoice',
  stats: [{ label: 'Outstanding', value: '$18,240', delta: '6 invoices' }, { label: 'Paid this month', value: '$42,915', delta: '+18%' }, { label: 'Avg. days to pay', value: '9.4', delta: '−3.1' }],
  columns: ['Client', 'Invoice', 'Due', 'Amount'],
  rows: [
    { id: 'a', cells: ['Hollow Oak Coffee', '#1042', 'Today', '$3,200'], status: 'Due', tone: 'warn' },
    { id: 'b', cells: ['Marlow & Finch', '#1041', 'Jun 14', '$8,750'], status: 'Sent', tone: 'accent' },
    { id: 'c', cells: ['Northfield Rowing', '#1040', 'Jun 18', '$1,480'], status: 'Sent', tone: 'accent' },
    { id: 'd', cells: ['Juno Ceramics', '#1039', 'Jun 02', '$4,100'], status: 'Paid', tone: 'good' },
  ],
}

export const lost = [
  { id: 'invoices', label: 'Invoices', text: 'Everything you’ve sent.' },
  { id: 'clients', label: 'Clients', text: 'Who owes what.' },
  { id: 'help', label: 'Help centre', text: 'Guides and answers.' },
]

export const cookies = [
  { id: 'essential', label: 'Essential', text: 'Keeps you signed in and your invoices safe.', required: true },
  { id: 'analytics', label: 'Analytics', text: 'Tells us which screens are confusing.' },
]
