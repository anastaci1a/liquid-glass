# The page under a bar (scroll edge effect)

Under a bar the page fades out into its own background colour, so that the title and the glass above it stay readable. A page of its own, because no other fits: the effect is neither glass nor a button. It belongs to the page that scrolls and is made by its bars: above all the tab bar ([11-families.md](11-families.md)), the navigation bar and the bottom toolbar ([13-buttons.md](13-buttons.md)). Glass that only floats over a page has none (2.18.10a).

The app was not compared with this page yet, so there is no "On main" table. All sizes are points, springs are duration / bounce as in 2.6.5, speeds are points per millisecond. Read for a phone. A **floating element** is a label or a picture that lies in the bar, such as the title. l is the brightness under the bar, L that of the page colour (2.18.3), both 0 to 1.

What a builder needs at least, in this order:

| Step | What | Rows |
| --- | --- | --- |
| 1 | One band for each bar, and for no other glass, over the page and below the title and the glass. The glass samples page and band together | 2.18.1, 2.18.10a to 2.18.11, 2.18.21 |
| 2 | A soft mask on the bar's line, filled with the page colour at .85. On ordinary pages this alone is the look | 2.18.2, 2.18.3, 2.18.12 |
| 3 | The brightness under the bar: it decides between veil and shade, turns the words white and goes to the glass | 2.18.4 to 2.18.8, 2.18.22 to 2.18.25 |
| 4 | The switch, with its spring | 2.18.17, 2.18.18 |
| 5 | The blur, off in fast scrolling | 2.18.9, 2.18.19 |
| 6 | The words of the status bar: with the bar's title, or measured by themselves if the page has no bar | 2.18.27 to 2.18.35 |

## What is drawn

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.18.1 | **Order**, from the bottom: the page; the blur; the veil or the shade, cut by the mask; a dimming picture at alpha .01 | settled; the picture open (G85) | SE §1.2 |
| 2.18.2 | **Mask m.** The band of 2.18.11 under one Gaussian: σ 18 with a floating element in the bar, else 24. At the distance d outside the line of 2.18.12, negative inside the bar: m = ½ erfc(d/(σ√2)) | settled | SE §1.1 |
| 2.18.3 | **Veil.** The page colour at alpha .85 m. The page colour is the effect's own; else the scroll view's background, if that is opaque; else a copy of what lies behind the content | settled | SE §1.4, §1.6, §1.7 |
| 2.18.4 | **Shade.** Black at alpha k m. It stands in place of the veil, never together with it | settled | SE §1.5 |
| 2.18.5 | **Which of the two, light app.** The veil comes on above l = .9 L and goes off below .7 L; in between it stays as it is. Without it the shade, k = .25; k = .6 if the style that the effect prefers and the measured one are both dark | settled | SE §1.6, addresses |
| 2.18.6 | **Which of the two, dark app.** The veil comes on below l = L + .1 (1 − L) and goes off above L + .3 (1 − L). Without it the shade: k = .3 if the glass has the light style (2.18.23), .1 if there is also no floating element; else k = .6 | settled | SE §1.7 |
| 2.18.7 | **Limits.** The veil comes on only below a scroll speed of .15. With no element registered in the bar it is always the veil | settled | SE §1.8 |
| 2.18.8 | **How l moves.** Each new value counts .7, the old one .3; it settles after .35 s. Changes between veil and shade run on .6 s / 0 | settled | SE §1.9 |
| 2.18.9 | **Blur.** The page behind it at half resolution, radius clamp(1.25 m − .25, 0, 1), so at most 1 | settled | SE §1.3 |
| 2.18.10 | **The hard kind.** A straight edge without a mask: the page colour at .9 over an even blur of radius 4.45. No shade, no measuring, and it stays on at the ends of the content. "Solid", and Reduce Transparency: the page colour at 1, no blur | settled | SE §1.10, §3.5 |

The mask for σ 18 (settled; SE §1.1):

| d | −36 | −18 | 0 | 10 | 18 | 36 |
| --- | --- | --- | --- | --- | --- | --- |
| m | .98 | .84 | .50 | .29 | .16 | .02 |

## Who has it and where it lies

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.18.10a | **Who has it.** Bars: navigation bar, tab bar with its accessory, bottom toolbar, pinned headers of lists and tables, the strip of the status bar, and a group that an app registers with a scroll view's edge (UIKit: UIScrollEdgeElementContainerInteraction; SwiftUI: safeAreaBar). Glass that only floats over a page has none, however large, and leaves the page as it is: a glass button or card, glassEffect, safeAreaInset. The strip of the status bar gives no colour to the words of the status bar (2.18.27) | settled; the last two of the glass that floats: because they are not among the users of the registration | EO §1, §2; SB A2 |
| 2.18.10b | **What stands for the bar.** With a bar element, the union of the bar elements alone; else the union of all glass, words and pictures of the group. Palettes are added in both cases. No greatest height. Bar elements: navigation bar, tab bar, its accessory, search bar, safeAreaBar. Glass: glass backgrounds and the search text field | settled | EO §1, §3 |
| 2.18.11 | **Band.** One across the window, 65 past its sides and its end, united with the rectangles of the floating elements. Glass elements add no rectangle of their own | settled | SE §2.1, EO §3 |
| 2.18.12 | **Line**, where m is .5. Bar at the top: max(its lower edge − i, its upper edge + 20). Bar at the bottom: min(its upper edge + i, its lower edge − 20). i = 0 with a floating element, else 10, at most half the bar. The bar's height has no limit | settled | SE §2.2, EO §3 |
| 2.18.13 | **Navigation bar.** What counts as the bar is its rectangle without the safe area and without its lowest 10. So with a title the line lies 10 above the bar's lower edge, and the fade ends about 40 below that edge. The same with a large title | settled; the live heights: settled law, input open (G82) | SE §2.3 |
| 2.18.14 | **Large title.** The scroll view can take it in as content; it then fades like a row | settled law, input open (G84) | SE §2.4 |
| 2.18.15 | **Tab bar.** Full width, the height of the platter (2.8.2). With a floating element the line is the platter's upper edge. An accessory above the tab bar counts as bar: the rectangle is the union of both, and the line lies at the accessory's upper edge if a word or picture is in either, else 10 below it (2.18.12). Other glass above the tab bar does not count | settled; the live heights with an accessory: settled law, input open (G82); that the words of a tab count as floating: settled law, input open (G83) | SE §2.5, EO §3 |
| 2.18.16 | **Bottom toolbar.** No element of it is a bar, so the union of its own glass, words and pictures stands for it, over all rows. Glass outside the toolbar does not count | settled; the live heights: settled law, input open (G82) | SE §2.6, EO §3 |

## When it is there

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.18.17 | **A switch**, not a value that follows the scrolling. On while the extent of the content overlaps the bar's rectangle along the scroll axis. So there is none at the very top or the very end, where the content stops at the bar | settled | SE §3.1 |
| 2.18.18 | **Spring** of its alpha: .35 s / 0, with the finger down .2 s / 0. Only while the page scrolls, else at once | settled | SE §3.2 |
| 2.18.19 | **Fast scrolling** takes away the blur alone: full up to a speed of .3, none from .6, linear between, in 16 steps | settled; the factor on the finger's speed: settled law, input open (G85) | SE §3.3 |
| 2.18.20 | **Which kind.** On a phone all three bars have the soft one: "automatic" is the default and is drawn as soft, and no bar asks for the hard one | settled | SE §3.4 |

## Glass and words above it

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.18.21 | **What the glass samples.** The page after the effect: the effect lies inside the scroll view, the bar above it, and its glass has a backdrop group of its own | settled, from the order of the layers; not seen running | SE §4.1 |
| 2.18.22 | **Brightness.** Glass in a bar does not measure; the effect gives it the value. Light style: max(.75, l + k (1 − l)); dark style: min(.4, l). k is the alpha of the shade, so 0 with the veil. The value exists only where this effect does; it also sets the level of the light under a finger (2.11.11) | settled | SE §4.2, FL §1 |
| 2.18.23 | **Light or dark style** of the glass follows l with the thresholds of the glass (2.1.23), on .6 s / 0 | settled | SE §4.3 |
| 2.18.24 | **Words and pictures outside the glass**, on the same spring. Light app: dark with the veil, white with the shade. Dark app: by the page colour, so normally white. The white of a title is 255 at alpha 1, the label colour of the dark style (2.14.8), without vibrancy; an app can set another colour. The bar turns the words of the status bar with its title (2.18.28) | settled | SE §4.4; SB A1, A2, A5 |
| 2.18.25 | **Darkening of the glass.** Of the effect's own values the glass keeps only the alpha of the shade, as the darkening alpha of 2.1.18. Light app: the k of 2.18.5 with the shade, 0 with the veil | settled | SE §4.5 |
| 2.18.26 | **Title.** An ordinary label (2.14.9a to 2.14.12). As a floating element it sets σ and i and adds its rectangle to the band; its colour is 2.18.24. It has no shadow or plate of its own, and no filter except the blur of 2.14.11 while it changes | settled; the last sentence: settled law, input open (G84) | SE §5.1, §5.2 |

## The words of the status bar

The time, the battery and the icons beside it. **One question decides: does the page have a visible navigation bar?** Each of the two ways has its own limits and its own time; never take one from the other.

| # | What | With a navigation bar | Without one | Tag | Source |
| --- | --- | --- | --- | --- | --- |
| 2.18.27 | **Who decides** | The bar. The style that the page asks for is ignored; only a subclass of the navigation controller can override the bar | The system, which measures by itself. If the app sets a fixed style, light or dark content, that one holds and nothing is measured | settled | SB A1, A4 |
| 2.18.28 | **White or black** | White if the style of the bar is dark, else black. It is the style that the effect writes for the title (2.18.24), so limits, lag and moment are those of 2.18.5 to 2.18.8. Without the effect, as at the top of the page (2.18.17), the app's own style | White from b = .4 down, black from b = .7 up, between them as it was. At the start black in a light app, white in a dark one | settled | SB A1, A2, A4 |
| 2.18.29 | **What is measured** | l, the brightness under the bar | b, the mean of two small squares behind the status bar, one at the time, one at the battery. The effect of the strip (2.18.10a) does not decide, but it is part of the picture that is measured | settled; that the picture includes the effect: from the order of the layers, not seen running; how often b arrives: open (G96) | SB A2, A4 |
| 2.18.30 | **Left and right** | Always together | Apart only if one side has crossed its own limit to the other colour **and** differs from the other side by more than .5 | settled | SB A1, A4 |
| 2.18.31 | **Time of the change** | .6 s on the standard ease curve (.25, .1, .25, 1). The title takes .6 s too, but on a spring (2.18.8) | .35 · .6 = .21 s, ease in and out. No smoothing of b was found | settled; the four numbers are general knowledge, only the name of the curve was read; whether title and status bar turn visibly in step: open (G96) | SB A3, A4 |

For both ways:

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.18.32 | **Colour.** Pure white or pure black, no vibrancy. Dimmed parts of icons: the same colour at alpha .2 | settled | SB A5 |
| 2.18.33 | **Containers.** One with a single child and no style of its own passes the question on to the child, so a tab bar or a simple wrapper changes nothing | settled | SB A1 |
| 2.18.34 | **Sheet.** The page below keeps the status bar until the top edge of the sheet is at most half a status bar height from the top of the screen. Then the content of the sheet decides, by the same rules | settled | SB A6 |
| 2.18.35 | **Alert, action sheet, popover.** The page keeps the status bar. With a navigation bar the colour stays that of the bar. Without one the picture is measured with the dimming in it, where there is one (2.17.6, 2.17.22), so the words can turn white. A menu: open (G96) | settled; that they can turn white: settled law, input open (G96) | SB A6 |

**On Android.** Our own choice and no law of iOS. Android has one switch for the whole status bar, so on a page without a bar left and right turn together, by b, the mean of both; 2.18.30 falls away. (approximation, a choice)

## Open here

G82 to G85 and G96 in [12-open.md](12-open.md), each with what is built until then. The numbers are defaults of preferences, taken as not set (BR122 and BR126 in [00-shared.md](00-shared.md)).
