// What a number stepper does, as a person meets it. It knows nothing about any framework.
//   node run.mjs checks-example.mjs react=http://localhost:5173/?fw=react vue=http://localhost:5173/?fw=vue
//
// Each check: what it is, the props to start with, and what to do. `t` has press, down, up, away, key, focus, text, attr,
// count, events, set (new props from outside), second (another one, in #b), remove, follow, wait, is, and the page itself.
const NUMBER = '#a [role=spinbutton]', MORE = '#a button[aria-label^=More]', LESS = '#a button[aria-label^=Less]'
const number = async (t, sel = NUMBER) => Number(await t.text(sel))

export default [
  ['It starts at the number it is given', { defaultValue: 3 }, async (t) => {
    t.is(await number(t), 3)
  }],
  ['A press on + adds one, a press on − takes it off', { defaultValue: 3 }, async (t) => {
    await t.press(MORE); t.is(await number(t), 4)
    await t.press(LESS); await t.press(LESS); t.is(await number(t), 2)
  }],
  ['It stops at the end, and says nothing there', { defaultValue: 9, max: 10 }, async (t) => {
    for (let i = 0; i < 4; i++) await t.press(MORE)
    t.is(await number(t), 10); t.is(await t.events(), [10])
  }],
  ['One event for each change, with the new number', { defaultValue: 3 }, async (t) => {
    await t.press(MORE); await t.press(MORE); await t.press(LESS)
    t.is(await t.events(), [4, 5, 4])
  }],
  ['Holding + keeps counting, and letting go stops it', { defaultValue: 0, max: 100 }, async (t) => {
    await t.down(MORE); await t.wait(1000); await t.up(); await t.wait(80)
    const n = await number(t); if (n < 5 || n > 16) throw new Error(`counted to ${n}`)
    await t.wait(400); t.is(await number(t), n)
  }],
  ['Sliding off the button stops it', { defaultValue: 0, max: 100 }, async (t) => {
    await t.down(MORE); await t.wait(600); await t.away(); await t.wait(80)
    const n = await number(t); await t.wait(400); t.is(await number(t), n); await t.up()
  }],
  ['Arrows, Page Up and Down, Home and End', { defaultValue: 20, max: 50 }, async (t) => {
    await t.focus(NUMBER); const seen = []
    for (const k of ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End']) { await t.key(k); seen.push(await number(t)) }
    t.is(seen, [21, 20, 30, 20, 0, 50])
  }],
  ['Other keys change nothing', { defaultValue: 5 }, async (t) => {
    await t.focus(NUMBER); await t.key('a', 'Tab', 'Enter')
    t.is(await number(t), 5); t.is(await t.events(), [])
  }],
  ['A new number from outside shows', { value: 3 }, async (t) => {
    await t.set({ value: 7 }); t.is(await number(t), 7)
    await t.follow('value'); await t.press(MORE); t.is(await number(t), 8)
  }],
  ['It stays put when its owner says no', { value: 3 }, async (t) => {
    await t.press(MORE); t.is(await number(t), 3); t.is(await t.events(), [4])
  }],
  ['A new limit from outside counts at once', { defaultValue: 5, max: 6 }, async (t) => {
    await t.set({ defaultValue: 5, max: 20 }); for (let i = 0; i < 4; i++) await t.press(MORE)
    t.is(await number(t), 9)
  }],
  ['A prop left out has its default, and so has one that is undefined', { defaultValue: 1 }, async (t) => {
    t.is(await t.count('#a button'), 2)
    await t.page.evaluate(() => window.lab.set({ defaultValue: 1, buttons: undefined, max: undefined })); await t.wait(60)
    t.is(await t.count('#a button'), 2); t.is(await t.attr(NUMBER, 'aria-valuemax'), '10')
  }],
  ['Its buttons go when told', { defaultValue: 1 }, async (t) => {
    await t.set({ defaultValue: 1, buttons: false }); t.is(await t.count('#a button'), 0)
  }],
  ['A screen reader hears its name, its number and its limits', { defaultValue: 3 }, async (t) => {
    const heard = []; for (const k of ['aria-label', 'aria-valuenow', 'aria-valuemin', 'aria-valuemax', 'tabindex']) heard.push(await t.attr(NUMBER, k))
    t.is(heard, ['Guests', '3', '0', '10', '0'])
  }],
  ['At the end its button says it is off, and only that one', { defaultValue: 10 }, async (t) => {
    t.is([await t.attr(LESS, 'aria-disabled'), await t.attr(MORE, 'aria-disabled')], ['false', 'true'])
  }],
  ['Taken away while held, it goes quietly', { defaultValue: 0, max: 100 }, async (t) => {
    await t.down(MORE); await t.wait(600); await t.remove()
    const n = (await t.events()).length; await t.wait(400)
    t.is((await t.events()).length, n); t.is(await t.count('#a *'), 0); await t.up()
  }],
  ['Two on a page leave each other alone', { defaultValue: 3 }, async (t) => {
    await t.second({ defaultValue: 8 }); await t.press(MORE)
    t.is([await number(t), await number(t, '#b [role=spinbutton]')], [4, 8])
  }],
]
