// Sign-in, sign-up and 404 for Tally. Replace the brand and the copy.
export const providers = ['Google', 'Apple']

export const roles = ['Designer', 'Photographer', 'Architect', 'Something else']

export const plans = [
  { id: 'solo', name: 'Solo', price: 'Free', text: 'Five invoices a month.' },
  { id: 'studio', name: 'Studio', price: '$24 / mo', text: 'Unlimited, with bank matching.' },
  { id: 'agency', name: 'Agency', price: '$79 / mo', text: 'Ten seats and approvals.' },
]

export const lost = [
  { id: 'invoices', label: 'Invoices', text: 'Everything you’ve sent.' },
  { id: 'clients', label: 'Clients', text: 'Who owes what.' },
  { id: 'help', label: 'Help centre', text: 'Guides and answers.' },
]

export const cookies = [
  { id: 'essential', label: 'Essential', text: 'Keeps you signed in and your invoices safe.', required: true },
  { id: 'analytics', label: 'Analytics', text: 'Tells us which screens are confusing.' },
]
