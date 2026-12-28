// The sidebar's demos: pages named by what their heading says, with line icons as 24 × 24 paths.
import { P, photo, who } from './photos'

export const navIcons = {
  home: 'M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5.5H9V20H5a1 1 0 0 1-1-1Z',
  inbox: 'M4 13.5 6.4 6a1.5 1.5 0 0 1 1.4-1h8.4a1.5 1.5 0 0 1 1.4 1L20 13.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18ZM4 13.5h4.5l1 2h5l1-2H20',
  calendar: 'M6 6h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM4 10.5h16M8.5 4v4M15.5 4v4',
  folder: 'M4 7.5A1.5 1.5 0 0 1 5.500 6h4l2 2.500h7A1.5 1.5 0 0 1 20 10v7.500a1.5 1.5 0 0 1-1.500 1.500h-13A1.5 1.5 0 0 1 4 17.500Z',
  chart: 'M5 20V11M12 20V5M19 20v-6',
  people: 'M9 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM3 19.500c.4-3.400 2.800-5.200 6-5.200s5.600 1.800 6 5.200M16 5a3.300 3.300 0 0 1 0 6.200M18 14.800c1.700.8 2.700 2.400 3 4.700',
  card: 'M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM3 10.500h18M7 14.500h3',
  gear: 'M12 15.200a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400ZM12 3v2.600M12 18.400V21M3 12h2.600M18.400 12H21M5.600 5.600l1.900 1.900M16.500 16.500l1.900 1.900M18.400 5.600l-1.900 1.900M7.500 16.500l-1.900 1.900',
  bell: 'M6 16.500c1.200-1.300 1.500-2.700 1.500-5.500a4.500 4.500 0 0 1 9 0c0 2.800.3 4.200 1.500 5.500ZM10 19.500a2.200 2.200 0 0 0 4 0',
  book: 'M5 5.500A1.500 1.500 0 0 1 6.500 4H19v13H6.500A1.500 1.500 0 0 0 5 18.500ZM5 18.500A1.500 1.500 0 0 0 6.500 20H19',
  star: 'M12 4.500l2.300 4.700 5.200.7-3.800 3.600.9 5.200-4.600-2.500-4.600 2.500.9-5.200-3.800-3.600 5.200-.7Z',
  image: 'M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM4.500 17l4.500-4.500 3 3 3.500-4 4 4.500M9 9.500h.01',
  clock: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 8v4.200l2.800 1.800',
  heart: 'M12 19.500C6.500 15.800 4 12.900 4 9.700A4.200 4.200 0 0 1 12 7.900a4.200 4.200 0 0 1 8 1.800c0 3.200-2.500 6.100-8 9.800Z',
  trash: 'M5 7h14M9.500 7V5h5v2M7 7l.8 12h8.400L17 7M10.300 10.500v5M13.700 10.500v5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20c.6-3.700 3.300-5.700 7-5.700s6.400 2 7 5.700',
  lock: 'M7 11h10a1.500 1.500 0 0 1 1.500 1.500v6A1.500 1.500 0 0 1 17 20H7a1.500 1.500 0 0 1-1.500-1.500v-6A1.500 1.500 0 0 1 7 11ZM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  globe: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM4 12h16M12 4c2.300 2.200 3.500 4.900 3.500 8s-1.200 5.800-3.500 8c-2.300-2.200-3.500-4.900-3.500-8S9.700 6.200 12 4Z',
  paint: 'M12 4a8 8 0 1 0 0 16c1.300 0 2-.9 2-1.900 0-1.200-1-1.600-1-2.700 0-.9.700-1.500 1.700-1.500H17c1.800 0 3-1.200 3-3C20 7 16.500 4 12 4ZM8 12h.01M9.800 8.300h.01M14.200 8.300h.01',
  key: 'M8.500 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM11.500 12.200 19 4.800M16 7.800l2.500 2.500',
  out: 'M14 5H7a1.500 1.500 0 0 0-1.500 1.500v11A1.500 1.500 0 0 0 7 19h7M11 12h9M16.500 8.500 20 12l-3.500 3.500',
  spark: 'M12 4l1.800 5.200L19 11l-5.200 1.800L12 18l-1.800-5.200L5 11l5.200-1.800Z',
  hash: 'M9.500 4.500 8 19.500M16 4.500l-1.500 15M5 9.500h14.500M4.500 14.500H19',
}
const I = navIcons

export const appGroups = [
  { id: 'work', label: 'Workspace', items: [
    { id: 'Home', label: 'Home', icon: I.home },
    { id: 'Inbox', label: 'Inbox', icon: I.inbox, badge: '4' },
    { id: 'Calendar', label: 'Calendar', icon: I.calendar },
    { id: 'projects', label: 'Projects', icon: I.folder, children: [{ id: 'Harbour site', label: 'Harbour site' }, { id: 'Mobile app', label: 'Mobile app' }, { id: 'Rebrand', label: 'Rebrand' }] },
    { id: 'Reports', label: 'Reports', icon: I.chart },
  ] },
  { id: 'team', label: 'Team', items: [
    { id: 'People', label: 'People', icon: I.people },
    { id: 'Settings', label: 'Settings', icon: I.gear },
  ] },
]
export const appSpaces = [
  { id: 'northwind', label: 'Northwind', detail: 'Pro · 24 people', icon: 'N', tint: 'oklch(0.52 0.13 235)' },
  { id: 'tidepool', label: 'Tidepool', detail: 'Free · 3 people', icon: 'T', tint: 'oklch(0.53 0.12 165)' },
  { id: 'ember', label: 'Ember Studio', detail: 'Team · 9 people', icon: 'E', tint: 'oklch(0.56 0.16 35)' },
]
export const appUser = { name: 'Maya Chen', detail: 'maya@northwind.co', image: who('Maya Chen', 96), menu: [
  { id: 'Profile', label: 'Profile', icon: I.user }, { id: 'Notifications', label: 'Notifications', icon: I.bell }, { id: 'Billing', label: 'Billing', icon: I.card }, { id: 'Log out', label: 'Log out', icon: I.out },
] }

/** Settings, one page inside another. */
export const deepGroups = [
  { id: 'you', label: 'You', items: [
    { id: 'account', label: 'Account', icon: I.user, tint: 'oklch(0.55 0.15 255)', children: [{ id: 'Profile', label: 'Profile' }, { id: 'Email addresses', label: 'Email addresses' }, { id: 'Connected apps', label: 'Connected apps', badge: '2' }] },
    { id: 'look', label: 'Appearance', icon: I.paint, tint: 'oklch(0.56 0.18 330)', children: [{ id: 'Theme', label: 'Theme' }, { id: 'Text size', label: 'Text size' }, { id: 'Wallpaper', label: 'Wallpaper' }] },
    { id: 'sound', label: 'Notifications', icon: I.bell, tint: 'oklch(0.57 0.19 25)', children: [{ id: 'Mentions', label: 'Mentions' }, { id: 'Quiet hours', label: 'Quiet hours' }] },
  ] },
  { id: 'space', label: 'Workspace', items: [
    { id: 'privacy', label: 'Privacy', icon: I.lock, tint: 'oklch(0.52 0.11 165)', children: [{ id: 'Passkeys', label: 'Passkeys' }, { id: 'Sessions', label: 'Sessions', badge: '3' }] },
    { id: 'Language', label: 'Language', icon: I.globe, tint: 'oklch(0.55 0.11 215)' },
    { id: 'Plan and billing', label: 'Plan and billing', icon: I.card, tint: 'oklch(0.56 0.13 60)' },
  ] },
]
/** A library, with groups that fold. */
export const libraryGroups = [
  { id: 'lib', label: 'Library', items: [
    { id: 'All photos', label: 'All photos', icon: I.image, hint: '2,318' },
    { id: 'Favourites', label: 'Favourites', icon: I.heart, hint: '146' },
    { id: 'Recent', label: 'Recent', icon: I.clock, hint: '38' },
    { id: 'Bin', label: 'Bin', icon: I.trash, hint: '7' },
  ] },
  { id: 'albums', label: 'Albums', collapsible: true, items: [
    { id: 'Iceland', label: 'Iceland', icon: photo(P.stokksnes, 80, 80), hint: '204' },
    { id: 'Lisbon', label: 'Lisbon', icon: photo(P.lisbon, 80, 80), hint: '91' },
    { id: 'Kyoto', label: 'Kyoto', icon: photo(P.kyoto, 80, 80), hint: '167' },
  ] },
  { id: 'shared', label: 'Shared with you', collapsible: true, closed: true, items: [
    { id: 'Fjord trip', label: 'Fjord trip', icon: photo(P.fjord, 80, 80), hint: '52' },
    { id: 'Lavender', label: 'Lavender', icon: photo(P.lavender, 80, 80), hint: '18' },
  ] },
]
/** A chat: channels, and people with where they are. */
export const chatGroups = [
  { id: 'channels', label: 'Channels', collapsible: true, items: [
    { id: 'launch', label: 'launch', icon: I.hash, badge: '3', action: 'More' },
    { id: 'design', label: 'design', icon: I.hash, action: 'More' },
    { id: 'random', label: 'random', icon: I.hash, action: 'More' },
  ] },
  { id: 'people', label: 'Direct messages', collapsible: true, items: [
    { id: 'Ada Lovelace', label: 'Ada Lovelace', icon: who('Ada Lovelace', 80), status: 'online' as const, badge: '1' },
    { id: 'Jonas Weber', label: 'Jonas Weber', icon: who('Jonas Weber', 80), status: 'online' as const },
    { id: 'Priya Nair', label: 'Priya Nair', icon: who('Priya Nair', 80), status: 'away' as const },
    { id: 'Kofi Mensah', label: 'Kofi Mensah', icon: who('Kofi Mensah', 80), status: 'busy' as const },
  ] },
]
/** Links with their shortcuts. */
export const linkGroups = [
  { id: 'site', label: 'Studio', items: [
    { id: 'Overview', label: 'Overview', icon: I.home, href: '#overview', hint: 'G O' },
    { id: 'Bookings', label: 'Bookings', icon: I.calendar, href: '#bookings', hint: 'G B' },
    { id: 'Clients', label: 'Clients', icon: I.people, href: '#clients', hint: 'G C' },
    { id: 'Invoices', label: 'Invoices', icon: I.card, href: '#invoices', hint: 'G I' },
  ] },
  { id: 'help', label: 'Help', items: [{ id: 'Guides', label: 'Guides', icon: I.book, href: '#guides' }, { id: 'What’s new', label: 'What’s new', icon: I.spark, href: '#new', badge: 'New' }] },
]
/** What is on the page: for a sidebar on the right. */
export const outlineGroups = [
  { id: 'page', label: 'On this page', items: [
    { id: 'Getting there', label: 'Getting there', icon: '1' }, { id: 'Where to stay', label: 'Where to stay', icon: '2' }, { id: 'Three walks', label: 'Three walks', icon: '3' }, { id: 'What to pack', label: 'What to pack', icon: '4' },
  ] },
]
