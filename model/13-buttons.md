# Buttons and bars at rest

How a glass button is put together, from bottom to top, and how a bar groups its buttons. A page of its own, because it is neither a step of the material (01 to 07) nor a recipe of another family (11): it says which of those recipes a button takes, how large it is and what stands on it. Under a finger: 2.11.1 to 2.11.22 in [08-press.md](08-press.md). The buttons of an alert are another kind, 2.9.1 to 2.9.10 in [11-families.md](11-families.md). Buttons without glass: 2.20.1 to 2.20.7 below, under a finger 2.19.1 to 2.19.11 in 08. Which sign or word a button of a bar shows, and at which side it stands: 2.13.16 to 2.13.20.

The app was not compared with this page yet, so there is no "On main" table. All sizes are points. Text styles are those of [14-text.md](14-text.md); "short" is its 2.14.2. With the glass switch of the system off there is no glass button: 2.7.2; the gray and the filled button that stand in for it: 2.20.1, 2.20.7. The page under a bar fades, and gives the glass of the bar its brightness: [16-scroll-edge.md](16-scroll-edge.md).

## A button, from bottom to top

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.12.1 | **Order.** One piece of glass in the button's shape, nothing filled below it (one exception in 2.12.8); its words and icon, inside the same view; the lights of a touch (2.11.9) | settled | GB, bottom to top; §1 |
| 2.12.2 | **Kinds.** Four, in the table below. Prominent changes the tint, the rule for the colour of the words, how they are drawn (not vibrant) and the tint when switched off. Height, insets, corner, font and icon stay | settled; the tint of a prominent clear button without a colour open (G44) | GB §1 |
| 2.12.3 | **Tint.** The button hands over the plain colour, resolved for light or dark, with its alpha, and applies nothing else. What is drawn is 2.5.7a and 2.5.7b, at p = 1 except while the glass comes or goes, and evenly up to the outline (2.5.9). In numbers: "A tinted or switched-off glass button" below | settled; the even fill: settled law, input open (G19) | GB §3; TN 1, 2 |
| 2.12.4 | **Height.** No fixed and no least height: one line of text, or the icon, plus the insets of the size table | settled; the heights in the table: settled law, input open | GB §2 |
| 2.12.5 | **Weight of the words.** Regular. For the primary action semibold in UIKit; for the default action bold in SwiftUI. The role decides it, not the tint: a prominent button without that role is regular. Bars have their own (2.13.4) | settled | GB §2; TY §4 |
| 2.12.6 | **Icon.** In the text's style, at the symbol scale "large", before the words. Between icon and words 0, unless the app sets a gap, which then grows with the text size. Between title and subtitle 1 | settled; the height of an icon open (G46) | GB §2 |
| 2.12.7 | **Shape.** A capsule at every size; in UIKit of the continuous curve, so without half circles at its ends (2.21.3, 2.21.10 in [02-refraction.md](02-refraction.md)). Only if the app asks for a rounded rectangle: SwiftUI ceil(0.35 · height/2), UIKit 14 for mini and small, 17 for medium, 25 for large. A button with an icon and no words, menu mark or subtitle is a circle: diameter = icon height + 2 · top inset | settled; the circle for images that are not symbols open (G46); SwiftUI's curve open (G106) | GB §2; SH §2; CONFLICTS.md, item 70 |
| 2.12.8 | **Selected**, plain glass. The tint is a fill behind the glass. Words white if 1.05/(Y + 0.05) is above 2, with Y the tint's luminance, else black. No vibrant treatment (2.12.9a) | settled; how Y is weighed open (G45) | GB §1, §3 |
| 2.12.9 | **Switched off, the glass.** It stays the same: the state is passed on, but the regular and clear recipes do not read it. No alpha for the whole button was found | settled; the alpha: none found in UIKit, SwiftUI not read (G50) | GB §4; TN 6 |
| 2.12.9a | **Vibrant words and icon.** Asked for only while the button is enabled and not selected, in a bar and outside one. So switching off takes the vibrant treatment away, and the words are drawn plainly | settled for UIKit; SwiftUI open (G50) | TN 6, 7; CONFLICTS.md, item 61 |
| 2.12.10 | **Switched off, the tint.** UIKit and bars: the gray with the tint's own white level, its alpha · 0.45 in light and · 0.35 in dark. The white level is that of a conversion to gray in linear light, W = Y^(1/2.2) with Y the linear luminance, not the luma of the encoded channels. SwiftUI: the secondary system fill at opacity 0.75. The gray goes through 2.5.7a like any tint, by its case (2) | settled; the weights of Y open, at most .011 in W (G45); in force the first (G72) | GB §4; TN 5; CONFLICTS.md, item 60 |
| 2.12.11 | **Switched off, the finger.** In UIKit nothing: a disabled button takes no touch, so it neither grows nor lights up | settled; SwiftUI open (G50) | GB §4 |

| Kind | Glass (all flexible) | Tint | Words and icon |
| --- | --- | --- | --- |
| Glass | Regular, variant 0 | None | Label colour, vibrant treatment asked for (2.12.9a, G43) |
| Prominent | Regular, variant 0 | The button's background colour, else the app tint | Black or white, from the tint |
| Clear | Clear, variant 1 | None | Label colour, vibrant treatment asked for (2.12.9a, G43) |
| Prominent clear | Clear, variant 1 | The background the plain gray button would have for the given colour | Label colour, not black or white |

(settled; GB §1. Mixing regular and clear, and when clear is allowed: 1.1.6, 1.4.6)

| Size | Inset left and right | Inset top and bottom | Words | Subtitle | Height, one line |
| --- | --- | --- | --- | --- | --- |
| Mini, small | 10 | 5 | Short Subheadline | Short Caption 1 | 28 |
| Medium | 12 | 7 | Short Body | Short Footnote | 34 |
| Large; extra large (SwiftUI only) | 20 | 15 | Short Body | Short Footnote | 50 |

(settled; the heights: settled law, input open, because this reading did not read the line heights; those of 14-text give the same numbers. GB §2; TY §4)

At the accessibility text sizes AX1 to AX5 the insets left and right grow by 2, 4, 6, 8, 10. (settled, GB §2)

| Words and icon | Light | Dark |
| --- | --- | --- |
| Glass and clear | Label | Label |
| The same, pressed | Alpha · 0.75 | White mixed in at 0.1 |
| The same, with a pointer over it | Alpha · 0.5 | White mixed in at 0.2 |
| Prominent, UIKit | Black if the tint's luminance is above 195/255, with Increase Contrast above 120/255; else white | The same rule |
| Prominent, SwiftUI | White | White |
| Prominent, pressed | No change | No change |
| Switched off, every kind | Tertiary label, not vibrant (G70) | The same |

(settled; how the luminance is weighed open, G45; the switched-off words with Increase Contrast open, G70; GB §3. The label colours are 2.14.8.) "Pressed" is for words on glass; a button without glass has other values (2.20.1, 2.19.11). No glass kind has a colour for a destructive action; the role decides only the weight. (settled for UIKit, SwiftUI open: G50; GB §3)

### A tinted or switched-off glass button

| Part | Tinted (prominent), on | The same, switched off | Plain glass, switched off |
| --- | --- | --- | --- |
| Glass, edge light, shadow | Regular | The same | The same (2.12.9) |
| Tint, over the finished glass and under the edge light | The button's colour (2.12.3) | A see-through gray (2.12.10) | None |
| Words and icon | Black or white, by the table above | Tertiary label, plain | Tertiary label, plain |

The fill in numbers, encoded sRGB, in the middle of the button, over a black / mid gray / white page:

| Tint | | Glass below the tint | On | Switched off, UIKit: a gray |
| --- | --- | --- | --- | --- |
| 208, 188, 255 | Light | 173 / 212 / 252 | 157, 112, 255 / 182, 148, 255 / 206, 185, 255 | 184 / 207 / 230 |
| | Dark | 30 / 59 / 89 | 206, 185, 255 / 212, 194, 255 / 218, 203, 255 | 85 / 105 / 125 |
| Blue 0, 136, 255 | Light | 173 / 212 / 252 | 0, 116, 222 / 0, 126, 238 / 0, 135, 254 | 159 / 182 / 205 |
| Blue 0, 145, 255 | Dark | 30 / 59 / 89 | 0, 144, 255 / 4, 146, 254 / 10, 148, 253 | 67 / 87 / 107 |

(computed from 2.5.7a, 2.5.7b, 2.12.10 and 2.1.13a, for a small button without headroom and without adaptation; the colour space of the matrix is an assumption, G8. 1.2 S of 2.5.7a is not limited to 1 here; with a limit the pale tint in light over black would be 161, 121, 255. TN, Computed fills)

- **On, in the dark, the fill is nearly flat**: from a black to a white page the pale tint moves by 18 levels at most and the blue by 10. What still looks like glass there is the edge light above the tint. In light they move by 73 and 32, so the page shows through.
- **Switched off** the page shows through in both: 40 levels in the dark, 46 in light.
- **With adaptation** (2.1.17, 2.1.18; factor 1, the scheme kept) the pale tint in the dark goes from 204, 182, 255 to 224, 210, 255, and switched off it is 78 / 127 / 143. Whether a live button outside a bar adapts is open (G3).

## Bars and their groups

In a bar a button has no glass of its own. The bar lays one piece under a whole section, and each button in it is a box with words or an icon. Where the title of a navigation bar stands between them, and who gives way: 2.14.9a to 2.14.9i.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.13.1 | **Glass of a bar button.** Regular variant 0, flexible, no size set by the button. A tint only for a section of one button, and only if that button is prominent; a shared glass is never tinted | settled; subvariant and live size open (G16) | GB §5, §7 |
| 2.13.2 | **The bottom toolbar of a phone has a pill of its own**, 48 high where the navigation bar has 44. It is 44, with the numbers of the navigation bar, when it stands alone as a plain toolbar, and on a tablet | settled; a test of the scene that can give 44 on a phone too: settled law, input open (G51) | GB §2 |
| 2.13.3 | **Width of a glass over n boxes.** Navigation bar: sum of the boxes + 8 + 16 (n − 1). Toolbar: sum + 10 + 14 (n − 1). Two least boxes: 96 and 100. The ends of a group in the navigation bar are half circles: 2.21.10 | settled; the half circles: settled law, input open (G105) | GB §2; SH §2 |
| 2.13.4 | **Words and icon.** Body, medium; "done" and prominent semibold. Icon Body, medium, scale large | settled; in the toolbar: settled law, input open (G51) | GB §2; TY §4 |
| 2.13.5 | **Colour.** As in the table "Words and icon" above. The vibrant treatment is asked for by 2.12.9a, and here only on a button that is not prominent and has no tint of its own; one with a tint shows it plainly | settled; a preference can extend it to tinted ones, its default read as off | GB §3 |
| 2.13.6 | **Sections.** One glass covers a whole section at full height, with no separators. Icon buttons next to each other form one section; a group the app defines with several buttons is one of its own. A fixed space of width 0 ends a section, and so does any space without a shared background; a fixed space with a width does not | settled | GB §5, §8 |
| 2.13.7 | **A button has a glass of its own** if it is "done" or prominent, if it is the system's close button, if it has words and no icon, or if it says it does not share. One that hides the shared background has no glass and 4 more padding | settled | GB §5, §8 |
| 2.13.8 | **Back button.** A place of its own in the layout, apart from the leading buttons | settled; its glass open (G47) | GB §5 |
| 2.13.9 | **Spare width** goes in equal parts to the flexible items | settled | GB §5 |
| 2.13.10 | **Touch areas** in the toolbar reach to the edge of the glass and to the middle of the gap between neighbours | settled | GB §2 |
| 2.13.11 | **Margins of the toolbar**, phone: 28 at the sides and the bottom, 10 at the top, 12 above the keyboard; in compact height 38 at the sides and 24 at the bottom | settled; how they combine with the safe area: settled law, input open (G51) | GB §2, addresses |
| 2.13.12 | **Merging.** Each piece in the toolbar is an ordinary glass effect with an identity and a group. The buttons set no merging distance, so that of the container holds (2.6.11) | settled; the merging itself open (G48) | GB §5 |

| Measure | Navigation bar | Bottom toolbar, phone |
| --- | --- | --- |
| Height of the glass; round icon button | 44 | 48 |
| Edge of the glass to the box | 4 | 5 |
| Box, least size | 36 | 38 |
| Padding in the box: an icon alone in its glass | 2 | 1 |
| Words alone in their glass | 12 | 11 |
| An icon and words, alone in their glass | open (G73) | open (G73) |
| A view of the app alone in its glass | 6 | 5 |
| Each button in a group | 7 | 8 |
| Between two boxes in one glass | 16 (4 + 8 + 4) | 14 (5 + 4 + 5) |
| Between two pieces of glass | 12 | 12 |

(settled; GB §2) Words alone are so 16 from the edge of the glass in both bars.

### Sign, word and side

What a button in a navigation bar shows, by its role; the bar of a sheet is such a bar (2.17.43 in [15-sheets-and-alerts.md](15-sheets-and-alerts.md)). Sizes are those of the table above, weights those of 2.13.4.

| Role | Shows | Tint | Glass |
| --- | --- | --- | --- |
| cancel | X, `xmark` | none | shared with icon buttons beside it |
| close | X, `xmark` | none | its own |
| done | check mark, `checkmark` | the glass is tinted; the sign black or white, from the tint | its own |
| add | `plus` | none | shared |
| save, edit | the word | none | its own |
| the app's own title, also "Cancel", "Done" or "Save" | the word | as the app sets the style | its own |

(settled; run outside a device; BS 1)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.13.16 | **Sign or word, UIKit.** By the table. The signs come with the glass look: with the glass switch of the system off (2.7.2) cancel and done are words. A button with an image shows the image, one without its title. No title of the app is turned into a sign. Switched off, sign and word are in the tertiary label colour | settled | BS 1 |
| 2.13.17 | **Sign or word, SwiftUI.** A button with only a role brings its own label: cancel and close `xmark`, confirm `checkmark`, delete `trash`; outside bars that label shows its word. A button with a text of its own keeps the text, whatever its role or place | settled; read, not run (G113) | BS 1 |
| 2.13.18 | **Tint, SwiftUI.** The role confirm or the place `confirmationAction` makes a button prominent, whatever its label. `cancellationAction` changes only the side | settled; read, not run (G113) | BS 1 |
| 2.13.19 | **Side.** UIKit: the app says it; no role has a side of its own, the X neither. SwiftUI: `cancellationAction` at the start; `confirmationAction`, `primaryAction` and no place given at the end, so also a close button without a place. From right to left the bar is mirrored, but not X, check mark and plus | settled; SwiftUI read, not run (G113) | BS 2 |
| 2.13.20 | **In 24B156** save is prominent, still as a word, and the role stop shows `stop.fill` in place of an X | settled; SwiftUI's sides not compared (G113) | BS 7 |

### Coming, going and changing

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.13.13 | **In the toolbar** a button that comes, goes or moves takes its glass along by matched geometry (frame, centre): it changes shape from one place to the other. The words have a transition only if the button carries a name for one. Without a partner to come from or go to it materializes (2.6.2). Its clock, and what it does as pages change: 2.13.14e, 2.13.14f | settled; without a partner: settled law, input open; the look of the named one open (G49) | GB §6; GA §4 |
| 2.13.14 | **In the navigation bar** a piece has three phases. Identity: content sharp and opaque, with glass. Morphed: content at blur 10 and opacity 0, **with** glass. Dematerialized: the same content **without** glass, which mixes away by 2.6.12. Between them a spring of .416 s, bounce 0. With Reduce Motion no blur, and .2 s in place of .416 | settled; the .2 read, not run | GB §6; GA §4; GS 6 |
| 2.13.14a | **Which phase, and when.** Seconds from the start of the slide (2.22.1 in [17-pages.md](17-pages.md)), for a push and for Back, by a tap; after a swipe back from the lift (2.13.14d). Without a page change: from the change itself. d is the way to the partner, w the piece's own width. A new piece without a partner starts dematerialized and goes to identity after .04. One with a partner starts morphed, at the partner's place; its look goes to identity after .04 + .4 d/w, its place after .08 + .4 d/w. A piece that leaves goes to morphed if it has a partner, its look at once, its place after .1 + .1 d/w; to dematerialized, at once, if it has none or cross-fade is preferred | settled; look and place apart read, not run | GA §4; GS table, 1; CONFLICTS.md, item 90 |
| 2.13.14b | **A piece that stays and whose frame changes**, with Prefer Cross-Fade: it goes out after .01 and comes back after .14, counted as in 2.13.14a. Without that preference: G49 | settled; read, not run | GA §4; GS, addresses |
| 2.13.14c | **The bar's own numbers** for a matched change, duration / bounce, the times from the start of that change. For 2.6.7: up .292/.5; height back .416/.416 after .113 s; width back .416/.5 after .142 s; blur .416/.25. For 2.6.8: out .25/0 after .05 s; back .5/.166 after .15 s. It also sets those of 2.13.14f for 2.6.5 and 2.6.9, but moves by 2.13.14 and 2.13.14a | settled as set | GA §4; GS; CONFLICTS.md, item 88 |
| 2.13.14d | **Under a finger that swipes back** (2.22.11 to 2.22.17) the bar keeps the pieces of the old page at every place, and they only lean, by half of p: a piece with a partner, or one that both pages have, towards its new frame; one without a partner shrinks about its middle to 1 − .15 p. At the lift the bar changes as by a tap, to the pieces of the page that wins. If the page stays, the old pieces go back and nothing forms | settled | GS 2, runs |
| 2.13.14e | **The toolbar as pages change.** One bar for all pages of a navigation controller, last in its view and so over the pages. It takes the new page's buttons at the start of the slide; under a finger it keeps the old page's, without a lean, until the lift. If only one page has buttons there, they form or dissolve in place. The bottom bar of SwiftUI becomes the toolbar items of its page and does the same. An app that hides the toolbar itself as the page comes changes it at that moment, on a swipe already at its start | settled; the place of the bar and SwiftUI read, not run; the last sentence: settled law, input open | GS 3 |
| 2.13.14f | **The toolbar's own clock**, from the same moments. Spring .416/.25 (duration / bounce), also for a piece that materializes; 2.8 % beyond the end at .31 s. No wait; with a partner a wait of .083 + min(.33 · way/diagonal, .166), so .083 to .249. Scale from 1.2 as in 2.6.4. With Reduce Motion the same length, without bounce, scale or wait | settled; read, not run | GS 3, 6; CONFLICTS.md, items 88 and 89 |
| 2.13.14g | **In 24B156** the moments and 2.13.14d are the same. The navigation bar moves on the spring of 2.13.14f, with waits of .083 to .166, factor .33, and .2/0 for a fade; with Reduce Motion without bounce | settled; read, not run; which piece waits how long, and its own motion: open (G117) | GS 6; PN 9 |
| 2.13.15 | **New words or a new icon** in a UIKit button: a cross-dissolve of 0.25 s, only if the button is marked to animate its content and animations are on. Icon to icon: the app's own symbol transition, else none | settled; who sets the mark open (G49) | GB §6 |

## Buttons without glass

What an app shows on a plain page. No glass and no material. What a press makes of them: 2.19.1 to 2.19.11 in [08-press.md](08-press.md). "a / b" is light / dark. "Gray" is the secondary system fill, 120, 120, 128 at .16 / .32; "faint" is the tertiary label (2.14.8); "x .75" is alpha times .75.

**2.20.1 At rest, switched off and deleting.**

| Kind | Fill | Words and icon | Fill, off | Words, off | Deletes |
| --- | --- | --- | --- | --- | --- |
| UIKit gray | Gray | Label | Gray x .75: .12 / .24 | Faint | No change |
| UIKit tinted | The tint at .18 / .25; yellow in light .20, red and pink in dark .20 | The tint | Gray x .75 | Faint | No change |
| UIKit filled | The tint, opaque | White in both; black only on a pure white tint | Gray x .75 | Faint | No change |
| UIKit plain | None; with Button Shapes the tertiary fill | The tint | None | Faint | No change |
| SwiftUI bordered | Gray | The accent colour | Gray | Faint x .75 | Red words on gray |
| SwiftUI bordered, with a tint | As UIKit tinted | The tint | Gray | Faint x .75 | The tint stays |
| SwiftUI prominent | The tint, else the accent colour, opaque | White | Gray | Faint x .75 | Red fill, white words; a tint of the app stays |
| SwiftUI borderless | None | The tint | None | Faint | Red words |
| SwiftUI plain | None | Its own colour | None | The whole label at .5 | Not read |

(settled; that SwiftUI's third level is exactly the tertiary label: settled law, input open, G71; NB, At rest and switched off, A button that deletes)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.20.2 | **Whose colour.** In UIKit a colour that the app sets wins; no kind turns red by itself, so for a button that deletes the app sets red. A filled button asks for no luminance: its words stay white on a pale tint too, unlike those of prominent glass | settled; no red: for the colour rules read | NB |
| 2.20.3 | **Size.** Insets, words and heights are those of the size table above, in UIKit and SwiftUI; without a size named it is medium. Weight and icon: 2.12.5, 2.12.6 | settled; the heights: settled law, input open | NB, Size and shape |
| 2.20.4 | **Corner**, its curve: 2.21.10. UIKit: the fixed radii that 2.12.7 has for a rounded rectangle; they grow with the text size. So one line gives a capsule and two lines a rounded rectangle. SwiftUI: a capsule at every size | settled | NB, Size and shape; SH §2 |
| 2.20.5 | **What an app gets without naming a kind.** SwiftUI on a plain page: borderless. SwiftUI in a row of a list: no shape; words in the label colour in a plain or inset list, in the tint in the others, red if it deletes; off faint, and the whole label at .5 if the surroundings set a certain style for words. UIKit's system button: words in the tint, system font 15, no shape; off the gray of 2.12.10 | settled; which list a phone takes by itself and what sets that style open (G71) | NB, What an app gets by itself |
| 2.20.6 | **Flat.** Every colour here lies flat on a page: UIKit's gray kind asks for no visual effect, and SwiftUI takes the plain colour unless a material lies behind the button. On glass: 2.9.1, 2.19.14 | settled | NB, Flat or vibrant |
| 2.20.7 | **In place of glass**, when the glass switch of the system is off (2.7.2). As above, but the words of UIKit's gray button are the tint, and the UIKit corners are the older ones: 14 for mini and small, 5.95 for medium, 8.75 for large | settled | NB; CONFLICTS.md, item 63 |

## Open here

G43 to G51, G70, G71 and G73 in [12-open.md](12-open.md), each with what is built until then; which row holds where UIKit and SwiftUI differ (G72); whether the toolbar's group answers a finger (G36); SwiftUI's buttons in a bar (G113), also as pages change (G116); the navigation bar of 24B156 (G117).
