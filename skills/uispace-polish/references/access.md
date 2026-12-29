# Keyboard, names, contrast

## Use the element that already does it

| It looks like | It is |
|---|---|
| something you press | `<button type="button">` |
| something that takes you elsewhere | `<a href>` |
| on or off, at once | `<button role="switch" aria-checked>` or a checkbox |
| one of a few | radio inputs in a `<fieldset>` |
| a window over the page | `<dialog>` with `showModal()` |
| a small panel by a button | the `popover` attribute |

A `div` with a click handler has no focus, no Enter, no Space and no name. Swap the tag and reset its look;
don't add five attributes.

## Menus and dialogs

- **Open:** the focus goes in: a dialog's first field, a menu's first item (or the chosen one).
- **Escape** closes the top one only. A press outside closes a menu.
- **Close:** the focus goes back to what opened it. If that is gone (its row was deleted), to the next
  sensible thing, not to the top of the page.
- **Inside a menu:** Up and Down move, Home and End jump, typing a letter finds.
- **Inside a dialog:** Tab stays in it. `<dialog>` does this for you, and gives back the focus.
- The button says it: `aria-haspopup`, `aria-expanded`.

If the project has a headless library (UI SDK, Radix, Reka UI, Base UI, Ark), use its menu. Writing one by
hand is the last choice.

## Names

- A field has a visible label. A placeholder is an example, and it goes away.
- An icon button has an `aria-label` that says what it does to what: "Remove Hana Sato". Its icon has
  `aria-hidden="true"`.
- `alt=""` for a picture that repeats the text beside it; a face next to a name is one.
- `<html lang>`, a `<title>` for each page, one `<h1>`, headings in order.
- News that appears by itself ("Invitation sent") sits in a `role="status"` that was already on the page.

## Contrast

- 4.5:1 for text, 3:1 for large text (24px, or 18.7px bold) and for the edge of a field or an icon that matters.
- The usual one: muted text that is too light. Darken it, keep its hue. In OKLCH only lightness changes:
  on white, about 0.52 or less passes.
- A coloured word on its own pale tint: darken the word, not the tint.
- Placeholder text counts. So does dark mode, checked on its own.
- Dim with a colour, not with `opacity`.

## Size

At least 24 by 24px, 32 for comfort, 44 on a phone. The mark can stay small: pad the button, or grow
its reach with `::before { position: absolute; inset: -8px }`.

## Fields

`autocomplete`, the right `type` and `inputmode`, and 16px text on a phone, or iOS zooms in.
Let people paste. Take spaces in a card number.
