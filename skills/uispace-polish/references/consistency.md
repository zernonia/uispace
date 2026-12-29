# Consistency

The script counts how many different values the page uses. The count is a hint: five radii may be right,
and three may be wrong. Look for values that are nearly the same: 6, 7 and 8px, or `#ccc` beside `#d5ddd7`.
Nobody chose those.

## Radii

Two or three, and `round`: small for controls, larger for cards. What sits inside something rounded has a
smaller radius: the outer one less the gap between them. A menu with a 10px corner and 4px of padding
has 6px items.

## Borders and shadows

- One border colour, a tint of the page's own hue. Pure grey on a warm page looks dirty.
- A card has a border or a shadow. Both at full strength is heavy.
- Two or three shadows, by how far something floats: card, menu, dialog. Tint them with the text colour
  at low strength, never pure black at 20%.

## Type

- Five or six sizes. Nothing under 12px, and body text at 14 to 16.
- Tell levels apart with weight and colour before size.
- `font-variant-numeric: tabular-nums` where numbers line up or change.
- `text-wrap: balance` on headings, `pretty` on paragraphs.
- "…" not "...", real quotes, and a proper × or an icon rather than the letter.

## Space

- A step of 4. The gap inside a group is smaller than the gap between groups; if they are equal,
  nothing belongs together.
- Controls in a row have one height.
- Icons are centred by eye: a play triangle sits a little to the right.

## Colour

- The brand's colour means "you can act here" or "this is chosen". Spread on decoration, it says nothing.
- One solid button in a view. The rest are quiet.
- Green, amber and red keep their meanings, and never carry it alone: there is a word or a shape too.

## Changing it

If the project has tokens, move the strays to the nearest one. If it has none, write six to ten
(radius ×2, border, muted text, two shadows, one duration, one curve) in the base styles and use them
where you are already working. Don't rewrite the whole app: say what is left.
