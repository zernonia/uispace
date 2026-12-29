# States

Every control has six looks: resting, hovered, pressed, focused, disabled, busy. Most unfinished
interfaces have one and a half.

## Hover

- Change one thing, a step: the background a shade, or the text from muted to full. Not the size, not
  a border that wasn't there (it moves what is round it).
- Only where there is a pointer: `@media (hover: hover)`. On a phone a hover sticks.
- The whole row that can be pressed shows it, not just its text.

## Pressed

The quickest win there is. `:active { scale: 0.98 }` on buttons, or one shade darker, with no
delay on the way in.

## Focus

- One look for everything, in the brand's colour, on `:focus-visible`: a 2px ring with a 2px gap for
  buttons and links; for fields, the border turns to the colour with a soft 3px ring.
- `outline: none` without a replacement is a bug, always.
- Put it in the base styles once. Remove the copies.
- `overflow: hidden` clips an outline: use `outline-offset: -2px` there.

## Selected

A tinted fill of the brand's colour, about 12%, and stronger text. Not a thicker border: 1px to 2px
moves the content. If it must have a border, keep the width and change the colour. A marker that
slides from the old tab to the new one shows what happened.

## Busy

- The button says it at once, keeps its width, and can't be pressed twice (`aria-busy`, and ignore the
  press rather than using `disabled`, which drops the focus).
- Under 300ms show nothing: a flash of a spinner is worse than none.
- Content that is loading keeps its shape: a skeleton with the same rows and heights, so nothing jumps.
- Over ten seconds, say what is going on.

## Done and failed

- Say it where the person is looking: the button itself, or a line beside it. A toast is for something that
  happened elsewhere.
- An error sits under its field, in words that say what to do ("16 digits, you have 12"), joined to the
  field with `aria-describedby` and `aria-invalid`. Check when the person leaves the field or submits,
  not on every key; once it has failed, clear it as soon as it is right.
- On submit, move the focus to the first field that failed.
- Keep what they typed. Always.

## Nothing here

An empty list says what would be here and offers the first step. A search with no results repeats
what was searched and offers to clear it.

## Deleting

Undo beats asking. If it can't be undone, ask, name the thing, and put the verb on the button:
"Remove Hana", not "OK".
