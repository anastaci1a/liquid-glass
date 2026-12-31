# Liquid Glass, written down

This repository is a model of Liquid Glass, the glass material of iOS 26: what it does to the picture behind it, how it reacts to light, size and touch, and how a menu grows out of its button. It is written as numbered rules and values, precise enough to build from without looking at the original.

It exists so that [Localica](https://github.com/anastaci1a/localica), an Android music player, can draw the same glass. Nothing here is specific to that app.

## Start here

| If you want | Read |
| --- | --- |
| Where the model stands, in plain words | [model/STATUS.md](model/STATUS.md) |
| The model itself, and how to read a row | [model/README.md](model/README.md) |
| Everything that is not known yet | [model/12-open.md](model/12-open.md) |
| The menu motion as a program you can run | [model/twin/](model/twin/) |

## What is in the model

Parts 01 to 10 are numbered in the order in which they are built. Each one states its rules once, and the others point to it.

| Part | What it covers |
| --- | --- |
| [00 Shared](model/00-shared.md) | Symbols, variants, inputs, order of evaluation, what a screen without headroom changes, soft edges without steps, settings |
| [01 Color filter](model/01-color-filter.md) | Blur, color change and fill behind a button |
| [02 Refraction](model/02-refraction.md) | How the edge bends the picture; the outline of every shape as a formula, and which thing has which corner |
| [03 Edge highlights](model/03-edge-highlights.md) | The bright line and the colored bleed |
| [04 Shadow](model/04-shadow.md) | The shadow |
| [05 Adaptation](model/05-adaptation.md) | Light, dark, brightness behind the glass, accessibility |
| [06 Size](model/06-size.md) | The same recipe at another size |
| [07 Clear and tint](model/07-clear-and-tint.md) | Clear glass, dimming, tint |
| [08 Press](model/08-press.md) | What a button does under a finger, which surfaces answer one, the light on glass that holds rows and buttons, springs, the mark of a tab bar as it is dragged, the thumbs of a switch and a slider, one table of how every kind of thing that can be tapped shows a finger, rows of a list on glass |
| [09 Appear and disappear](model/09-appear-disappear.md) | Coming, going, joining |
| [10 Popup](model/10-popup.md) | The menu that grows from its button, frame by frame |
| [11 Families](model/11-families.md) | Controls and what their clear lens draws at its edge, loupe, tab bar, switch and slider at rest and not available, buttons of an alert and derived recipes |
| [12 Open](model/12-open.md) | Every unknown, and what holds until it is known |
| [13 Buttons](model/13-buttons.md) | Glass buttons at rest, of each kind and size, tinted and switched off; bars and their groups, and which sign, word and side a button there has; buttons without glass at rest, switched off and deleting |
| [14 Text](model/14-text.md) | Text styles, which element uses which, the title of a navigation bar, distances |
| [15 Sheets and alerts](model/15-sheets-and-alerts.md) | How an alert, a sheet, an action sheet and a popover are built, how large they are and where their words stand, how they come and go and lie over one another, what a tap beside them does; the bar of a sheet; the menu of Control Center |
| [16 Scroll edge](model/16-scroll-edge.md) | How a page fades out under a navigation bar, a toolbar and a tab bar, which glass has no such fade, and when the words of the status bar are black or white |
| [17 Pages](model/17-pages.md) | How one page follows another: the slide, the swipe back, a change of tabs, the same in a sheet, and what the glass in front of the pages does meanwhile |
| [Tables](model/tables.md) | Worked numbers by size and brightness |

## How far to trust a value

No value is made up. Every row carries a tag that says how it is known, and a source.

| Tag | Meaning |
| --- | --- |
| settled | Read exactly, published by the platform's owner, or computed from such values |
| settled law, input open | The rule is known; which case a live surface is in is not |
| approximation | A chosen simplification or a measured value, with its known error |
| open | Not known. The row says what holds meanwhile |

The popup's motion was read from build 24B156 and compared with 23G90; its melt and every other part were read from 23G90. Where the two builds differ, the row says so.

## Checking it

The popup motion also exists as a program, the twin. It prints every frame of the motion, and its expected output is stored beside it. This takes about 50 seconds, and no output means identical:

```sh
cd model/twin && node reference-twin.js | cmp - reference-twin.out
```

`check.js` checks the model against the three documents it was merged from: every line of them has a place in [MAP.md](MAP.md), and every disagreement between them is decided in [CONFLICTS.md](CONFLICTS.md). The three documents are not in this repository, so that check runs only where they are. Forty-seven readings of iOS 26 were added later, from 2026-12-28 to 2026-12-30; what they contradict is in CONFLICTS.md too, and the script does not check them.

## How it changes

A value changes only in the one row that states it, together with its tag and its source. An open value becomes settled only with its evidence. A change to the popup is made in the twin too. The full rules are in [model/README.md](model/README.md).

This is an independent description. It is not affiliated with or endorsed by Apple, and Liquid Glass is Apple's name for its material.
