// More demos for the UI, motion and chart components: each one the main demo with some props,
// state, content or controls changed (see ui.mjs for the shape, scripts/generate-demos.mjs for
// how they are generated). Data they need lives in apps/playground/src/animated/items.ts.
// Expressions are code in every framework's template, so they stay simple: names, literals,
// arrays and .slice() (no arrow functions, which Angular templates can't hold).
import { app } from '../_app-page.mjs'

const v = (id, name, text, rest = {}) => ({ id, name, text, ...rest })
// A chart card's heading, for variants whose data differs from the main demo's.
const head = (small, big, range, cls = 'scene-chart') => ({ class: cls, before: `<div class="scene-chart-head"><span><small>${small}</small><b>${big}</b></span><span class="scene-range">${range}</span></div>` })

export default {
  // ---------------------------------------------------------------- UI
  loader: [v('large', 'Large', '`size="lg"` for a whole panel that is loading.', { props: { size: "'lg'" } })],
  agenda: [
    v('morning', 'A short window', '`from` and `to` crop the day to the hours you care about.', { props: { from: '8', to: '13', now: "'10:40'" } }),
    v('other-day', 'Another day', 'Without `now`, no time line is drawn: for any day that isn’t today.', { imports: ['agendaFriday'], props: { events: 'agendaFriday', day: "'Friday, 13 March'", now: null } }),
  ],
  'api-key': [
    v('test', 'Test key', 'A test-mode key with its own prefix, so it is easy to tell apart.', { state: { key: "'sk_test_4eC39HqLyjWDarjtT1zdp7dc'" }, props: { name: "'Test key'", keyPrefix: "'sk_test_'", created: "'Created today · never used'" } }),
  ],
  'browser-tabs': [
    v('many', 'Many tabs', 'Tabs shrink to share the strip as more open.', { imports: ['browserTabsMany'], props: { tabs: 'browserTabsMany' } }),
    v('single', 'One tab', 'A single tab, as in a screenshot of one page.', { props: { tabs: 'browserTabs.slice(0, 1)' } }),
  ],
  'color-palette': [
    v('sorbet', 'Pastels', 'Light swatches switch to dark text on their own.', { imports: ['paletteSorbet'], props: { colors: 'paletteSorbet', heading: "'Sorbet'" } }),
    v('graphite', 'Greys', 'A neutral scale from ink to paper.', { imports: ['paletteGraphite'], props: { colors: 'paletteGraphite', heading: "'Graphite'" } }),
  ],
  'comment-thread': [v('solo', 'A single comment', 'One comment with no replies yet.', { imports: ['threadSolo'], props: { comments: 'threadSolo' } })],
  'commit-list': [
    v('branch', 'On a branch', '`branch` names where the commits are.', { props: { branch: "'feat/sheet-fling'" } }),
    v('few', 'A short history', 'Two commits, one day.', { props: { commits: 'commits.slice(0, 2)' } }),
  ],
  'deploy-pipeline': [
    v('green', 'Every stage passes', 'The same run with nothing failing.', { imports: ['stagesGreen'], props: { stages: 'stagesGreen' } }),
    v('fast', 'Faster', '`speed` of 3 plays the run three times as fast.', { props: { speed: '3' } }),
  ],
  'diff-viewer': [
    v('split', 'Side by side', '`mode="split"` puts the old file beside the new one.', { props: { mode: "'split'" } }),
    v('context', 'Less context', '`context` of 1 keeps only one unchanged line around each change.', { props: { context: '1' } }),
  ],
  'event-ticket': [
    v('concert', 'A concert', 'Another event, with `hue` setting the ticket’s colour.', { props: { event: "'Night Bloom · Live'", date: "'Fri 4 Dec · 21:00'", venue: "'Coliseu, Porto'", seat: "'Floor · GA'", holder: "'Kofi Mensah'", code: "'NB-GA-2231'", hue: '25' } }),
    v('green', 'Green', 'A `hue` of 160.', { props: { hue: '160' } }),
  ],
  'file-upload': [v('images', 'Images only', '`accept` and `maxMb` limit what can be dropped; `hint` says so.', { props: { accept: "'image/*'", maxMb: '2', hint: "'PNG or JPG, up to 2 MB'" } })],
  'invite-form': [
    v('two-roles', 'Two roles', '`roles` lists the roles to choose from.', { props: { roles: "['member', 'viewer']" } }),
    v('any-domain', 'Any address', 'Without `domain`, any email address is accepted.', { props: { domain: null } }),
  ],
  'json-viewer': [
    v('collapsed', 'Collapsed', '`expand` of 0 opens with only the top level.', { props: { expand: '0' } }),
    v('expanded', 'Fully open', 'A larger `expand` opens every level.', { props: { expand: '5' } }),
  ],
  'live-cursors': [v('crowd', 'More people', 'Five cursors, each in its own colour.', { imports: ['peersCrowd'], props: { peers: 'peersCrowd' } })],
  'log-viewer': [v('short', 'A new log', 'Starting from two lines; stream more in.', { state: { lines: 'logLines.slice(0, 2)' }, props: { heading: "'deploy · api'" } })],
  'member-list': [v('small', 'A small team', 'Two members.', { props: { members: 'members.slice(0, 2)' } })],
  'notification-bell': [v('empty', 'Nothing new', 'Starts empty; add one and the badge appears.', { state: { items: '[]' } })],
  'notification-list': [
    v('read', 'All caught up', 'Every notice read: no dots, no count.', { imports: ['noticesRead'], props: { items: 'noticesRead' } }),
    v('inbox', 'With a heading', '`heading` names the list.', { props: { items: 'notices.slice(0, 2)', heading: "'Inbox'" } }),
  ],
  'onboarding-checklist': [
    v('fresh', 'Just started', 'Nothing done yet; the ring starts empty.', { imports: ['onboardingFresh'], props: { tasks: 'onboardingFresh', heading: "'Welcome aboard'" } }),
    v('nearly', 'Nearly there', 'One task left.', { imports: ['onboardingNearly'], props: { tasks: 'onboardingNearly' } }),
  ],
  'order-summary': [
    v('promo', 'With promo codes', '`codes` maps each code to its discount; try SPRING.', { props: { codes: '{ SPRING: 0.1 }' } }),
    v('euro', 'In euros', '`currency` and a free-shipping threshold of 200.', { props: { currency: "'EUR'", freeOver: '200', shipping: '9' } }),
  ],
  'password-strength': [v('long', 'Longer minimum', '`minLength` of 12, with its own `label`.', { props: { minLength: '12', label: "'New password'" } })],
  'product-card': [
    v('sale', 'On sale', 'A `badge` and a `compareAt` price show the discount.', { props: { price: '96', compareAt: '128', badge: "'Sale'", sizes: null } }),
    v('plain', 'Without extras', 'No badge, sizes or old price: just colours and the button.', { props: { badge: null, sizes: null, compareAt: null } }),
  ],
  'rating-summary': [
    v('mixed', 'Mixed reviews', 'Opinions spread across every star.', { props: { counts: '[120, 140, 90, 60, 80]' } }),
    v('new', 'A new product', 'Only a handful of reviews so far.', { props: { counts: '[3, 1, 0, 0, 1]' } }),
  ],
  'reaction-bar': [
    v('busy', 'A popular post', 'Many reactions, each with its count.', { imports: ['reactionsBusy'], props: { reactions: 'reactionsBusy' } }),
    v('empty', 'No reactions yet', 'Just the button to add the first one.', { props: { reactions: '[]' } }),
  ],
  'settings-list': [v('one-group', 'One group', 'A single group of switches.', { props: { groups: 'settings.slice(0, 1)' } })],
  'shortcut-list': [v('one-group', 'One group', 'A single group, with its own search `placeholder`.', { props: { groups: 'shortcuts.slice(1, 2)', placeholder: "'Find an editing shortcut…'" } })],
  'stat-card': [
    v('churn', 'Lower is better', '`better="down"`: churn falling reads as good news.', { props: { label: "'Churn'", value: '3.1', previous: '4.2', format: "'percent'", better: "'down'", points: '[4.8, 4.6, 4.5, 4.2, 4.3, 3.9, 3.7, 3.4, 3.3, 3.1]' } }),
    v('users', 'A count that fell', 'Active users down on last week.', { props: { label: "'Active users'", value: '12840', previous: '13310', format: "'number'", period: "'vs last week'", points: '[13.4, 13.6, 13.3, 13.1, 13.2, 12.9, 12.8]' } }),
  ],
  'uptime-bars': [v('all-good', 'All operational', 'Forty-five days without an incident.', { imports: ['servicesGood'], props: { services: 'servicesGood' } })],
  'usage-meter': [v('near-limit', 'Near the limit', 'Meters turn amber, then red, as they fill.', { imports: ['usageHigh'], props: { items: 'usageHigh', plan: "'Free plan'", resets: "'Resets in 2 days'" } })],
  'video-player': [v('short', 'A short clip', '`duration` of 30 seconds.', { props: { caption: "'Dock magnify, 30 seconds'", duration: '30' } })],
  'weather-card': [
    v('sunny', 'Sunny and hot', 'Another city and sky.', { imports: ['forecastSun'], state: { sky: "'sun'" }, props: { city: "'Kuala Lumpur'", temp: '31', high: '33', low: '25', hours: 'forecastSun' } }),
    v('snow', 'Snow, in °F', '`unit="f"` shows Fahrenheit; temperatures are given in Celsius.', { imports: ['forecastSnow'], state: { sky: "'snow'" }, props: { city: "'Reykjavík'", temp: '-2', high: '0', low: '-5', hours: 'forecastSnow', unit: "'f'" } }),
  ],
  'animated-beam': [
    v('more', 'More sources', 'Four sources into one hub.', { imports: ['beamFromMore'], props: { from: 'beamFromMore' } }),
    v('one', 'One to many', 'A single source fanning out.', { props: { from: 'beamFrom.slice(0, 1)', hub: "'core'" } }),
  ],
  'prompt-input': [
    v('placeholder', 'Own placeholder', '`placeholder` and a different starting `model`.', { props: { placeholder: "'Describe the change you want…'", model: "'haiku'" } }),
    v('streaming', 'Streaming', 'Starts with an answer coming in: the send button becomes stop.', { state: { loading: 'true' } }),
  ],
  reasoning: [v('short', 'A short thought', 'Short reasoning settles in one line.', { imports: ['shortThought'], props: { text: 'shortThought' } })],
  sources: [v('two', 'Two sources', 'Fewer sources, fewer stacked icons.', { props: { items: 'sourceLinks.slice(0, 2)' } })],
  'angle-slider': [v('hue', 'A hue', 'Steps of 5°, starting at 200°.', { scene: { class: 'scene-ring', before: '<span class="scene-who"><b>Hue</b><small>200° is a clear blue</small></span>' }, props: { value: '200', step: '5' } })],
  'animated-tooltip': [v('pair', 'Two people', 'A pair of avatars.', { props: { items: 'tooltipPeople.slice(0, 2)' } })],
  chat: [v('empty', 'A new conversation', 'No messages yet: send the first one.', { state: { messages: '[]', typing: 'false' } })],
  'code-block': [v('css', 'CSS', 'Any language; highlighting is by line number only.', { imports: ['cssSample'], props: { code: 'cssSample', filename: "'theme.css'", highlight: "'6-8'" } })],
  'credit-card': [
    v('back', 'Showing the back', '`flipped` opens on the back, with the CVC.', { props: { flipped: 'true' } }),
    v('mastercard', 'Mastercard', 'The brand comes from the number.', { props: { number: "'5555 5555 5555 4444'", name: "'Ada Lovelace'", expiry: "'03/28'" } }),
  ],
  'data-list': [v('short', 'Two entries', 'A short list.', { props: { items: 'dataEntries.slice(0, 2)' } })],
  editable: [v('long', 'A long title', 'Long values wrap while you edit them.', { imports: ['editableLong'], props: { value: 'editableLong' } })],
  'file-tree': [v('flat', 'Files only', 'A flat list, no folders.', { props: { items: 'fileNodes.slice(2)' } })],
  'image-zoom': [v('gentle', 'Gentle zoom', 'A `zoom` of 1.5.', { props: { zoom: '1.5' } })],
  kanban: [v('two', 'Two columns', 'Columns are whatever you pass.', { props: { columns: 'kanbanColumns.slice(0, 2)' } })],
  'limelight-nav': [v('three', 'Three items', 'The light travels between three.', { props: { items: 'limelightItems.slice(0, 3)' } })],
  'mini-calendar': [v('picked', 'A day picked', '`value` sets the chosen day.', { props: { value: "'2026-12-24'" } })],
  'pin-list': [v('none', 'Nothing pinned', 'Pin one and it moves to the top.', { imports: ['pinItemsUnpinned'], props: { items: 'pinItemsUnpinned' } })],
  terminal: [v('build', 'A failed build, then a fix', 'Commands, their output and a success line.', { imports: ['terminalError'], props: { lines: 'terminalError', heading: "'~/projects/app'" } })],
  timer: [v('pomodoro', 'Twenty-five minutes', '`duration` in seconds: 1500.', { scene: { class: 'scene-ring', before: '<span class="scene-who"><b>🍅 Focus</b><small>One task, no other tabs</small></span>' }, props: { duration: '1500' } })],
  'toggle-group': [v('centered', 'Starting value', '`value` picks the pressed option.', { props: { value: "['center']" } })],
  alert: [
    v('warning', 'Warning', 'Something the reader should check.', { state: { variant: "'warning'" }, slots: { title: '<span>Card expires soon</span>' }, content: '<span>Update it before 1 January to keep Pro.</span>', controls: [] }),
    v('info', 'Info', 'A neutral note.', { state: { variant: "'info'" }, slots: { title: '<span>Heads up</span>' }, content: '<span>Maintenance is planned for Sunday at 02:00 UTC.</span>', controls: [] }),
  ],
  'aspect-ratio': [v('portrait', 'Portrait', 'A `ratio` of 3 / 4.', { state: { ratio: '3 / 4' }, controls: [] })],
  badge: [
    v('success', 'Success', '`variant="success"`.', { state: { variant: "'success'" }, controls: [], content: '<span>Available</span>' }),
    v('warning', 'Warning', '`variant="warning"`.', { state: { variant: "'warning'" }, controls: [], content: '<span>Two left</span>' }),
    v('destructive', 'Destructive', '`variant="destructive"`.', { state: { variant: "'destructive'" }, controls: [], content: '<span>Sold out</span>' }),
  ],
  breadcrumb: [v('two', 'Two levels', 'Short trails need no collapsing.', { props: { items: 'crumbs.slice(3)' } })],
  clipboard: [v('url', 'A link', 'Any text: here, a URL to share.', { scene: { class: 'scene-field', before: '<small class="scene-eyebrow">Share</small><b>Send this page to a friend</b>', after: '<p class="scene-hint">Anyone with the link can open it.</p>' }, props: { value: "'https://uispace.dev'" } })],
  'data-table': [
    v('two-columns', 'Fewer columns', 'Columns are whatever you pass.', { props: { columns: 'tableColumns.slice(0, 2)' } }),
    v('three-rows', 'Fewer rows', 'Three rows.', { props: { rows: 'tableRows.slice(0, 3)' } }),
  ],
  item: [v('muted', 'Muted', '`variant="muted"` sits on a soft fill.', { props: { variant: "'muted'" } })],
  kbd: [
    v('single', 'One key', 'A single key.', { props: { keys: "'esc'" } }),
    v('three', 'Three keys', 'An array for longer chords.', { props: { keys: "['ctrl', 'alt', 'delete']" } }),
  ],
  'qr-code': [
    v('labelled', 'With a label', '`label` names it for screen readers and shows beneath.', { props: { label: "'Scan to open the docs'" } }),
    v('low', 'Low error correction', '`level="L"`: fewer modules, less tolerance for damage.', { props: { level: "'L'" } }),
  ],
  'relative-time': [v('japanese', 'In Japanese', '`locale="ja"`.', { props: { locale: "'ja'" } })],
  skeleton: [v('lines', 'Text only', 'No avatar, five lines.', { props: { avatar: 'false', lines: '5' } })],
  spinner: [v('small', 'Small', 'Inline, beside text.', { state: { size: "'sm'" }, controls: [] })],
  status: [
    v('offline', 'Offline', '`status="offline"`.', { state: { status: "'offline'" }, controls: [] }),
    v('maintenance', 'Maintenance', '`status="maintenance"`.', { state: { status: "'maintenance'" }, controls: [] }),
  ],

  'ratio-slider': [
    v('coffee', 'Espresso and milk', 'Own labels, a `step` of 5 and a soft tick on each step.', { props: { value: '30', leftLabel: "'Espresso'", rightLabel: "'Milk'", step: '5', sound: 'true' } }),
    v('narrow', 'Lopsided', 'At 92%, the right label steps off the bar.', { scene: { class: 'scene-coffee scene-funds', before: '<span class="scene-who"><b>Your portfolio</b><small>How it is split today</small></span>' }, props: { value: '92', leftLabel: "'Stocks'", rightLabel: "'Bonds'" } }),
    v('disabled', 'Disabled', '`disabled` stops dragging and keys.', { props: { value: '45', disabled: 'true' } }),
  ],
  'blossom-picker': [
    v('soft', 'A soft petal, shaded', 'An inner petal (`selected` 15) a little darker.', { props: { selected: '15', shade: '64' } }),
    v('closed', 'Starts folded', '`closed`: press the centre to bloom it.', { props: { closed: 'true' } }),
    v('warm', 'Warm only', 'Your own `hues` and `pastels`.', { props: { hues: '[0, 12, 24, 36, 48, 60, 72, 84, 340, 320, 300, 350]', pastels: '[20, 50, 80, 10]' } }),
  ],
  'context-menu': [
    v('parts', 'Your own layout', 'Built from parts: the items are written out, each with its own `value`, icon and shortcut, so the menu holds anything you like.', {
      parts: [
        { part: 'Target', text: '<div class="context-demo"><span class="context-demo-file">FIG</span><b>Homepage hero.fig</b><small>8.1 MB · right-click for actions</small></div>' },
        { part: 'Content', children: [
          { part: 'Item', attrs: { value: 'open' }, children: ['Open', { part: 'Shortcut', text: '⏎' }] },
          { part: 'Item', attrs: { value: 'duplicate' }, children: ['Duplicate', { part: 'Shortcut', text: '⌘D' }] },
          { part: 'Item', attrs: { value: 'share', disabled: true }, text: 'Share (offline)' },
          'Separator',
          { part: 'Item', attrs: { value: 'delete', danger: true }, children: ['Delete', { part: 'Shortcut', text: '⌫' }] },
        ] },
      ],
      props: { items: null },
      events: { select: '`Chose ${e.item.id}`' },
    }),
  ],
  editable: [
    v('parts', 'Your own layout', 'Built from parts: a custom preview, and Save and Cancel buttons beside the field while it is being edited.', {
      parts: ['Preview', 'Input', 'Edit', { part: 'Submit', text: 'Save' }, 'Cancel'],
    }),
  ],
  'file-upload': [
    v('parts', 'Your own layout', 'Built from parts: a compact dropzone with its own button, and the list of uploads under it.', {
      parts: [{ part: 'Dropzone', children: [{ part: 'Trigger', text: 'Choose files' }] }, 'List'],
    }),
  ],
  'prompt-input': [
    v('parts', 'Your own layout', 'Built from parts: the model picker sits above the message, and attach and send share the row below it.', {
      parts: [{ part: 'Toolbar', children: ['ModelSelect'] }, 'Attachments', 'Textarea', { part: 'Toolbar', children: ['Attach', 'Submit'] }],
      state: { loading: null },
      props: { loading: null },
    }),
  ],
  sidebar: [
    v('floating', 'Floating', '`variant="floating"`: a card of its own over the page.', { props: { phone: "'drawer'", variant: "'floating'" }, scene: app('board') }),
    v('inset', 'Inset', '`variant="inset"`: the sidebar lies on the ground, and the page is the card.', { imports: ['libraryGroups'], state: { page: "'Favourites'" }, props: { phone: "'drawer'", variant: "'inset'", groups: 'libraryGroups', workspaces: null, brand: "'Shoebox'", search: null, resizable: null }, scene: app('photos') }),
    v('hidden', 'Hidden, with a peek', '`collapse="hidden"` puts it away altogether. Bring the pointer to the left edge, or rest it on the button, and it comes out for a look; press ⌘B or the button to keep it.', { props: { phone: "'drawer'", collapse: "'hidden'", collapsed: 'true', shortcut: "'mod+b'", search: null, resizable: null }, scene: app('board') }),
    v('resizable', 'Resizable', 'Drag the edge, or focus it and use the arrow keys. Pull it past the smallest width and it folds to icons; double-click goes back.', { props: { phone: "'drawer'", resizable: 'true', width: '230', minWidth: '180', maxWidth: '340' }, events: { widthChange: '`Now ${e.width}px wide`' }, scene: app('text') }),
    v('drill', 'Pages inside pages', '`submenu="drill"`: an item’s pages slide in over the list, with a way back. Good for settings, and for deep menus on a small screen.', { imports: ['deepGroups'], state: { page: "'Plan and billing'" }, props: { submenu: "'drill'", groups: 'deepGroups', workspaces: null, brand: "'Settings'", collapse: "'none'", user: null, search: null, resizable: null }, scene: app('form', { open: false, faces: false }) }),
    v('groups', 'Groups that fold', '`collapsible` on a group lets people fold it away by its label; `closed` starts it folded. Icons can be pictures, and `hint` is a quiet count.', { imports: ['libraryGroups'], state: { page: "'Iceland'" }, props: { groups: 'libraryGroups', workspaces: null, brand: "'Shoebox'", user: null, search: "'Search albums'", resizable: null }, scene: app('photos', { open: false }) }),
    v('chat', 'Channels and people', 'Pictures with a `status`, unread badges, and an `action` button that shows on hover.', { imports: ['chatGroups'], state: { page: "'launch'" }, props: { groups: 'chatGroups', variant: "'plain'", search: "'Jump to…'", user: null, resizable: null }, scene: app('chat', { open: false }) }),
    v('links', 'Links', 'With `href` an item is a real link: it opens in a new tab like any other, and `valueChange` hands you the `href` and `preventDefault()` for your router.', { imports: ['linkGroups'], state: { page: "'Bookings'" }, props: { groups: 'linkGroups', workspaces: null, brand: "'Field Studio'", search: null, resizable: null }, events: { valueChange: '(e.preventDefault(), `Your router goes to ${e.href}`)' }, scene: app('board', { open: false }) }),
    v('right', 'On the right', '`side="right"`, for an outline or details. Everything turns round with it: the edge, the peek, the flyouts.', { imports: ['outlineGroups'], state: { page: "'Getting there'" }, props: { phone: "'drawer'", side: "'right'", groups: 'outlineGroups', workspaces: null, brand: "'Outline'", search: null, user: null, collapse: "'hidden'", width: '210', resizable: 'true' }, scene: app('text', { side: 'right', faces: false }) }),
    v('dark', 'Dark beside a light page', '`data-us-scheme="dark"` on the sidebar’s wrapper, or as here on the whole window.', { props: { phone: "'drawer'", variant: "'inset'", search: null, resizable: null }, scene: { ...app('photos'), attrs: 'data-slot="sidebar-layout" data-us-scheme="dark"' } }),
    v('drawer', 'A drawer on phones', '`collapseBelow` with `phone="drawer"`: narrower than that, it waits off screen and slides over the page. Escape or a press outside puts it away.', { props: { collapseBelow: '560', phone: "'drawer'", collapse: "'hidden'", resizable: null }, scene: app('board', { phone: true, faces: false }) }),
    v('bar', 'A bar on phones', 'Without `phone`, `collapseBelow` makes it a bar on top with a menu button.', { props: { collapseBelow: '560', search: null, user: null, workspaces: null, brand: "'Northwind'", resizable: null }, scene: app('chat', { phone: true, open: false, faces: false }) }),
    v('card', 'On its own', 'Without a page around it, it is a card.', { props: { collapseBelow: null, search: null, resizable: null, user: null }, scene: null }),
    v('parts', 'Your own layout', 'Built from parts: the groups and pages are written out, with a folded group, a Projects item that unfolds, and a card of your own in the footer.', {
      parts: [
        { part: 'Header', children: ['Switcher', 'Trigger'] },
        { part: 'Search', attrs: { placeholder: 'Find anything' } },
        { part: 'Nav', children: [
          { part: 'Group', attrs: { label: 'Workspace' }, children: [
            { part: 'Item', attrs: { value: 'Inbox', icon: '📬', badge: '4' }, text: 'Inbox' },
            { part: 'Item', attrs: { value: 'Calendar', icon: '📅', hint: 'Today' }, text: 'Calendar' },
            { part: 'Sub', attrs: { value: 'projects', label: 'Projects', icon: '🗂️' }, children: [
              { part: 'SubItem', attrs: { value: 'Roadmap' }, text: 'Roadmap' },
              { part: 'SubItem', attrs: { value: 'Launch' }, text: 'Launch' },
            ] },
          ] },
          { part: 'Group', attrs: { label: 'Account', collapsible: true }, children: [
            { part: 'Item', attrs: { value: 'Settings', icon: '⚙️' }, text: 'Settings' },
          ] },
          { part: 'Empty', text: 'No page by that name' },
        ] },
        { part: 'Footer', children: ['<div class="sidebar-parts-card"><b>8 days left</b><span>Your trial ends on 6 January.</span><span class="sidebar-parts-meter"><i></i></span></div>'] },
        'Rail',
      ],
      props: { groups: null, search: null, resizable: null, user: null }, scene: app('board', { open: false }),
    }),
  ],
  tour: [
    v('parts', 'Your own layout', 'Built from parts: the card is written out (title first, a step count by the buttons), and the start button has its own label.', {
      parts: [
        '<div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar" data-who="ada"></span><span class="tour-demo-grid"><i></i><i></i><i></i></span></div>',
        { part: 'Start', text: 'Show me around' },
        { part: 'Popup', children: ['Title', 'Description', { part: 'Actions', children: ['Count', 'Skip', 'Back', { part: 'Next', text: 'Continue' }] }] },
      ],
      content: null,
    }),
  ],
  kanban: [
    v('own-cards', 'Your own cards', 'The `card` and `header` slots draw each card and column head your way: here a tag chip and an id under the title, and a count pill. Dragging works the same.', {
      renders: {
        card: '<span data-slot="kanban-card-title">{item.title}</span><span class="kanban-own-meta"><i>{item.tag}</i>#{item.id}</span>',
        header: '<b class="kanban-own-head">{item.title}</b><span data-slot="kanban-count">{item.cards.length}</span>',
      },
    }),
  ],
  'emoji-picker': [
    v('recent', 'With recent picks', '`recent` puts emoji first; each pick joins them.', { props: { recent: "['🎉', '🚀', '👍', '❤️', '😂']" } }),
    v('wide', 'Ten per row', '`columns` of 10, with its own `placeholder`.', { props: { columns: '10', placeholder: "'Find a reaction…'" } }),
    v('parts', 'Your own layout', 'Built from parts: `EmojiPickerRoot` holds the picker, and the tabs, search, grid and empty state go where you put them. Here the tabs sit at the bottom and the preview is left out.', {
      parts: ['Search', { part: 'Grid', children: [{ part: 'Empty', text: 'Nothing matches. Try “cat” or “heart”.' }] }, 'Tabs'],
    }),
  ],

  // ---------------------------------------------------------------- motion
  'compare-slider': [v('end', 'Mostly before', 'A `position` of 80.', { props: { position: '80' } })],
  'hover-preview': [v('two', 'Two items', 'A short list.', { props: { items: 'projects.slice(0, 2)' } })],
  'progress-ring': [
    v('done', 'Complete', 'At 100 the ring closes.', { state: { value: '100' }, controls: [] }),
    v('out-of-ten', 'Out of ten', '`max` of 10.', { state: { value: '7' }, props: { max: '10' }, controls: [] }),
  ],
  'radial-menu': [v('more', 'Six actions', 'The items spread around a wider arc.', { imports: ['actionsMore'], props: { items: 'actionsMore' } })],
  'sortable-list': [v('short', 'Three items', 'A shorter list.', { props: { items: 'tracksList.slice(0, 3)' } })],
  steps: [
    v('first', 'At the start', '`current` of 0.', { state: { current: '0' } }),
    v('three', 'Three steps', 'Any number of steps.', { props: { items: 'stepsList.slice(0, 3)' }, controls: [{ label: 'Back', set: ['current', 'Math.max(0, current - 1)'] }, { label: 'Next', set: ['current', 'Math.min(2, current + 1)'] }] }),
  ],
  'todo-check': [v('done', 'All done', 'Every item checked off.', { imports: ['todosDone'], props: { items: 'todosDone' } })],
  typewriter: [v('two', 'Two phrases', 'It loops through whatever `words` you give it.', { props: { words: "['Design it.', 'Ship it.']" } })],
  coverflow: [v('few', 'Three covers', 'A small set.', { props: { items: 'covers.slice(0, 3)' } })],
  magnetic: [v('gentle', 'Gentle pull', 'A `strength` of 0.15.', { props: { strength: '0.15' } })],
  marquee: [
    v('slow', 'Slower', '`speed` of 30.', { props: { speed: '30' } }),
    v('tags', 'Tags', 'Any list of words.', { imports: ['tagsList'], props: { items: 'tagsList' } }),
  ],
  'pill-tabs': [v('two', 'Two tabs', 'The pill slides between two.', { props: { items: 'tabs.slice(0, 2)' } })],
  spotlight: [v('two', 'Two cards', 'A smaller grid.', { props: { items: 'features.slice(0, 2)' } })],
  'tilt-card': [v('subtle', 'Subtle', '`max` of 6°.', { props: { max: '6' } })],

  // ---------------------------------------------------------------- charts
  'area-chart': [
    v('overlap', 'Overlapping', 'Series drawn over each other, not stacked, to compare them directly.', { props: { stacked: 'false' } }),
    v('linear', 'Straight lines', '`curve="linear"` joins the points with straight segments.', { props: { curve: "'linear'" } }),
    v('money', 'Currency', '`format` takes `Intl.NumberFormat` options for the axis and tooltip.', { scene: head('Revenue by channel', '$184,920', 'Jan – Dec'), imports: ['money'], props: { format: 'money' } }),
    v('two-series', 'Two series', 'Series are whatever you pass.', { props: { series: 'trafficSeries.slice(0, 2)' } }),
  ],
  'bar-list': [
    v('top-three', 'Top three', '`limit` of 3 shows the rest behind a button.', { props: { limit: '3' } }),
    v('money', 'Revenue by plan', 'With `format` for currency and a `detail` per row.', { scene: head('Revenue by plan', '$43,300', 'This month', 'scene-chart scene-chart-narrow'), imports: ['plansRevenue', 'money'], props: { data: 'plansRevenue', format: 'money', valueLabel: "'revenue'" } }),
  ],
  'column-chart': [
    v('single', 'One series', 'A single series of columns.', { props: { series: 'revenueSeries.slice(0, 1)' } }),
    v('stacked', 'Stacked', 'One column per group, made of its parts.', { state: { stacked: 'true' } }),
    v('monthly', 'Many groups', 'Twelve months of three channels.', { scene: head('Visitors by channel', '184,920', 'Jan – Dec'), imports: ['trafficSeries', 'trafficRows'], state: { data: 'trafficRows' }, props: { series: 'trafficSeries' } }),
  ],
  'funnel-chart': [v('short', 'Three stages', 'Any number of stages.', { state: { data: 'signupFunnel.slice(0, 3)' } })],
  'gauge-chart': [v('latency', 'Low is good', 'Zones that run from good to bad as the value rises.', { scene: head('API gateway', 'Latency', 'Updated 1m ago', 'scene-chart scene-chart-gauge'), imports: ['latencyZones'], state: { value: '182' }, props: { zones: 'latencyZones', max: '400', label: "'Latency, ms'" } }), v('plain', 'Without zones', 'No `zones`: a single colour.', { scene: head('web-1', 'Load', 'Updated just now', 'scene-chart scene-chart-gauge'), props: { zones: null, label: "'CPU'" } })],
  'heatmap-chart': [v('levels', 'Three levels', '`levels` of 3 for coarser shading.', { props: { levels: '3' } })],
  'pie-chart': [v('devices', 'Three slices', 'Visits by device.', { scene: head('Devices', '10,370', 'Sessions, May', 'scene-chart scene-chart-narrow'), imports: ['devices'], state: { data: 'devices' } }), v('sources', 'Four slices', 'Traffic by source.', { scene: head('Traffic sources', '9,640', 'Sessions, May', 'scene-chart scene-chart-narrow'), imports: ['traffic'], state: { data: 'traffic' } })],
  'radar-chart': [v('one', 'One series', 'A single shape, no comparison.', { props: { series: 'skillSeries.slice(0, 1)' } }), v('scaled', 'Fixed scale', '`max` of 100 keeps the outer ring at a fixed value.', { props: { max: '100' } })],
  'radial-bar-chart': [v('two', 'Two goals', 'Fewer rings.', { state: { data: 'goals.slice(0, 2)' } })],
  'scatter-chart': [v('one-series', 'One series', 'A single series of points.', { props: { series: 'dealSeries.slice(0, 1)' } }), v('unlabelled', 'Without axis labels', 'Leave out `xLabel` and `yLabel`.', { props: { xLabel: null, yLabel: null } })],
  sparkline: [v('flat', 'Neutral', '`tone="neutral"` for a trend that is neither good nor bad.', { scene: { class: 'scene-kpi', before: '<span class="scene-who"><small>Response time</small><b class="scene-big">200 ms</b><em class="scene-delta" data-flat="">Steady</em></span>' }, props: { data: 'sparkSets[2]', label: "'Response time'", tone: "'neutral'" } })],
  'treemap-chart': [
    v('spend', 'Three levels', 'Nodes nest to any depth; each open shows one level.', { scene: head('Spend by team', '$1.94M', 'Click a tile to open it'), imports: ['spendTree', 'usdCompact'], state: { data: 'spendTree' }, props: { label: "'Spend'", format: 'usdCompact' } }),
    v('flat', 'One level', 'Leaves only: a plain treemap with nothing to open.', { scene: head('Browsers', '11,820', 'Sessions, May'), imports: ['browsers'], state: { data: 'browsers' }, props: { label: "'Browsers'", format: null } }),
  ],
  'sunburst-chart': [v('bundle', 'Two levels', 'A shallower tree; the outer ring shows each part.', { scene: head('Bundle size', '1.29 MB', 'Click a ring to open it'), imports: ['bundleTree', 'kilobytes'], state: { data: 'bundleTree' }, props: { label: "'Bundle'", format: 'kilobytes' } })],
  'composed-chart': [
    v('trend', 'Area, bars and a target', 'An area, columns and a dashed target line together.', { scene: head('Sign-ups against target', '2,846', 'This week'), imports: ['trendSeries', 'trendRows'], state: { data: 'trendRows' }, props: { series: 'trendSeries', format: null } }),
    v('linear', 'Straight lines', '`curve="linear"` joins the points with straight segments.', { props: { curve: "'linear'" } }),
  ],
  'waterfall-chart': [v('cash', 'Cash flow', 'A total with a `value` starts from that level.', { scene: head('Cash flow', '$133k', 'March, in thousands'), imports: ['cashBridge'], state: { data: 'cashBridge' } })],
  'candlestick-chart': [v('month', 'A short range', 'Ten sessions: the candles widen to fill the plot.', { scene: head('UVRS', '$140.37', 'First ten sessions'), state: { data: 'candles.slice(0, 10)' } })],
  'box-plot-chart': [v('five', 'From five numbers', 'Give `min`, `q1`, `median`, `q3` and `max` when you have them already.', { scene: head('Review scores', 'Median 69', 'Spring cohort'), imports: ['scoreBoxes'], state: { data: 'scoreBoxes' }, props: { label: "'Review scores out of 100'", format: null }, controls: [] })],
  'pyramid-chart': [v('survey', 'Survey answers', 'Any two sides: here, who disagreed and who agreed.', { scene: head('How do you rate us?', '277 agree', 'Survey, 388 answers'), imports: ['surveyRows'], state: { data: 'surveyRows' }, props: { left: "'Disagree'", right: "'Agree'" } })],
  'range-area-chart': [
    v('forecast', 'A forecast', 'The band widens as the forecast gets less sure.', { scene: head('Sales forecast', '$2.1k', 'Next ten weeks'), imports: ['salesForecast'], state: { data: 'salesForecast' }, props: { label: "'Forecast'", format: null } }),
    v('band', 'Band only', 'Leave out `value` for a band with no line.', { scene: head('Lisbon, daily range', '8° – 28°', 'Lows and highs'), imports: ['bandOnly'], state: { data: 'bandOnly' } }),
  ],
  'bar-chart': [v('weekly', 'By day', 'Another dataset: a week of visitors.', { scene: head('Daily visitors', '13,870', 'This week'), imports: ['visitors'], state: { data: 'visitors' } })],
  'donut-chart': [v('browsers', 'Five slices', 'Visitors by browser.', { scene: head('Browsers', '11,820', 'This week', 'scene-chart scene-chart-narrow'), imports: ['browsers'], props: { data: 'browsers', label: "'Visitors'" } })],
  'line-chart': [v('money', 'Currency', '`format` for the axis and tooltip.', { scene: head('Monthly revenue', '$1,692', 'Jan – Jul'), imports: ['money', 'monthly'], state: { data: 'monthly' }, props: { format: 'money' } })],
  // ---------------------------------------------------------------- Maps
  'choropleth-map': [
    v('natural', 'Natural Earth, three steps', '`projection` and `steps`: rounder edges and coarser bands.', { scene: head('Life expectancy at birth', '73.4 years', 'Three bands', 'scene-map'), props: { projection: "'natural-earth'", steps: '3' } }),
    v('tint', 'Another colour', '`tint` takes any CSS colour; the shades are made from it.', { scene: head('Life expectancy at birth', '73.4 years', 'Tinted', 'scene-map'), props: { tint: "'var(--us-chart-5)'" } }),
  ],
  'flow-map': [v('mercator', 'Mercator', 'The same flows on a Mercator projection.', { props: { projection: "'mercator'" } })],
  'globe-map': [
    v('still', 'Still', '`still` stops the slow turn: it moves only when dragged or asked to face a place.', { props: { still: 'true' } }),
    v('bare', 'Places only', 'No arcs: just the places, breathing.', { props: { arcs: '[]' } }),
  ],
  'dot-map': [v('dense', 'Denser dots', '`spacing` sets the grid; `top` how many places the list shows.', { props: { spacing: '6', top: '3' } })],
  'tile-map': [v('closed', 'Fitted, no card', 'With no `selected` or `center`, the map fits every marker.', { props: { selected: null, zoom: null } })],
  'route-map': [v('quick', 'Faster playback', '`playback` sets how long the trip takes on screen.', { props: { playback: '5' } })],
  'cluster-map': [v('tight', 'Smaller clusters', 'A smaller `radius` keeps more points apart.', { props: { radius: '30' } })],
}
