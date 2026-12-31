# Alerts, sheets, action sheets and popovers

How each of the four is built from bottom to top, how it comes and goes, what follows a finger, and what happens below it. A page of its own, because no other has a whole thing that opens as its subject: 09 is glass that appears by itself, 10 is the menu alone, 11 is recipes and fills. The menu of Control Center, which only the system has, stands at the end (2.17.47 to 2.17.53).

The app was not compared with this page yet, so there is no "On main" table. All sizes are points, springs are ζ/r in seconds. W is the screen's width, H the height of the thing, C that of its container, t and b the container's safe areas above and below. Read for a phone in portrait; landscape, tablets and the accessibility settings only where a row names them (G69).

| Thing | Its glass | Comes | Goes | From |
| --- | --- | --- | --- | --- |
| Alert | Regular | The whole alert from scale 1.2 and opacity 0 | Opacity only | Middle of the screen |
| Sheet | Regular while partly raised, solid near full height | Slides up | Slides down | Lower edge |
| Action sheet with a source, and a popover that stays one, from a button in a bar | Regular | Its button turns into it | It turns back | On its button |
| The same from any other view | Regular | An older animation, out of its arrow (2.17.29) | The older animation | Beside the view, with an arrow |
| Action sheet without a source | As the alert | As the alert | As the alert | Middle of the screen |
| Popover on a phone, unless the app says otherwise | As the sheet | As the sheet | As the sheet | Lower edge |

(settled; OP, In short; AW, The laws) An alert and a sheet do not materialize (2.6.1): their glass is finished from the first frame. All of them, while they are glass, answer a finger as one piece: "Which surfaces answer a finger" and "Glass that holds rows and buttons" in [08-press.md](08-press.md). Who has the status bar meanwhile: 2.18.34, 2.18.35 in [16-scroll-edge.md](16-scroll-edge.md).

## Alert

**One alert, whole.** Text size Large, width 320, a title and a message of one line each, two buttons side by side. Every distance to words goes to a **baseline**, not to a line box.

| From the top down | Distance | Then at |
| --- | --- | --- |
| Top edge of the glass to the baseline of the title, Headline 17 | 38.3 | 38.3 |
| To the baseline of the message, Subheadline 15 | 25.9 | 64.2 |
| To the top edge of the buttons | 24 | 88.2 |
| The buttons | 48 | 136.2 |
| To the lower edge of the glass | 16 | 152.2 |

| Across | |
| --- | --- |
| Words | 30 from the left and right edge, so 260 wide; both at the start (2.14.6a) |
| Buttons | 16 from the edges, 8 between, so 140 each. Side by side if the words of the wider one are at most 116 wide; else one above the other, 288 wide, and the glass is 56 higher |

(settled, computed from 2.17.1a to 2.17.1d, 2.17.6a and 2.9.7)

In the rows below **s** is the line height of the text's style now, divided by that at Large; never below 1 (2.14.6). **T** is the font's own height, ascent plus descent: 1.19336 · size, so 20.29 at 17 and 17.90 at 15. It is not the line height of [14-text.md](14-text.md), 22 and 20. With another font keep this number, so that the distances stay those of iOS (a choice, as in 14-text). T grows with the text as well, so the text size counts twice. (settled; AW, What an alert looks like; scripts with tall marks get more: G68)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.1 | **Layers**, from the bottom: a dimming layer over everything; the glass (2.9.9); the words ([14-text.md](14-text.md)); the buttons, which are fills (2.9.1 to 2.9.8) | settled | OP §1 |
| 2.17.1a | **Top edge to the first baseline:** s · (18 + T) of the first text. 38.29 at Large, for a title and for a message alone | settled | AW, The laws |
| 2.17.1b | **Title to message**, last baseline to first baseline: s · (8 + T of the message). 25.90 at Large | settled | AW, The laws |
| 2.17.1c | **Last baseline to the buttons:** s · 8 + 16, so 24 at Large; the same with a title or a message alone | settled | AW, The laws |
| 2.17.1d | **Left and right of the words:** 30 from the edge of the glass, not scaled | settled | AW, The laws |
| 2.17.1e | **Without words** only the 16 round the buttons. **Without buttons:** top 30 + T, 18 + T with both title and message; below the last baseline the top distance less the height of a capital, rounded | settled | AW, The laws |
| 2.17.1f | **Text field**, between words and buttons: s · 20 below the last baseline, 260 wide, 48 high, corner 24, its text Body and 15 in, tertiary system fill. Several join without a gap and keep only the outer corners (2.21.10), a 1-point line 15 in between them. 20 from the last field to the buttons. Without words the field adds no distance above itself | settled | AW, The laws; SH §2 |
| 2.17.2 | **Coming.** Glass, edge, words and buttons move as one picture: scale 1.2 → 1, opacity 0 → 1. This scale has no cap in points, unlike 2.6.4 | settled | OP §1 |
| 2.17.3 | **Going.** Opacity 1 → 0; the scale stays 1 | settled | OP §1 |
| 2.17.4 | **Spring**, both ways: 1/.275, which the system makes from a duration of .404 s (22.86 rad/s, stiffness 522, damping 45.7). It can be interrupted and goes on from where it is; touches are taken meanwhile | settled | OP §1 |
| 2.17.5 | **The glass itself** has no animation of blur, bending or size. Group opacity is off while the alert moves and on again at rest | settled | OP §1 |
| 2.17.6 | **Dimming.** Black, .2 in light and .48 in dark, on the same spring | settled | OP §1 |
| 2.17.6a | **Its buttons** stand side by side if there are at most two and the smallest width of each fits its share, (width − 2 · 16 − 8)/2, which is 140 at a width of 320. Otherwise one above the other. **Smallest width of a button:** its title on one line + 2 · 12, at accessibility text sizes 2 · 16; an image or a check adds its own width. In a stack the title may shrink to .58. Heights and distances: 2.9.7; the width of the alert: 2.9.9 | settled | GP §4; AW, The laws |
| 2.17.6b | **Greatest height.** The window's height, less the status bar if it shows, less max(8, t), less max(24, b) | settled; whether t is that of the full screen: settled law, input open (G75) | GP §4 |
| 2.17.6c | **Too long for that.** First the distances between baselines shrink, down to the ascent rounded up, plus 2. Title and message scroll together in one area above the buttons. A stack of two or more buttons scrolls by itself, a row does not. Both parts give way equally; a weaker rule wants the text at least 1.5 times as high as the buttons, at accessibility text sizes the buttons half of all. The stack keeps at least 1.5 rows, 72 | settled; how much each distance gives way, and how what these rules leave free is split: settled law, input open (G75) | GP §4; AW, The laws |

## Sheet

L says how far the sheet is between its second-highest stop and full height.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.7 | **Layers**, from the bottom: a dimming layer over the page; the background, glass or solid, and during the exchange the solid colour with the glass on it (2.17.11); the content; the grabber | settled; a shadow of the sheet's own open (G62) | OP §2 |
| 2.17.8 | **L** = 0 if no stop is full height, 1 if full height is the only stop, else linear in the sheet's position, clamped to 0 … 1 | settled | OP §2 |
| 2.17.9 | **Background.** A stop's own if it has one. Else solid, the system background colour, if L > .5 and the sheet dims the page and stands on the lower edge. Else glass. So a sheet that does not dim is glass at every height, and one that dims and has full height as its only stop never is, also not while it comes | settled | OP §2 |
| 2.17.10 | **Glass.** Regular variant 0, flexible, no subvariant. Devices other than a phone add the subvariant "sheet" | settled; the size open (G16) | OP §2 |
| 2.17.11 | **Exchange** of glass and solid at L = .5: a switch, not a value that slides with L. It runs inside the animation under way; while a finger drags, on its own on 1/.344. The solid colour is the background of the sheet's own view, so it lies below the glass. To solid: the colour goes from alpha 0 to 1; the glass stays unchanged and is taken away when the spring ends. To glass: the glass is there at once at full strength, and the colour fades out on the same spring | settled; whether the glass samples the colour: settled law, input open (G60) | OP §2; GP §1 |
| 2.17.12 | **Gap to the screen.** The whole sheet, content too, is scaled by 1 − (1 − L) · 16/W and placed so that the left, right and lower gaps are equal: 8 at L = 0, 0 at L = 1 | settled | OP §2 |
| 2.17.13 | **Low sheet.** p = clamp((100 − H)/24, 0, 1). If p > 0 the scale is 1 − lerp(p; 16, 56)/W instead, so the gap grows to 28 | settled | OP §2 |
| 2.17.14 | **Corners**, before that scale: lerp(p; 38, max(X − 14 u, 20)), X the screen's corner, u the share of the way down, 0 to 1; never more than half the height, so a very low sheet is a capsule. At full height the lower corners are the screen's. A value of the app wins. The curve: 2.21.10 in [02-refraction.md](02-refraction.md) | settled; the lower corners on the way there open (G61) | OP §2; SH §2 |
| 2.17.15 | **Top.** At full height 10 below the upper safe area, 20 on a phone with a home button; a minimum set by the app or the system can make it more. Grabber 36 × 5, 5 below the top edge, tertiary label colour (2.14.8), a plain fill with a blur variant | settled | OP §2, §4; GP §1 |
| 2.17.15a | **Heights of the stops**, before the scale of 2.17.12. A stop has a value and is that + b high; a value of 100 or less gets no b. Large: V = C − t − b − the gap of 2.17.15. Medium: .56 V, or .63 V if C is 568 or less; a phone in landscape has none | settled; how b leaves a low sheet while it moves, and rounding, open (G60) | GP §1 |
| 2.17.16 | **Coming and going.** Position only, from and to just below the screen, on 1/.344 | settled | OP §2 |
| 2.17.17 | **Under a finger** position, gap, corners and dimming follow directly, without a spring. Past a stop it gives way as a rubber band with .55 ("Scrolling" in [11-families.md](11-families.md)) | settled | OP §2 |
| 2.17.18 | **Letting go.** To the stop nearest the projected end (deceleration .99), keeping the finger's speed, on 1/.344. From 1000 points/s on at least one stop further, on .8/.344. "Away" is one of the stops, the last, for both. If the app forbids closing, the sheet goes to its lowest stop instead | settled | OP §2; AW, The laws |
| 2.17.19 | **Dimming.** Colours of 2.17.6. 0 when the sheet is away, full at the lowest stop that dims | settled | OP §2 |
| 2.17.20 | **The page behind** is not scaled or moved. What its glass and its tints do: 2.17.33, 2.17.35 | settled | OP §2 |

### The bar of a sheet, and refusing to close

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.43 | **Place.** The row of the buttons runs from 16 to 60 below the top of the sheet; the bar ends and the content begins at 70. On phones wider than 402: 20, 64 and 74. The same at every stop; at a low one all of it is drawn smaller with the sheet (2.17.12), so on a phone 402 wide its round buttons are 42 on the screen | settled | BS 3 |
| 2.17.44 | **What is in it.** Buttons by role: 2.13.16 to 2.13.20 in [13-buttons.md](13-buttons.md). The title, and how it gives way to them: 2.14.9a to 2.14.9g in [14-text.md](14-text.md); with one round button at each side of a bar of 402 it stays in the middle up to a width of 258 | settled; the 258 computed | BS 1, 4 |
| 2.17.45 | **Two wide buttons side by side at the bottom** of a sheet: iOS has no such part. None is offered to apps and none was found as a part of the system; a private one of the system puts them one above the other | settled for apps; for the system not found in its frameworks, its single apps not read (G113) | BS 5 |
| 2.17.46 | **Closing refused**, while something is not saved. The X does what the app says and nothing else. Dragged down, the sheet gives way (2.17.17) and returns (2.17.18). After the finger has let go the app is told, but only if the sheet had given more than a quarter of its limit: 50 where the limit is 200, a way of the finger of about 121. The question whether to discard is the app's own dialog; no part for it was found | settled; the lengths: settled law, input open (G113) | BS 6 |

## Action sheet and popover

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.21 | **What is shown.** An action sheet with a source view is a popover there. Without one, or if the source is the container itself, it is an alert. A popover on a phone becomes a sheet unless the app says that it must stay one | settled | OP §3; CONFLICTS.md, item 50 |
| 2.17.22 | **Layers**, from the bottom: the glass, on the popover's own view; the content, in an action sheet its words and buttons (2.17.24b). **No dimming:** the popover's own layer stays clear | settled | OP §3, §4; AW, The laws; CONFLICTS.md, item 54 |
| 2.17.23 | **Glass.** Regular, flexible, smoothness 0. Glass of the app's own is used exactly as given. The action sheet adds none | settled; the size open (G16) | OP §3 |
| 2.17.24 | **Shape and place.** Corner 34, with an arrow less on a small body (2.17.24g); the curve: 2.21.10. Its place follows from what it opens from: 2.17.24c, 2.17.24d. Then it is pushed inside the safe area less 10 on every side | settled | OP §3; SH §2; GP §5; AW, The laws; CONFLICTS.md, item 55 |
| 2.17.24a | **Size.** Action sheet: 240 wide. Popover: the size the app prefers, a missing part from 320 × 480. Greatest height of both C − t − b − 20, less above a keyboard; what is larger is cut to the room | settled | GP §5 |
| 2.17.24b | **Words, buttons and long content.** Action sheet: its buttons are stacked, in rows of 48, 8 apart, 16 all round, and the popover adds nothing round that; side by side only in landscape and without title and message. Its words follow 2.17.1a to 2.17.1d, so they are 180 wide, but with only a title or only a message the last baseline is 22 from the buttons at Large, 6 in place of the 8. Text and stack scroll separately, as in 2.17.6c, once the content is higher than the window less max(16, safe area) above and below. A popover adds no scrolling to the app's content | settled; the last points below that limit, where 2.17.24a already cuts (20 if both safe areas are at least 16, 4 on a phone with a home button): settled law, input open (G76) | GP §5; AW, The laws |
| 2.17.24c | **From a button in a bar.** No side is chosen: its middle lies on the middle of the button, both ways, so it lies over the button. No arrow, no gap | settled | AW, The laws |
| 2.17.24d | **From any other view**, in an app that is not Apple's own. It stands beside the view, with an **arrow** 13 high (2.17.24f) that touches the view, so the body is 13 away. Above or below, it is centred across the view, or at an edge of it if the app says so; left or right, centred up and down | settled | AW, The laws |
| 2.17.24e | **Which side**, for 2.17.24d: the one with the largest visible area. If two are equal, the first of above, right, below, left in portrait; of right, left, above, below in landscape | settled | AW, The laws; GP §5 |
| 2.17.24f | **The arrow**, 26 wide at its base and 13 high, is one piece with the body: one path, which is the shape of the glass (2.21.4). Its outline: the table below. The tip is round, so it really ends at 12.75; the feet are hollow, so it takes 37 of the edge. It stands at the middle of the edge or beside it, at most side/2 − corner − 15; beyond that it is pinned to the corner in another form | settled; the points of the pinned form open (G68) | SH §5 |
| 2.17.24g | **Corner with an arrow.** min(34, (m/2)/1.528665) at each corner, m the short side of the body. So the whole curve (2.21.3) always has room: from m = 104 up it is 34 | settled | SH §2, §5 |
| 2.17.25 | **Coming and going** from a button in a bar (2.17.29). One body on one spring, .8/.3 with impulse .016 s both ways. It leaves the button's shape for a circle, and .1 · r = .03 s later for the full shape | settled | OP §3 |
| 2.17.26 | **The circle** has the glass of the target. Growing: side ¼ of the way from the short side of the source to that of the target, at most 200, and .8 of the way up or down. Shrinking: side .9 of the way, no part up or down | settled; its way sideways open (G64) | OP §3 |
| 2.17.26a | **The corner on the way** is a value of its own on the spring of 2.17.25: straight from the button's radius to the circle's, half its side, and on to 34. It does not follow from the size at the moment; what is above half the short side of the moment is cut to that | settled | GP §5; SH §6 |
| 2.17.27 | **Content** enters with the second step, at scale .7; its cross-blur is left at automatic | settled law, input open (G63) | OP §3 |
| 2.17.28 | **The button** is hidden and drawn by the morph | settled | OP §3 |
| 2.17.29 | **When.** 2.17.25 to 2.17.28 hold only from a button in a bar, or if the app sets that transition; and only if the button or the popover is glass, as a popover by default is. If neither is: 1/.34, without the circle. From any other view an older animation runs, growing out of the arrow | settled; the older animation open (G68) | OP §3; AW, The laws; CONFLICTS.md, item 55 |
| 2.17.30 | **The page behind** a popover or an action sheet is never scaled. The same transition scales and dims it, with black .15, only when it opens a full screen; for a popover and for a sheet it skips both | settled | OP §3; AW, The laws; CONFLICTS.md, item 54 |
| 2.17.31 | **A sheet opened from a button** can use the same transition, only if the app asks for it | settled | OP §3 |

**The arrow's outline** (2.17.24f), pointing up. S and E are the left and the right end of the base, y the edge of the body, P the point 13 above the middle; y grows downwards:

| Part | From | To | Controls |
| --- | --- | --- | --- |
| Left foot | (Sx − 5.5, y) | (Sx + 5.5, y − 6) | both at S |
| Line | | (Px − 2, Py + 1) | |
| Tip | (Px − 2, Py + 1) | (Px + 2, Py + 1) | both at P |
| Line | | (Ex − 5.5, y − 6) | |
| Right foot | (Ex − 5.5, y − 6) | (Ex + 5.5, y) | both at E |

(settled; SH §5)

This is not the menu's morph. The menu has two bodies, springs of its own, a kick, a moving lens and the melting of two outlines ([10-popup.md](10-popup.md)); here there is none of them, but a circle and a second step, which the menu does not have. (settled; OP §3)

## A tap beside it

| # | Beside | What the tap does | Tag | Source |
| --- | --- | --- | --- | --- |
| 2.17.39 | **Alert** | Nothing | settled | AW, The laws |
| 2.17.40 | **Action sheet**, also when it is shown as an alert (2.17.21) | Closes it and runs the action of its cancel button, if it has one | settled | AW, The laws |
| 2.17.41 | **Popover** | Closes it, unless the app forbids it. The tap does not reach the page, except in views the app names | settled; a drag instead of a tap open (G68) | AW, The laws |
| 2.17.42 | **Sheet**, on its dimming | Closes it, unless the app forbids it. If forbidden, and a stop that does not dim lies below, it goes to the highest such stop | settled | AW, The laws |

## What may lie on the glass

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.32 | **On the glass of the four.** Buttons of an alert and an action sheet: fills (2.9.1). Buttons in the bar of a sheet: regular glass (2.13.1), shared or their own by 2.13.7 and the table "Sign, word and side", whatever they stand on. Rows of a list: clear in a plain one, a fill in a grouped one; at rest and under a finger 2.19.17 to 2.19.22, and the light of the glass over all of them 2.19.15. The thumb of a switch or a slider: its lens, as on a page (2.16.3a, 2.15.10a). No general ban on glass on glass was found; the glass of a sheet has a backdrop group name of its own | settled; what a glass button on a glass sheet samples, and who hides its glass, open (G66) | OP §4; RG; LG 1 |

## One over another

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.33 | **Glass below a sheet that dims** takes another recipe as a whole: everything below the sheet's container gets elevation 0, which sets F[2]. Regular glass then has the alternate seed (2.1.26, "other payloads"), no bright edge (2.1.12) and the third adaptation record (2.1.17a); no environment helper runs (2.0.3a) | settled; how it passes over, and clear glass, open (G67) | OP §5; GP §6 |
| 2.17.34 | **Glass below an alert or a popover** keeps its edge: they do not write the elevation | settled | OP §5 |
| 2.17.35 | **Tinted things below a sheet or an alert** take the dimmed tint | settled | OP §5 |
| 2.17.36 | **Alert over a sheet.** The sheet stays where it is and is not scaled. The alert's dimming lies over all and adds to the sheet's | settled | OP §5 |
| 2.17.37 | **Sheet over a sheet.** The lower one is scaled by 1 − 32 f/W, f = 2 (1 − 2^−d), d its depth, at most 1: 32 narrower at depth 1 | settled | OP §5 |
| 2.17.38 | **Its dimming.** If both have the same full frame it lies inside the lower sheet only: .6 of the usual, plus .2 of a third sheet's. Otherwise the usual, over everything | settled | OP §5 |

## The menu of Control Center

**A part of the system, not offered to apps.** It is the list that opens from a button in Control Center, for example where a screen recording is to go. It is no UIKit menu: its classes, its gesture and its look are its own; only the press, the tick and the scrolling are UIKit's. Under a finger: its row in "Every kind of thing that can be tapped" in [08-press.md](08-press.md), and 2.19.9 to 2.19.25 there.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.47 | **When it is this one.** The class can also hand its items to a UIKit menu; by default it does not. Whether the recording button does was read only in 24B156, which does not ask for it | settled; for the recording button in 23G90: settled law, input open (G111) | PK 5 |
| 2.17.48 | **Width and corner.** Phone 390 to 402 wide: the screen − 60, corner 40. 430 and 440 wide: − 74, corner 42. Tablet: 294, corner 34, from 1024 wide 38 | settled, run outside a device; the tablet's 294: settled law, input open (G111) | SO 7 |
| 2.17.49 | **Header**, for a title of one line. 97 high: the icon, the title centred in Headline with its baseline at 76, then 21. Without an icon Title 3, baseline and height 66 | settled; run outside a device | SO 7 |
| 2.17.50 | **Row.** 52, more with larger text. Words in Body from 64 on, baseline 30 from the top; with a second line in Subheadline 23. The app's icon centred in the first 64. Check mark white, in the size of Body, 20 from the right edge | settled | SO 7 |
| 2.17.51 | **Lines and footer.** Lines one pixel high: between rows from 64 to the right edge, none after the last; one below the header, one above the footer. The footer is one row of 52, not a pill | settled | SO 7 |
| 2.17.52 | **Height.** Up to 2 rows all show. From 3 on 2.5 rows, 130, and the list scrolls; at the largest text sizes 2 or 1.5. The whole at most 279.5, which is 97 + 130 + 52 and .5 for lines; on a phone 349.5 | settled | SO 7 |
| 2.17.53 | **Held row.** The tertiary material over the whole row, edge to edge, there or not there, nothing between | settled | SO 1 to 5 |

In 24B156 the classes, the wait and the rules of the finger are the same; width, corner and greatest height come from another place, which was not read. (SO 8; PK 6)

## Open here

G60 to G64, G66 to G69, G75 and G76 in [12-open.md](12-open.md), each with what is built until then; the live size (G16); the menu of Control Center (G111); the bar of a sheet (G113); a gray button pressed on glass (G90).
