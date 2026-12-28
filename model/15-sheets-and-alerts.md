# Alerts, sheets, action sheets and popovers

How each of the four is built from bottom to top, how it comes and goes, what follows a finger, and what happens below it. A page of its own, because no other has a whole thing that opens as its subject: 09 is glass that appears by itself, 10 is the menu alone, 11 is recipes and fills.

The app was not compared with this page yet, so there is no "On main" table. All sizes are points, springs are ζ/r in seconds. W is the screen's width, H the height of the thing. Read for a phone in portrait; landscape, tablets and the accessibility settings were not (G69).

| Thing | Its glass | Comes | Goes | From |
| --- | --- | --- | --- | --- |
| Alert | Regular | The whole alert from scale 1.2 and opacity 0 | Opacity only | Middle of the screen |
| Sheet | Regular while partly raised, solid near full height | Slides up | Slides down | Lower edge |
| Action sheet with a source, and a popover that stays one | Regular | Its button turns into it | It turns back | Its button |
| Action sheet without a source | As the alert | As the alert | As the alert | Middle of the screen |
| Popover on a phone, unless the app says otherwise | As the sheet | As the sheet | As the sheet | Lower edge |

(settled; OP, In short) An alert and a sheet do not materialize (2.6.1): their glass is finished from the first frame. All of them, while they are glass, answer a finger as one piece: "Which surfaces answer a finger" in [08-press.md](08-press.md).

## Alert

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.1 | **Layers**, from the bottom: a dimming layer over everything; the glass (2.9.9); the words ([14-text.md](14-text.md)); the buttons, which are fills (2.9.1 to 2.9.8) | settled; the distances round the words open (G68) | OP §1 |
| 2.17.2 | **Coming.** Glass, edge, words and buttons move as one picture: scale 1.2 → 1, opacity 0 → 1. This scale has no cap in points, unlike 2.6.4 | settled | OP §1 |
| 2.17.3 | **Going.** Opacity 1 → 0; the scale stays 1 | settled | OP §1 |
| 2.17.4 | **Spring**, both ways: 1/.275, which the system makes from a duration of .404 s (22.86 rad/s, stiffness 522, damping 45.7). It can be interrupted and goes on from where it is; touches are taken meanwhile | settled | OP §1 |
| 2.17.5 | **The glass itself** has no animation of blur, bending or size. Group opacity is off while the alert moves and on again at rest | settled | OP §1 |
| 2.17.6 | **Dimming.** Black, .2 in light and .48 in dark, on the same spring | settled | OP §1 |

## Sheet

L says how far the sheet is between its second-highest stop and full height.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.7 | **Layers**, from the bottom: a dimming layer over the page; the background, glass or solid; the content; the grabber | settled; a shadow of the sheet's own open (G62) | OP §2 |
| 2.17.8 | **L** = 0 if no stop is full height, 1 if full height is the only stop, else linear in the sheet's position, clamped to 0 … 1 | settled | OP §2 |
| 2.17.9 | **Background.** A stop's own if it has one. Else solid, the system background colour, if L > .5 and the sheet dims the page and stands on the lower edge. Else glass. So a sheet that does not dim is glass at every height, and one that dims and has full height as its only stop never is, also not while it comes | settled | OP §2 |
| 2.17.10 | **Glass.** Regular variant 0, flexible, no subvariant. Devices other than a phone add the subvariant "sheet" | settled; the size open (G16) | OP §2 |
| 2.17.11 | **Exchange** of glass and solid at L = .5: a switch, not a value that slides with L. It runs inside the animation under way; while a finger drags, on its own on 1/.344 | settled; how the two pass into each other open (G60) | OP §2 |
| 2.17.12 | **Gap to the screen.** The whole sheet, content too, is scaled by 1 − (1 − L) · 16/W and placed so that the left, right and lower gaps are equal: 8 at L = 0, 0 at L = 1 | settled | OP §2 |
| 2.17.13 | **Low sheet.** p = clamp((100 − H)/24, 0, 1). If p > 0 the scale is 1 − lerp(p; 16, 56)/W instead, so the gap grows to 28 | settled | OP §2 |
| 2.17.14 | **Corners**, before that scale: lerp(p; 38, max(X − 14 u, 20)), X the screen's corner, u the share of the way down, 0 to 1; never more than half the height, so a very low sheet is a capsule. At full height the lower corners are the screen's. A value of the app wins | settled; the lower corners on the way there open (G61) | OP §2 |
| 2.17.15 | **Top.** At full height 10 below the safe area, on phones without a home button. Grabber 36 × 5, 5 below the top edge, tertiary label colour (2.14.8), a plain fill with a blur variant | settled | OP §2, §4 |
| 2.17.16 | **Coming and going.** Position only, from and to just below the screen, on 1/.344 | settled | OP §2 |
| 2.17.17 | **Under a finger** position, gap, corners and dimming follow directly, without a spring. Past a stop it gives way as a rubber band with .55 ("Scrolling" in [11-families.md](11-families.md)) | settled | OP §2 |
| 2.17.18 | **Letting go.** To the stop nearest the projected end (deceleration .99), keeping the finger's speed, on 1/.344. From 1000 points/s on at least one stop further, on .8/.344 | settled | OP §2 |
| 2.17.19 | **Dimming.** Colours of 2.17.6. 0 when the sheet is away, full at the lowest stop that dims | settled | OP §2 |
| 2.17.20 | **The page behind** is not scaled or moved. What its glass and its tints do: 2.17.33, 2.17.35 | settled | OP §2 |

## Action sheet and popover

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.21 | **What is shown.** An action sheet with a source view is a popover there. Without one, or if the source is the container itself, it is an alert. A popover on a phone becomes a sheet unless the app says that it must stay one | settled | OP §3 |
| 2.17.22 | **Layers**, from the bottom: a dimming layer, black .15; the glass, on the popover's own view; the content, in an action sheet its words and buttons as in 2.17.1 | settled; the time of the dimming open (G68) | OP §3, §4 |
| 2.17.23 | **Glass.** Regular, flexible, smoothness 0. Glass of the app's own is used exactly as given. The action sheet adds none | settled; the size open (G16) | OP §3 |
| 2.17.24 | **Shape and place.** Corner 34. It covers the button it belongs to and has no arrow | settled; its width and exact place open (G68) | OP §3 |
| 2.17.25 | **Coming and going.** One body on one spring, .8/.3 with impulse .016 s both ways. It leaves the button's shape for a circle, and .1 · r = .03 s later for the full shape | settled | OP §3 |
| 2.17.26 | **The circle** has the glass of the target. Growing: side ¼ of the way from the short side of the source to that of the target, at most 200, and .8 of the way up or down. Shrinking: side .9 of the way, no part up or down | settled; its way sideways open (G64) | OP §3 |
| 2.17.27 | **Content** enters with the second step, at scale .7; its cross-blur is left at automatic | settled law, input open (G63) | OP §3 |
| 2.17.28 | **The button** is hidden and drawn by the morph | settled | OP §3 |
| 2.17.29 | **When.** If the button or the popover is glass, and a popover by default is. If neither is: 1/.34, without the circle | settled | OP §3 |
| 2.17.30 | **The page behind** is not scaled by default | settled law, input open (G65) | OP §3 |
| 2.17.31 | **A sheet opened from a button** can use the same transition, only if the app asks for it | settled | OP §3 |

This is not the menu's morph. The menu has two bodies, springs of its own, a kick, a moving lens and the melting of two outlines ([10-popup.md](10-popup.md)); here there is none of them, but a circle and a second step, which the menu does not have. (settled; OP §3)

## What may lie on the glass

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.32 | **On the glass of the four.** Buttons of an alert and an action sheet: fills (2.9.1). Buttons in the bar of a sheet: regular glass of their own (2.13.1), whatever they stand on. Rows of a plain list: their background becomes clear. No general ban on glass on glass was found; the glass of a sheet has a backdrop group name of its own | settled; what a glass button on a glass sheet samples, and who hides its glass, open (G66) | OP §4 |

## One over another

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.17.33 | **Glass below a sheet that dims** loses its bright edge: everything below the sheet's container gets elevation 0, which sets F[2] (2.1.12) | settled; what else changes in that glass open (G67) | OP §5 |
| 2.17.34 | **Glass below an alert or a popover** keeps its edge: they do not write the elevation | settled | OP §5 |
| 2.17.35 | **Tinted things below a sheet or an alert** take the dimmed tint | settled | OP §5 |
| 2.17.36 | **Alert over a sheet.** The sheet stays where it is and is not scaled. The alert's dimming lies over all and adds to the sheet's | settled | OP §5 |
| 2.17.37 | **Sheet over a sheet.** The lower one is scaled by 1 − 32 f/W, f = 2 (1 − 2^−d), d its depth, at most 1: 32 narrower at depth 1 | settled | OP §5 |
| 2.17.38 | **Its dimming.** If both have the same full frame it lies inside the lower sheet only: .6 of the usual, plus .2 of a third sheet's. Otherwise the usual, over everything | settled | OP §5 |

## Open here

G60 to G69 in [12-open.md](12-open.md), each with what is built until then; the live size (G16); the inline style of an action sheet and a pressed row (G32).
