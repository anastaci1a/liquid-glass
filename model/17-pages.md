# Pages that follow one another

How a further page slides in, how it goes back, by a tap or under a finger, how one tab takes the place of another, and what the glass in front of the pages does meanwhile. A page of its own, because no other fits: it is about whole pages, not about a material or a control. What a bar does with its own buttons stands with the bar: 2.13.13 to 2.13.14g in [13-buttons.md](13-buttons.md), and 2.8.11 and 2.8.12 for the tab bar in [11-families.md](11-families.md).

The app was not compared with this page yet, so there is no "On main" table. All sizes are points. Times are seconds from the start of the slide, unless a row says otherwise. Springs on this page are damping / response. W is the width of the page, p the progress of the slide, from 0 to 1. "Read, not run" marks what was only followed in the code. Read for a phone, without a device (G114).

## The slide

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.22.1 | **Way.** One progress p moves everything in 2.22.1 to 2.22.7, in a straight line. The new page: x from W to 0. The old page: from 0 to −.3 W, in whole points (W = 320: 96, 402: 121, 1024: 307). Back is the same way in reverse: the upper page from 0 to W, the lower one from −.3 W to 0 | settled | PN 1 |
| 2.22.2 | **Right to left** all of it is mirrored, the navigation bar too | settled | PN 1 |
| 2.22.3 | **Spring** 1/.3, both ways: half after .08, 90 % after .19, 99 % after .32 | settled; read, not run | PN 1 |
| 2.22.4 | **Turned round.** Back during a push takes the same p over, reversed: place and speed stay | settled; read, not run | PN 1 |
| 2.22.5 | **A second change.** Taps count while pages move. Another push or pop stops the running one where it is, leaves a picture of it that runs out, and starts its own from p = 0 | settled; read, not run | PN 1 |

## Between the pages

The same in light and dark, on the screen and in a sheet.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.22.6 | **Veil** on the lower page: black at alpha .1 p; on the way back from .1 to 0 | settled | PN 2 |
| 2.22.7 | **Shadow beside the upper page:** a picture 9 wide outside its leading edge. Its alpha is 1 at the start and 0 at the end, both ways. There is no line | settled | PN 2 |
| 2.22.8 | **Shadow round both pages:** black .04, radius 12 | settled; read, not run | PN 2 |
| 2.22.9 | **Corners.** All four of both pages, concentric with what holds them: the screen's radius, in a sheet the sheet's | settled; read, not run; in a sheet: settled law, input open (G119) | PN 2 |
| 2.22.10 | **Ground.** Each page keeps its own, and what holds the pages is clear. If the ground of a page is not one solid colour, a copy of what lies behind is laid under it | settled; read, not run | PN 2 |

## The swipe back

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.22.11 | **Where.** Anywhere on the page in an app built with the iOS 26 SDK; in an older one only from the edge. Not on the navigation bar or the toolbar, and not with a mouse | settled; read, not run | PN 3 |
| 2.22.12 | **Start.** After 30 across; from the edge after 15. Given up if the finger is by then min(25, 10 + .8 · across) up or down, or 30 the wrong way | settled | PN 3 |
| 2.22.13 | **What else may catch it.** Something that scrolls sideways scrolls first; the page goes back only if it rests at its leading end. Over a list that scrolls up and down the page wins once the swipe has begun. A row with actions goes first; one without an action on that side lets the page go. It never starts on a slider | settled; read, not run | PN 3 |
| 2.22.14 | **Following.** Both pages by p = way / W, through a spring of .85/.08. The way counts from after the 30, or the 15. Beyond the ends a rubber band of factor .5 | settled; read, not run | PN 3 |
| 2.22.15 | **Lift.** The page goes back if p + .35 v + .061 a > min(187.5/W, .5), else it stays. v and a are the mean speed and the mean gain in speed over the last 3 samples, in W per s and per s². Worked out below | settled | PN 3 |
| 2.22.16 | **After the lift** the spring of 2.22.3 to either end, starting with the speed of the finger. A flick that was never slower than 1.5 W/s hands on 4.25 times its speed | settled; the spring read, not run | PN 3 |
| 2.22.17 | **Caught again.** A finger can catch a page that is on its way back, not one that is coming in | settled; read, not run | PN 3 |

The lift on a page 402 wide, at a steady speed:

| Speed of the finger, points/s | Goes back from |
| --- | --- |
| at rest | 188 |
| 200 | 118 |
| 300 | 83 |
| 500 | the start |
| 200, coming back | 258 |

(settled; PN 3)

## What stands in front of the pages

What belongs to a bar stays and changes in place. What an app lays over its own page slides with that page. Push and Back are alike.

| Piece | In the slide | Comes | Goes | From when to when | Under a finger | Tag |
| --- | --- | --- | --- | --- | --- | --- |
| Button of the navigation bar that only the new page has | stays | from no glass; content from blur 10 and opacity 0 | | .04 to .48, half at .15 | not there; from the lift as by a tap | settled; the clock read, not run (2.13.14a) |
| One that only the old page has | stays | | the reverse | 0 to .44, half at .11 | whole, but shrinks to .85 at the far end; from the lift it goes, or grows back | settled; the clock read, not run (2.13.14a, 2.13.14d) |
| One that both pages have | stays | no change | no change | | leans half the way to its new place | settled (2.13.14d); how it gets to a new place by a tap or from the lift open (G49) |
| One with a partner on the other page | stays in the bar and travels | from the partner's place | to the partner's place | by the way: 2.13.14a; each part then .44 | the old one leans half the way; the rest from the lift | settled; read, not run; the lean run (2.13.14a, 2.13.14d) |
| Bottom toolbar, on both pages or on one | stays, over both pages | in place, from a scale of 1.2 | in place | 0 to .23, a little beyond, at rest at .44; with a partner .08 to .25 later | keeps the old page's buttons, does not lean; changes from the lift | settled; the clock read, not run (2.13.14e, 2.13.14f) |
| Glass that an app lays over its page: a glass view, an overlay, a safe area bar of SwiftUI | **slides** | with its page | with its page | that of the page: 0 to .32 | on the finger | settled; read, not run |
| Tab bar | stays, over both pages | | only if the new page hides it: fades in place | with p | with p | settled; read, not run (2.8.11) |
| Small player above the tab bar | stays, over both pages | | if the new page hides the bar: open (G118) | open (G118) | open (G118) | settled; read, not run (2.8.12) |

(GS table, 1 to 4; PN 4, 5) The end is where 99 % is reached. The page is ahead of the glass:

| Time | New page still to go, of 402 | New button there | Old button left | Toolbar changed |
| --- | --- | --- | --- | --- |
| .04 | 320 | 0 | 88 % | 13 % |
| .08 | 201 | 12 % | 66 % | 39 % |
| .15 | 72 | 50 % | 34 % | 78 % |
| .20 | 32 | 70 % | 20 % | 94 % |
| .32 | 4 | 92 % | 5 % | 3 % beyond |
| .48 | 0 | 99 % | 1 % | 100 % |

(settled; read, not run; computed from 2.22.3, 2.13.14, 2.13.14a and 2.13.14f)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.22.18 | **Titles**, small and large, and the search field move with their pages, by W and .3 W, below the glass, cut at the edge of the upper page. No fade and no blur; the same under a finger. The old large title is a picture. The change from the large to the small one is another: 2.14.10, 2.14.11 | settled; what is moved read, not run | PN 4 |
| 2.22.19 | **Blur and veil under the bar** (2.18.1) belong to the scroll view of each page and move with it | settled; read, not run | PN 4 |
| 2.22.20 | **Below a piece that changes** lies what is drawn at that moment: both pages, the veil and the moving titles. Neither a picture nor a simpler glass stands in for them. Pictures are taken only of the old large title and for 2.22.5 | settled; read, not run | GS 5 |

## A change of tabs

Seconds from the tap. Nothing slides and no finger leads it.

| Page | What | Compact width: starts, lasts | Regular width: starts, lasts |
| --- | --- | --- | --- |
| Old | opacity 1 → 0 | .183, .133 | .275, .2 |
| Old | scale 1 → .9933 (regular .99) | 0, .2 | 0, .3 |
| New | opacity 0 → 1 | .05, .133 | .075, .2 |
| New | scale .9933 (regular .99) → 1 | .067, .4 | .1, .6 |

(settled; FT §1; all with bounce 0) So on a phone the new page is full at .183, the old one gone at .317, and all of it is over at .467.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.22.21 | **The glass of a tab**, in its navigation bar, its toolbar and over its page, fades with it: opacity and scale act on the whole view of the tab, its bars with it | settled | GS 7 |
| 2.22.22 | **It does not dematerialize.** It bends and blurs at full strength, and the finished picture fades. The bars change nothing meanwhile, so no piece forms | settled; read, not run; what it shows of the other tab open (G115) | GS 7 |
| 2.22.23 | **The same button in both tabs** never grows thin: the old one stays at 1 until the new one above it is full | settled; follows from the times above | GS 7 |

## In a sheet

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.22.24 | **The change** is the one above, with W the width of the sheet. The grabber belongs to the sheet and stays | settled; read, not run | PN 6 |
| 2.22.25 | **Height.** It does not change with the page. It moves, by 2.17.7 to 2.17.19, only if the app changes the stops or the sheet takes its size from its content | settled; read, not run; both at once open (G119) | PN 6 |
| 2.22.26 | **Dragged down on a further page** the whole sheet moves and closes, not the page. A page that forbids closing forbids it for all. The drag of the sheet waits for the swipe back | settled; read, not run | PN 6 |

## Accessibility

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.22.27 | **Reduce Motion.** The slide stays, and glass over a page slides with it. The bars: 2.13.14, 2.13.14f. A change of tabs happens at once | settled; read, not run | PN 8; GS 6 |
| 2.22.28 | **With Prefer Cross-Fade too**, by a tap: nothing moves; the new page fades in and the old one out over .5, ease in and out, and the bar cross-fades (2.13.14b). Under a finger the pages still slide | settled; read, not run | PN 8 |
| 2.22.29 | **VoiceOver** is told of a new screen when the page has arrived. It goes to the first element in reading order, not to the title or Back; a focus that is already on the new page stays | settled; read, not run; the order spoken: settled law, input open | PN 8 |

## The other build, and what an app chooses

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.22.30 | **In 24B156** 2.22.1 to 2.22.18, 2.22.28 and the change of tabs are the same. The bars: 2.13.14g. New: a sheet has a stop as high as its bar alone; as it nears that, the page fades out by the way, not by time | settled; the titles run, the rest compared in the code | PN 9; GS 6 |
| 2.22.31 | **Any app gets** all of the above. Its own choice: another colour of the veil, no tab bar on a page, no navigation bar, a transition of its own such as zoom | settled; read, not run | PN, Default or choice |
| 2.22.32 | **Content that comes late** gets no fade from UIKit's change of pages; its placeholder for empty content cross-fades only inside an animation of the app. A fade that is seen most likely belongs to that app | settled; read, not run; the last sentence: settled law, input open; SwiftUI open (G116) | PN 7 |

## Open here

G114 to G119 in [12-open.md](12-open.md), each with what is built until then; for G118 nothing is chosen yet. Also G49.
