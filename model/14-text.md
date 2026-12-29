# Text

The text styles of iOS 26, which element uses which, and the distances around them. A page of its own, because no other page speaks of text and the glass, its buttons and its bars all refer to it. Read from build 23G90; Apple's font itself is not in this repository.

The app was not compared with this page yet, so there is no "On main" table. All sizes are points. "Large" is the text size a phone is delivered with.

## The styles

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.14.1 | **A style is a pair of size and line height** for each text size, a table and no formula: the two tables below | settled | TY §1 |
| 2.14.2 | **Short and tall.** The same size and weight with 2 less or 2 more line height. Buttons, menus and footers use the short ones | settled | TY §1 |
| 2.14.3 | **Weights** as font weight values: medium 0.23, semibold 0.30, bold 0.40, heavy 0.56, black 0.62. The setting Bold Text raises regular to semibold, medium to bold, semibold to heavy, bold to black | settled | TY §1 |
| 2.14.4 | **Letter spacing** is no part of a style. It comes from the size alone, the same for every weight: size · u/2048, with u from the table below and straight lines between its sizes | settled | TY §2 |
| 2.14.5 | **Drawing.** One font with an optical size of 17 to 96, set to the text's size. Up to 17 the text drawing, from 28 the display drawing, whose letters are narrower. Between them a blend that is not linear: −1 at 17, −0.91 at 19, −0.18 at 24, 0 at 28 | settled | TY §3 |

At Large:

| Style | Size | Line height | Weight | Emphasized | Letter spacing |
| --- | --- | --- | --- | --- | --- |
| Extra large title | 36 | 42 | bold | black | +0.37 |
| Extra large title 2 | 28 | 34 | bold | black | +0.38 |
| Large title | 34 | 41 | regular | bold | +0.39 |
| Title 1 | 28 | 34 | regular | bold | +0.38 |
| Title 2 | 22 | 28 | regular | bold | −0.26 |
| Title 3 | 20 | 25 | regular | semibold | −0.45 |
| Headline | 17 | 22 | semibold | semibold | −0.43 |
| Body | 17 | 22 | regular | semibold | −0.43 |
| Callout | 16 | 21 | regular | semibold | −0.31 |
| Subheadline | 15 | 20 | regular | semibold | −0.23 |
| Footnote | 13 | 18 | regular | semibold | −0.08 |
| Caption 1 | 12 | 16 | regular | semibold | 0 |
| Caption 2 | 11 | 13 | regular | semibold | +0.06 |

(settled, TY §1)

The other text sizes, size/line height:

| Style | xS | S | M | xL | xxL | xxxL | AX1 | AX2 | AX3 | AX4 | AX5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Extra large title | 33/39 | 34/40 | 35/41 | 38/44 | 40/46 | 42/48 | 44/50 | 46/52 | 48/54 | 50/56 | 52/58 |
| Extra large title 2 | 25/31 | 26/32 | 27/33 | 30/36 | 32/38 | 34/40 | 36/42 | 38/44 | 40/46 | 42/48 | 44/50 |
| Large title | 31/38 | 32/39 | 33/40 | 36/43 | 38/46 | 40/48 | 44/52 | 48/57 | 52/61 | 56/66 | 60/70 |
| Title 1 | 25/31 | 26/32 | 27/33 | 30/36 | 32/38 | 34/41 | 38/46 | 43/51 | 48/57 | 53/61 | 58/68 |
| Title 2 | 19/24 | 20/25 | 21/26 | 24/30 | 26/32 | 28/34 | 34/41 | 39/47 | 44/52 | 50/59 | 56/66 |
| Title 3 | 17/22 | 18/23 | 19/24 | 22/28 | 24/30 | 26/32 | 31/38 | 37/44 | 43/51 | 49/58 | 55/65 |
| Headline | 14/19 | 15/20 | 16/21 | 19/24 | 21/26 | 23/29 | 28/34 | 33/40 | 40/48 | 47/51 | 53/62 |
| Body | 14/19 | 15/20 | 16/21 | 19/24 | 21/26 | 23/29 | 28/34 | 33/40 | 40/48 | 47/56 | 53/62 |
| Callout | 13/18 | 14/19 | 15/20 | 18/23 | 20/25 | 22/28 | 26/32 | 32/39 | 38/46 | 44/52 | 51/60 |
| Subheadline | 12/16 | 13/18 | 14/19 | 17/22 | 19/24 | 21/26 | 25/31 | 30/36 | 36/43 | 42/50 | 49/58 |
| Footnote | 12/16 | 12/16 | 12/16 | 15/20 | 17/22 | 19/24 | 23/29 | 27/33 | 33/40 | 38/46 | 44/52 |
| Caption 1 | 11/13 | 11/13 | 11/13 | 14/19 | 16/21 | 18/23 | 22/27 | 26/32 | 32/39 | 37/44 | 43/51 |
| Caption 2 | 11/13 | 11/13 | 11/13 | 13/18 | 15/20 | 17/22 | 20/25 | 24/29 | 29/35 | 34/41 | 40/48 |

(settled, TY §1. Apple's public page differs in eight line heights: CONFLICTS.md, item 24)

| Letter spacing (2.14.4), size | 6 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| u | +82 | +38 | +24 | +12 | 0 | −12 | −22 | −32 | −40 | −52 |

| Size | 20 | 22 | 24 | 28 | 32 | 36 | 50 | 64 | 80 and up |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| u | −46 | −24 | +6 | +28 | +26 | +21 | +14 | +7 | 0 |

(settled, TY §2)

## Which element uses which

"Emph." is the emphasized weight of the style. A colour marked "–" was not read: G54.

| Element | Style | Weight | Colour |
| --- | --- | --- | --- |
| Large title of a page | Large title, emph. | bold | label |
| The same with a subtitle | Title 2, emph.; subtitle Caption 2 | bold; medium | label; secondary |
| Small title in the bar | Headline, or short Body, emph. (G53) | semibold | label |
| The same with a subtitle | Short Subheadline, emph.; subtitle short Caption 1 | semibold; regular | label; secondary |
| Title of a sheet | None of its own: the small title of its bar | as there | as there |
| Row: title | Body | regular | label |
| Row: subtitle | Subheadline | regular | secondary |
| Row: value at the right | Body | regular | secondary |
| Disabled row | The same | the same | title and value tertiary, subtitle quaternary |
| Section header | Body, emph., not in capitals | semibold | secondary |
| Section header, prominent | Title 3, emph. | semibold | – |
| Section header, extra prominent | Title 2, emph.; second text Subheadline | bold; regular | – |
| Section footer | Short Footnote | regular | secondary |
| Tab label | Size 10, not one of the styles; does not follow the text size | medium; selected semibold | – |
| Menu item | Short Body | regular; emphasized semibold | label |
| Menu item: subtitle | Footnote | regular | – |
| Menu: title and section header | Footnote | medium | – |
| Alert: title | Headline; without a message Body | semibold; regular | label |
| Alert: message | Subheadline; without a title Body | regular | secondary; without a title label |
| Button | 2.12.5 and the size table in [13-buttons.md](13-buttons.md) | | |
| Button in a bar | 2.13.4 | | |
| Button of an alert | 2.9.4 in [11-families.md](11-families.md) | | |

(settled; the small title's line height, and the sheet's title, which holds for a sheet with a navigation bar: settled law, input open; TY §4)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.14.6 | **Alert text** never gets smaller than at Large | settled | TY §4 |
| 2.14.7 | **Distances in a menu.** Item: 27 from the top to the first baseline, 19 from baseline to baseline, 15 from the last baseline to the bottom, 14 with a subtitle; 28 at the sides. Section: 10 at the top and the bottom. Title: 20 top, 24 left, 8 bottom, 24 right. The motion of a menu was read from another build ([10-popup.md](10-popup.md)); no number is carried between them | settled | TY §4 |
| 2.14.8 | **Label colours** on a plain page: the table below. On glass they are vibrant (2.9.1); for a button's words see G43 | settled | TY §5 |

| Rank | rgb, light | Alpha | Alpha, Increase Contrast | rgb, dark | Alpha | Alpha, Increase Contrast |
| --- | --- | --- | --- | --- | --- | --- |
| Label | 0, 0, 0 | 1 | 1 | 255, 255, 255 | 1 | 1 |
| Secondary | 60, 60, 67 | 0.60 | 0.80 | 235, 235, 245 | 0.60 | 0.70 |
| Tertiary | as secondary | 0.30 | 0.70 | as secondary | 0.30 | 0.55 |
| Quaternary | as secondary | 0.18 | 0.55 | as secondary | 0.16 | 0.40 |
| Quinary (not public) | as secondary | 0.09 | 0.40 | as secondary | 0.08 | 0.20 |

(settled, TY §5)

## Large title and small title

Two labels. The large one moves with the page and goes out of sight under the bar, by the scroll edge effect if the page has taken it in as content (2.18.14; CONFLICTS.md, item 39); the small one stays in the bar.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.14.9 | **Room of the large title**, one line: 52 high at Large, its baseline 36 from the top and 16 from the bottom | settled | TY §4 |
| 2.14.10 | **Switch.** progress = (visible height − 14)/(full height − 14). Below 0.05 the small title is on and the large one off, else the reverse. At Large that is with 15.9 of the 52 left, after 36.1 of scrolling: the letters are just gone | settled | TY §4 |
| 2.14.11 | **How it changes.** Both opacities together, 0.2 s, ease in and out, started once at the switch; it does not follow the finger and has no spring. Without a finger scrolling it is set at once. No change while a search is active or a page is coming or going | settled | TY §4 |
| 2.14.12 | **Pulled past the top** the large title is scaled by 1 + (height − resting height)/(0.66 · screen height), at most 1.1 | settled | TY §4 |

## Distances on a page

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.14.13 | **Side margin** of a page or list: 20 if it is wider than 320, else 16 | settled law, input open (G52) | TY §6 |
| 2.14.14 | **Row.** Text 16 from the left and right and 15 from the top and bottom; 4 from title to subtitle; 16 from picture to text. Least height: line height of Body + 30, so 52 at Large; it stops growing at xxxL | settled | TY §6 |
| 2.14.15 | **Section.** Header 10 above and 10 below its text; footer 8 above and 6 below | settled | TY §6 |
| 2.14.16 | **Block of an inset list.** Corner 26 | settled; its side margin open (G52) | TY §6 |

## With Inter 4.1 in place of Apple's font

**Our own measurement, not a reading of iOS.** Nothing here says what iOS does.

Sizes, line heights, weights, colours and distances are taken over as they are. The letter spacing is not, because Inter's letters have other widths. The table gives points per letter at Large, with Inter's optical size set to the text's size (14 to 32). "As iOS" is where the value of 2.14.4 is right to within 0.05.

| Size | regular | medium | semibold | bold | black |
| --- | --- | --- | --- | --- | --- |
| 10 | | as iOS | +0.21 | | |
| 11 | as iOS | | +0.16 | | |
| 12 | as iOS | | +0.11 | | |
| 13 | as iOS | | +0.04 | | |
| 15 | as iOS | | −0.07 | | |
| 16 | as iOS | | −0.11 | | |
| 17 | −0.35 | −0.27 | −0.19 | | |
| 20 | as iOS | | −0.31 | | |
| 22 | −0.59 | | | as iOS | |
| 28 | −0.45 | | | −0.07 | +0.07 |
| 34 | −0.30 | | | +0.07 | |
| 36 | | | | +0.03 | +0.11 |

(approximation; TY, "For a skin with Inter". The aim is a line as long as in Apple's font, from the mean letter width of one English sample, without kerning. Another text size needs its own measurement. Inter's capitals stay higher, 0.728 of the size against 0.705; spacing does not mend that) The empty cells, the other text sizes and the weight numbers: G74.

## Open here

G52 to G54 and G74 in [12-open.md](12-open.md). Nothing here was compared with a picture or a running device.
