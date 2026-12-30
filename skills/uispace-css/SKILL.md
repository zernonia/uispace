---
name: uispace-css
description: Find out why a style isn't applied, or where one comes from - which rule wins, which ones lose and why - then fix the cause without !important and prove that nothing else on the page changed. Use when a class or a rule "does nothing", Tailwind utilities are ignored, two UI libraries clash, styles are full of !important, or before moving, merging or deleting CSS. Works with any framework and any styling.
---

# Why doesn't this style apply?

Never guess at the cascade, and never answer it with `!important`. The browser knows which rule won and why. Ask it,
fix the cause, then show that the rest of the page stayed as it was.

## 1. Ask the browser

With the app running, from the project's folder:

```sh
node <this skill>/scripts/why.mjs http://localhost:3000/shop ".card button" padding background-color
```

It prints the winner of each property, every rule that lost and the reason, with its file and line. Leave the properties
out to see them all. `--nth=2` takes the second match, `--hover` holds the pointer over it, `--width=390` and `--dark`
change the window. It only reads.

It needs Playwright or Puppeteer in the project (`playwright-core` is enough) and Chrome. If there is neither, ask before
adding one.

## 2. From the reason to the cure

| It says | So | Do |
|---|---|---|
| the winner is **in no layer**, and yours is in one | Tailwind 4 and many libraries keep their CSS in layers. Anything outside a layer beats everything inside one, however specific | Put the outsider in a layer: your own reset in `@layer base { … }`, a library with `@import "lib.css" layer(lib)`. Say the order once, first: `@layer theme, base, lib, components, utilities;` |
| **layer “a” comes after “b”** | the order of the layers decides, whatever the selectors weigh | Change that first line, or move the rule to the layer it belongs in |
| it is **more specific** | a longer selector somewhere else | Shorten the winner with `:where()`, or move your rule to where the winner is. Don't answer with a longer one |
| **same weight, and it comes later** | the order of the files decides | Change the order of the imports |
| the winner has **!important** | somebody lost this fight before | Find what it was fighting, fix that, take the `!important` out |
| the **style attribute** beats every selector | a script or a library sets it | Use the library's own option or CSS variable |
| **no stylesheet has a rule** for the class | a typo, or Tailwind never saw it: built from pieces (`bg-${color}`), or in a folder it doesn't read | Write whole class names, or add the folder with `@source` |
| it **only counts with** @media … | not at this width, or not in this mode | Ask again with `--width` or `--dark` |
| `--brand` **has no value here** | the variable is set further in, or a popup is drawn outside the element that sets it | Set it on `:root`, or draw the popup inside |
| it **does nothing here** | the property needs something else: a position, a flex parent, a block | Change that instead |
| **thrown away** | the browser doesn't understand the value | Correct it |

One cause usually breaks more than the element you were asked about. Look for the others before you choose the fix.

## 3. Fix it, and prove the rest stayed

```sh
node <this skill>/scripts/same.mjs save before http://localhost:3000/shop http://localhost:3000/account
node <this skill>/scripts/same.mjs check before     # now, before you change anything
# change the CSS
node <this skill>/scripts/same.mjs check before
```

It compares the computed style of every element, in light, in dark and at a phone's width, and names what changed on which
element. The check before the change should find nothing. If it does find something, that part of the page moves by itself (a
clock, a carousel): leave it out of the list later.

Read the list with the user: what you meant to change, what else the same cause had broken, and anything that got worse. If
something you didn't mean to touch is on it, the fix is too wide. The copies are kept in `.css-same/`; delete it at the end.

## What it can't see

Styles inside a shadow root or an iframe, and anything that shows only after a press. It asks Chrome, so a fault that only
Safari or Firefox has needs a look there.
