# Motion

Motion answers a question: did that work, where did this come from, where did it go? If it
answers none of them, take it out.

## How long

| What | Time |
|---|---|
| Hover, press, colour | 120 to 180ms |
| A switch, a tab's marker, a tick | 180 to 250ms |
| A menu, popover, tooltip arriving | 150 to 220ms |
| A dialog, drawer or sheet arriving | 220 to 350ms |
| Anything leaving | about two thirds of its arrival |

Things people do a hundred times a day want the short end, or nothing: a command palette, a
keyboard-driven list. A tooltip waits before the first one, and the next one beside it is instant.

## Which curve

- **Arriving:** fast at first, then settling: `cubic-bezier(0.2, 0.8, 0.2, 1)`. Never `ease-in`: it
  feels late.
- **Moving from one place to another:** `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Following a finger:** a spring that starts at the speed the finger had.
- **A small overshoot** suits something small that a person set off: a switch, a like. Not a
  dialog, never text.

In uispace these are the springs `--us-spring-snappy`, `-bouncy` and `-gentle`. In a project
without tokens, add three: `--ease-out`, `--ease-move`, and one duration for feedback.

## What to move

- `transform` and `opacity`. Not `width`, `height`, `top`, `left` or `margin`.
- A panel that opens downwards: `grid-template-rows: 0fr` to `1fr`, with `min-height: 0; overflow: hidden`
  on the child.
- Small distances. A menu rises 4px and scales from 0.97, from the corner nearest its button
  (`transform-origin`). A dialog scales from 0.97. Nothing starts at `scale(0)`.
- Name the properties. `transition: all` animates whatever changes next year.

## Leaving

What appears with motion and vanishes without feels broken. In plain CSS:

```css
.menu {
  transition: opacity 160ms var(--ease-out), scale 160ms var(--ease-out), display 160ms allow-discrete;
  opacity: 0;
  scale: 0.97;
  display: none;
}
.menu[data-open] {
  opacity: 1;
  scale: 1;
  display: block;
  @starting-style { opacity: 0; scale: 0.97; }
}
```

A list row that is removed: let it fade, then close the gap. Don't make the rows below jump.

## Interrupted

Press twice quickly. A transition turns round from where it is; a keyframe animation starts over.
Use transitions for what a person can reverse.

## Rest

Nothing loops for ever unless it says "working" or "live", and then it is small. Hover never
lifts a card that does nothing when pressed: it promises something.

## Less motion

```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; scroll-behavior: auto !important; }
}
```

Good as a safety net. Better: keep the fade, drop the travel. A spinner may keep turning.
