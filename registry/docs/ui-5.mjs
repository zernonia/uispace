// Docs for the components added in 0.4 (see ui.mjs for the shape).
export default {
  // ---------------------------------------------------------------- Forms
  'wheel-picker': {
    intro: ['Columns of values on a drum. Drag, flick, scroll or click: the column lands on the value the throw carries it to, and the number under the strip changes while it turns.', '`timeColumns()` builds the columns for a time of day, on a 12 or 24-hour clock with minutes in steps. Any other list works the same way: days, sizes, cities. Bind the same value to a typed time field and the two follow each other.'],
    a11y: ['Each column is a `spinbutton` with its own name, and reads out its value as it changes.', 'Under reduced motion a column moves straight to its value.'],
    keys: [['Up / Down', 'One value back or on'], ['Page Up / Page Down', 'Five values'], ['Home / End', 'First or last value'], ['Left / Right', 'The column beside it']],
    props: { columns: ['', 'The columns: `id`, `label` (for screen readers) and `options`, each with a `value` and a `label`.'], value: ['the first of each', 'The picked value of each column, in order.'], label: ["'Pick a value'", 'The name of the whole picker.'] },
    events: { valueChange: 'When the columns have come to rest on a new value.' },
    demos: [
      { id: 'clock-24', name: '24-hour, every minute', text: '`timeColumns({ step: 1, hour12: false })` for a precise time.', scene: { class: 'scene-wheel', before: '<span class="scene-who"><b>Night train</b><small>Leave the platform at</small></span>' }, imports: ['wakeColumns24'], state: { time: "['22', '48']" }, props: { columns: 'wakeColumns24', label: "'Departure'" }, controls: null },
      { id: 'words', name: 'Any words', text: 'Columns hold whatever you list: here a day and a meal.', scene: { class: 'scene-wheel', before: '<span class="scene-who"><b>Book a table</b><small>We hold it for fifteen minutes</small></span>' }, imports: ['tripColumns'], state: { time: "['saturday', 'dinner']" }, props: { columns: 'tripColumns', label: "'Booking'" }, events: { valueChange: '`${e.value[0]}, ${e.value[1]}`' }, controls: null },
    ],
    pairs: ['dialog', 'popover', 'segmented-control'],
    related: ['date-picker', 'angle-slider', 'number-input'],
  },
  'masked-input': {
    intro: ['A field that writes the spaces, slashes and commas for you. Paste a value in any shape and it comes out right; type in the middle and the caret stays after the character you typed.', 'Choose a `preset` (`card`, `expiry`, `date`, `time`, `money`) or give a `mask` of your own: `#` takes a digit, `A` a letter, `*` either, and everything else is written as it is. What is still missing shows faintly behind.'],
    a11y: ['It is one ordinary text field: the shape shown behind it is hidden from screen readers.', 'Give `label` the field’s name, or tie a `<label>` to it.', 'Digits-only masks open the number pad on phones.'],
    props: { value: ['', 'The text, shaped or raw.'], mask: ['', 'Your own shape: `#` a digit, `A` a letter, `*` either.'], preset: ["'card'", '`card`, `expiry`, `date`, `time` or `money`.'], currency: ["'USD'", 'The currency code, for `money`.'], locale: ['the browser’s', 'Whose separators to use, for `money`.'], placeholder: ['the shape', 'What an empty field shows.'], label: ['', 'The field’s accessible name.'] },
    events: { valueChange: 'On every edit: the shaped `value`, the `raw` characters, and whether it is `complete`. For money, `raw` is a plain number like `1250.5`.' },
    demos: [
      { id: 'money', name: 'Money', text: 'Thousands are grouped as you type, in the locale’s own way.', scene: { class: 'scene-field', before: '<b>Monthly budget</b>', after: '<span class="scene-hint">Euros, written the German way.</span>' }, state: { typed: "'1250'" }, props: { preset: "'money'", currency: "'EUR'", locale: "'de-DE'", label: "'Monthly budget'" }, events: { valueChange: '`${e.raw || "Empty"}`' } },
      { id: 'licence', name: 'A licence key', text: 'A mask of your own: `mask="****-****-****"`.', scene: { class: 'scene-field', before: '<b>Licence key</b>', after: '<span class="scene-hint">Letters turn to capitals on their own.</span>' }, state: { typed: "'k7qp-2m'" }, props: { preset: null, mask: "'****-****-****'", label: "'Licence key'" }, events: { valueChange: '`${e.value}${e.complete ? ", complete" : ""}`' } },
      { id: 'date', name: 'A typed date', text: 'The slashes write themselves.', scene: { class: 'scene-field', before: '<b>Date of birth</b>', after: '<span class="scene-hint">Day first.</span>' }, state: { typed: "''" }, props: { preset: "'date'", label: "'Date of birth'" }, events: { valueChange: '`${e.value}`' } },
    ],
    pairs: ['field', 'button'],
    related: ['phone-input', 'otp-input', 'number-input'],
  },
  'phone-input': {
    intro: ['A number field that knows where the number is from. The country list searches by name or code, the number takes that country’s spacing, and pasting a whole number with its `+` code finds the country for you.', 'The value is always the full international number (`+60123456789`), ready to store. `valid` checks the length against the country’s numbering plan; only a text message proves the line exists. It carries its own table of 57 countries instead of a large phone library.'],
    a11y: ['The country button names the country and its code; the list is a searchable listbox in a popover, and Escape hands focus back.', 'The number is a `tel` field, so phones open the right keypad and browsers can fill it in.'],
    keys: [['Enter / Space', 'Open the country list from its button'], ['Up / Down', 'Move through the countries'], ['Enter', 'Choose one and go to the number'], ['Escape', 'Close the list']],
    props: { value: ['', 'The whole number, starting with `+`.'], country: ["'US'", 'The country to start on, as a two-letter code.'], preferred: ['', 'Countries to list first.'], label: ["'Phone number'", 'The field’s accessible name.'], disabled: ['false', 'Stops it being changed.'] },
    events: { valueChange: 'When the number or country changes: `value`, `country` and whether its length is `valid`.' },
    demos: [
      { id: 'empty', name: 'Empty', text: 'With no number yet, the placeholder shows the country’s own spacing.', state: { phone: "''" }, props: { country: "'FR'" }, scene: { class: 'scene-field', before: '<b>Reservation phone</b>', after: '<span class="scene-hint">We only call if we’re running late.</span>' } },
    ],
    pairs: ['field', 'otp-input', 'button'],
    related: ['masked-input', 'combobox', 'invite-form'],
  },
  'mention-input': {
    intro: ['A message box with a list that opens where you are typing. `@` for people and `/` for actions here, but each trigger is yours: a character, a name and its items. What you pick becomes a chip that moves and deletes as one letter would.', 'The value is plain text with each mention written as `@[Maya Lindqvist](maya)`, so it is easy to store and to show again.'],
    a11y: ['It is a multi-line `textbox`; the list is a `listbox` it points to, so the highlighted name is read out while you keep typing.', 'Pasted text comes in plain, without styles from elsewhere.'],
    keys: [['Up / Down', 'Move through the list'], ['Enter / Tab', 'Put the highlighted item in the text'], ['Escape', 'Close the list and carry on typing'], ['Backspace', 'After a chip, remove it whole']],
    props: { triggers: ['', 'What opens a list: `char`, `label` and `items` (`id`, `label`, and optionally `hint`, `image` or `icon`).'], value: ['', 'The text, mentions as `@[Name](id)`.'], placeholder: ['', 'What an empty box shows.'], label: ["'Message'", 'The box’s accessible name.'] },
    events: { valueChange: 'On every edit: the text, and the mentions in it.' },
    demos: [{ id: 'empty', name: 'Empty', text: 'A fresh box: press @ or / to see the lists.', props: { value: null } }],
    pairs: ['button', 'avatar', 'comment-thread'],
    related: ['prompt-input', 'token-input', 'textarea'],
  },
  'filter-builder': {
    intro: ['Rules people can put together themselves. Each field brings its own conditions: text contains, a number is more than, a date is before, a choice is one of a list. “And” and “or” switch with a click, and groups hold rules of their own.', 'The result is a small tree you can send to a server, or run in the page: `matchFilter(row, filter, fields)` says whether a row passes.'],
    a11y: ['Every control is a native select, field or button with a name.', 'A new rule takes focus, and removing one moves focus to the rule that takes its place.'],
    props: { fields: ['', 'What can be filtered: `id`, `label`, `type` (`text`, `number`, `date`, `choice` or `yesno`) and `options` for a choice.'], value: ['no rules', 'The filter: `id`, `join` (`and` or `or`) and `rules`, each a rule or another group.'], depth: ['3', 'How deep groups may go. 1 is a flat list.'] },
    events: { valueChange: 'On every change: the whole filter, and how many rules it has.' },
    demos: [
      { id: 'flat', name: 'A flat list', text: '`depth` of 1 leaves groups out: rules only.', imports: ['filterFields', 'filterFlat'], props: { depth: '1', value: 'filterFlat' } },
    ],
    pairs: ['data-table', 'popover', 'badge'],
    related: ['data-table', 'segmented-control', 'token-input'],
  },
  'schedule-editor': {
    intro: ['Choose when something repeats without learning cron: every hour, day, week or month, on which days, at what time. It reads back as a sentence, shows the rule and lists the next runs.', 'It reads a rule as well as writing one, so an existing `0 9 * * 1-5` opens as “Every weekday at 09:00”. A rule these choices can’t show (`*/5 * * * *`) is left alone.'],
    a11y: ['The repeat choice is a segmented control; each day is a toggle button with its full name.', 'The sentence is a polite live region, so each change is read back.'],
    props: { value: ["'0 9 * * 1-5'", 'A cron rule: minute, hour, day of the month, month, day of the week.'], label: ["'Schedule'", 'The accessible name.'], runs: ['3', 'How many upcoming runs to list.'], from: ['now', 'Count the next runs from this moment.'] },
    events: { valueChange: 'On every change: the rule, and the sentence that says it.' },
    demos: [
      { id: 'monthly', name: 'Once a month', text: 'Days past the 28th come with a note: shorter months skip them.', state: { rule: "'0 8 31 * *'" }, controls: null },
      { id: 'hourly', name: 'Every hour', text: 'Pick the minute past the hour.', state: { rule: "'15 * * * *'" }, controls: null },
    ],
    pairs: ['card', 'switch', 'button'],
    related: ['date-picker', 'wheel-picker', 'agenda'],
  },
  barcode: {
    intro: ['A barcode drawn as crisp SVG at any size. `code128` holds any text and packs digits in pairs, `ean13` and `upca` are the ones on products, `code39` the older one on badges and parts.', 'For EAN and UPC, leave out the last digit and it is worked out for you; a wrong one is reported instead of drawn.'],
    a11y: ['It is one image, named after its value; a value that doesn’t fit the format is announced as an error.', 'It keeps dark bars on a light ground in dark mode, because most scanners need that.', 'Under reduced motion the bars are simply there.'],
    props: { value: ['', 'What it says.'], format: ["'code128'", '`code128`, `ean13`, `upca` or `code39`.'], showText: ['true', 'Writes the value under the bars.'], label: ['', 'An accessible name of your own.'] },
    demos: [
      { id: 'product', name: 'On a product', text: '`format="ean13"`, with the check digit added.', state: { code: "'400638133393'" }, props: { format: "'ean13'" }, scene: { class: 'scene-ring', before: '<span class="scene-who"><b>Stabilo point 88</b><small>Fineliner, 0.4 mm</small></span>' }, controls: null },
      { id: 'badge', name: 'On a badge', text: '`format="code39"` for older readers.', state: { code: "'STAFF 2071'" }, props: { format: "'code39'" }, scene: { class: 'scene-ring', before: '<span class="scene-who"><b>Kenji Mori</b><small>Workshop, building C</small></span>' }, controls: null },
    ],
    pairs: ['event-ticket', 'card'],
    related: ['qr-code', 'event-ticket'],
  },
}
