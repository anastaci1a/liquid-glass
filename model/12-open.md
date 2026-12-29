# Open: what is not known, and what holds until it is

Every row says what is open and what the model does in the meantime. None is filled with an estimate. The gaps of the popup's motion are in [10-popup.md](10-popup.md) §16; their ids (G2, AP, …) are separate from the ids here.

## Decided by LEAD, not by a measurement

Each is a LEAD decision of 2026-12-25 (one-model-questions-1225), a choice and not a recovered fact.

| Question | Decision | Source |
| --- | --- | --- |
| Which recipe does each element of Localica use? The control source gave every element the values of the plain button; the later glass source has recorded tuples for controls, sliders and the menu family. | Every element keeps the regular button's recipe until its own glass step. | CM:369, 447-451, 634-642; GV:472-490 |
| Is the clear variant offered? | Yes, at its own step, with dimming 0.35 (the design guideline) over 0.30. Where: by the conditions of 1.4.6. Regular only until then. | 1.4.1 and the rows after it; GV:257, 258 |
| Which black fill does the shadow have in light appearance? | .12. The unmerged shadow branch, which has .20, changes to it before it lands. | 2.1.9; CM:624, 630 |

## The glass (G1 to G21, G27 to G94)

G22 to G26 are left free, because the popup's own list uses those numbers.

| Id | What is open | In force until then | Source |
| --- | --- | --- | --- |
| G1 | For a view with the clear style on a phone: which bare base, subvariant, size and pass flags the material layer receives, whether a luminance is supplied, and whether the clear seed has a normal fill. | The seed face of 2.2.9 and the static adaptation guard of 2.2.16a to 2.2.16d | GV:498 |
| G2 | Which opacity and colour the dimming layer of the standard media control uses, and whether the system uses 0.35 or 0.30 for its own clear surfaces. Both are published. | Dimming 0.35, by LEAD decision (above); what the system itself uses stays open | GV:499 |
| G3 | Answered for glass in a bar: the scroll edge effect gives it the brightness (2.18.22). Left, for every other surface: where the luminance of a live surface is sampled (region, cadence, layer); what luminance an ordinary surface gets; whether the thresholds are the fallback pairs light (0.2, 0.5) and dark (0.6, 0.9) or a preference; whether a live flip uses the 0.5 s spring; the defaults of the adaptivity bit and of options bit 15. | Outside a bar no luminance, so no adaptation: the seed values of parts 01 to 04 | GV:500; SE §4.2 |
| G4 | Whether an ordinary surface has the automatic or a dynamic size; whether an automatic element above 64 material units still flips, and from which luminance; what a large element adapts; which field makes a larger element "more opaque". The bounds at 64 are recorded, conditionally (2.1.23a, 2.1.25). | Automatic size; no field for "more opaque" | GV:501 |
| G5 | When variant, tint, frost or interaction changes on a live surface: which parameters change, whether each uses the basic-animation branch of 2.6.18, and what the admission on the variant id lets through. | 2.6.18 | GV:502 |
| G6 | Answered. All of them, each in a straight line from a glass that draws nothing (2.6.12). What a caller in UIKit must do for it is G77. | 2.6.12 | GV:503; GA §1 |
| G7 | Whether a material unit is a point, a pixel or a scaled unit; the live bounds and members of an element. Recorded conditionally: for one member both distances are min(width, height) of its bounds and the upper dimension is max(width, height); several members follow an ordered recurrence, not a global minimum. pixelLength is an override if present, else the inverse display scale, and 1 when the scale is zero or absent. The highlight's height is not multiplied by the screen scale; its unit is a point if the layer has no scale transform, which was not seen on a live frame (2.1.11g). | One unit is drawn as one dp, and pixelLength is the inverse display scale with no override (BR120). Both are assumptions. | GV:504 |
| G8 | In which colour space and with which profile conversion the compositor applies the tint matrix, and what a hue rotation other than zero does. The matrix itself is settled (2.5.7a to 2.5.7d). The same colour space, and the way the picture below is captured, are open for the fills on glass (2.9.1, 2.9.2), and so is whether the opacity of a pressed pill acts on the filtered picture (2.9.6). | Hue rotation zero; encoded rgb; it does | GV:505; PL reading 1 |
| G9 | The numbers of the tab seed (backdrop scale, blur map, face, fill, highlight header), and whether an ordinary button ever selects tab or scrim, so that they are variants, or whether they are states of content inside regular glass. | Not used by a button | GV:506 |
| G10 | Which values differ between the build that was read and the current release, whose notes mention "more uniform refraction and improved contrast". | The values of the build that was read | GV:507 |
| G11 | Which frost an ordinary surface has live, and which field the user's clear or tinted look sets. One unverified reading: tinted sets F[24], which raises the fill alpha from 0.4 to 0.8 in light and the saturation to 2 (2.1.7). | Automatic frost; no user look | GV:508 |
| G12 | The live preferences behind the blur of reduced frost (0 or 2/3), the highlight white (fallback 1.2000000476837158), the content lens of the loupe (2.3.13) and that of the tab bar's platter (2.8.1). The colours at the edge of the clear lens need no preference (2.3.22). How the highlight's gain of 1.2 shows on a screen without headroom. | Preferences absent | GV:509; ED §3 |
| G13 | Which darkening alpha a live light surface with reduced or no frost gets. Answered for glass in a bar: the alpha of the shade (2.18.25). Left: every other surface. Recorded conditionally: an updater always updates the owner's glass pocket; an output supplies blur, darkening and lightening, and without an output all three are absent. The settings start at darkeningAlphaL 0.25 and LowD and HighD 0.6; those are starting values only. | In a bar 2.18.25; elsewhere absent | GV:510; SE §4.5 |
| G14 | Which surfaces form one group on a live screen and which region the shared sample covers. Members of one group share one quantized luminance (conditional record). | One surface, one group | GV:511 |
| G15 | What the blur weights, distances, refraction height and amount, and shadow amount mean in the renderer (kernels, units, order inside a layer, colour profile, HDR), and whether the single Gaussian of [01-color-filter.md](01-color-filter.md) holds away from M = 48 and for clear glass. Answered for the lens of a thumb and of the tab mark: unit, course and order (2.3.21 to 2.3.29). | The single Gaussian at M = 48 only; elsewhere the blur is open. The highlight is no longer part of this: 2.1.11a to 2.1.11g | GV:512; ED §1; LE §2 |
| G16 | Which variant, subvariant and size a menu and a search field get; the subvariant and size of an alert and a bar button; the size of a sheet, an action sheet and a popover; whether anything sets a size on the tab bar later. Read are the variants of the tab bar, the alert, the bar button, the sheet, the action sheet and the popover (2.8.1, 2.9.9, 2.13.1, 2.17.10, 2.17.23). | Regular; the size automatic, a choice except for the tab bar, whose short side is 62 | GV:513; ED §2; PL Values; GB §7; OP §2, §3 |
| G17 | Whether the stronger shadow over text is the luminance map of 2.1.19 or a separate detector of content. | No reaction to text | GV:514 |
| G18 | Answered for an ordinary surface: the foreground flag comes from the elevation trait, whose default makes it true, so in an active window F[2] is clear and the highlight stays ([00-shared.md](00-shared.md), 2.1.12). One thing writes the trait later: a sheet that dims sets it to 0 on everything below it (2.17.33). Left: whether anything else does; the live value of F[1], the window-appears-active value (if it were clear, the lens of a control would have no split colours, and blur all over: 2.3.31); whether a control lens has the default elevation. The pair selects the common or the alternate seed (2.1.26), whether the highlights are removed (2.1.12), the adaptation record (2.1.16a, 2.3.17) and the environment helpers (2.0.3a, 2.2.16d, 2.3.2, 2.3.19). | F[1] set, F[2] clear; below a sheet that dims F[2] set (2.17.33) | GV:515; ED §1, reading 3; OP §5; LE §1 |
| G19 | What sets F[6], F[22] and F[25]. They choose shadow amount 0.625 M with blur 40 or 0.3125 M with 9 (each amount capped at 75), shadow radius 24 or 20, and a third tint distance of 10 or 0. And what sets F[7] (tint mask, 2.5.9), F[10] (one tint group per tint or only the last, 2.5.3, 2.5.4), F[13] and F[18] (chiclet light face white 1 in place of 0.8, 2.4.2; text face opacity 0, 2.4.6) and F[15] (scrim Button Shapes highlight 1, 2.4.7a; the text tint's maximum colour component, 2.5.7c). | All clear: 0.625 M, 40, 24, 10 | GV:516 |
| G20 | For an ordinary surface: the content effect (0 or 1 is no foreground lens, 2 or more is the lens of 2.1.14), the content-effect selector, the final options word (it starts at 16384, or 16386 with the display-angle preference) and the layer mask. They decide 2.0.6, 2.1.1, 2.1.14 and 2.1.23a. | The fixture: content effect 0, options 0, mask 0x6035f | GV:517 |
| G21 | What sets bit 21 of the background flags. Clear emits the input clamp of 2.1.14a with hue preservation off; set omits both. | Clear | GV:518 |
| G27 | How dark the gray pill on an alert is in light appearance. By the reading it is 31 levels of 255 darker than its glass; in the reference pictures, whose origin is unknown, it is about 17, and the flat fill of 2.9.10 comes closer to them. There is no dark picture to compare. | 2.9.2 as read, not fitted to the pictures; it needs a device before the app copies it. CONFLICTS.md, item 14 | PL Answer, Open |
| G28 | Whether the tab lens really stretches differently to the left and to the right: speeding up to the right makes it wide and low, speeding up to the left narrow and tall (2.10.6). It is what the code says; no device confirmed it. | As read, with the sign | TL §3, Open |
| G29 | How the lens's 8 points of growth arrive during a drag. The lift (1/.25) and the following (.85/.6 or .85/.3) both write the size; which animation wins is not known. Where it ends is the same. | The end size only; neither spring is preferred | TL Open |
| G30 | The home allowance of each phone, which the system hands over as display data, and the own width of a tab item with a real label. | Bottom margin 21 where the allowance is 21 or less; w = 54 for short labels | ED §3 |
| G31 | What the tab bar's scroll edge effect draws is answered: [16-scroll-edge.md](16-scroll-edge.md). Left: what the platter's smoothness of 6 does. | It is not drawn | ED §3; SE §1 |
| G32 | How the buttons at the bottom of a sheet and inside menus and popovers look. The rest of this point is answered: the glass of an action sheet is the popover's (2.17.23), its inline style has no pill (2.9.10), and a pressed pill adds nothing to its fading (2.19.1). | 2.9.1 to 2.9.9, for the alert and the action sheet | PL Open; OP §3; PR §4 |
| G33 | For the tab lens: the flexible-glass check of each phone, the minimized bar, and haptics sent from outside the tab bar's code. Answered: the bending of 9 for what lies below comes before that of the lens, both act (2.3.29). | Stretch on; no haptics | TL §3, §5, Open; LE §3 |
| G34 | The dodge level of the local light. Answered for a button in the content of a page, for a prominent one, and for a sheet, an alert, a menu and a popover, which set no tint (2.11.11). Left: when a live bar has the scroll edge effect that gives it its brightness. | A bar has it while 2.18.17 says so, else dark .85, light .45 | IG §2; FL §1, Open; SL 9 |
| G35 | Whether the inner button of a pill of several is a UIKit system button, whose dimming and sliding off are read (2.19.8, 2.19.11). | It is one (2.11.19) | IG §5, Open; PR §3 |
| G36 | Whether a group in a bottom toolbar answers a finger. The first half of this point is answered: it does not use the pill of the navigation bar, it has its own (2.13.2; CONFLICTS.md, item 21). | It answers as the group in the navigation bar | IG §6, Open; GB §2, §7 |
| G37 | Answered. The popover's own glass is interactive; the other branch is glass of the app's, used as given (2.17.23), so it answers only if the app made it interactive. Which background a sheet has at which height is 2.17.9; each of its glass ones is interactive. | "Which surfaces answer a finger" in [08-press.md](08-press.md) | IG §6, Open; OP §2, §3; SL 4, 6 |
| G38 | Whether the glass of a banner answers a finger. It is drawn by another process. The action sheet is answered (2.17.21). | Not | IG §6, Open; OP §3 |
| G39 | Answered. SwiftUI draws the same lights, last over all that the glass holds. | 2.11.22 | IG §1; FL, Open; SL 2 |
| G40 | Which speed the body has when it is pressed again before it is at rest. The lights are read (2.11.16). | FP-Repress: position and speed are kept | IG, effect on FP-Repress |
| G41 | Whether the movement limit m of 2.11.6 falls to 5 for large glass. The size blend does not set this field, and by the older size reading the other movement fields keep the small values. CONFLICTS.md, item 19. | 10 at every size | IG §1; E2 P06 |
| G42 | Answered: how the soft edge of the local light falls off. | 2.11.7 | IG §2; FL §3 |
| G43 | The colour matrix that makes the words of a button without a tint vibrant, and whether they flip when the backdrop turns bright or dark. | The plain label colour of the current theme (2.14.8) | GB §3, §9 |
| G44 | The tint of a prominent clear button that was given no colour; and with a colour, what the background of the plain gray button is for it: the rule is named in the reading, its numbers are not. | Always give it a colour | GB §1, §9 |
| G45 | How a tint's luminance is weighed, in the three rules that use it: black or white words, the words of a selected button, the gray of a switched-off tint. The reading gives the limits and not the weights. | The luma row of 2.5.5 on the encoded channels; for the contrast 1.05/(Y + 0.05) on linear ones. A choice | GB §3, §4 |
| G46 | A round button whose image is not a symbol. The height of an icon in points, which the size of a round button needs. | The same rule, with the height of the app's own icon | GB §2, §9 |
| G47 | What gives the back button its glass. | A round icon button of its own, 44 | GB §5, §9 |
| G48 | How neighbouring pieces of glass merge. | 2.6.11: spacing 8, which is not a threshold | GB §5, §9 |
| G49 | Buttons of a bar. Springs and times in the navigation bar are answered (2.13.14 to 2.13.14c). Left: when it treats a piece as changed in place (2.13.14b); whether it uses the container delay that it sets (2.13.14c); the look of a named transition in the toolbar; who marks a button to animate its content; what a delay of .08 s is for, which was seen for a matched piece that moves in the navigation bar. | A piece that moves is matched with itself, without the container delay and without the .08 s; choices. No other transition | GB §6, §9; GA §4 |
| G50 | SwiftUI: whether a disabled glass button still gets the touch; its own red for a destructive action. | No reaction, as in UIKit; the app's colour | GB §3, §4, §9 |
| G51 | Bottom toolbar: what the scene test asks that can give 44 on a phone; how its margins combine with the safe area; that words and icon follow the navigation bar was not traced separately. | 48; the margins from the edge of the screen; the same words and icon | GB §2 |
| G52 | The side margin of an inset list's block, and who sets the flag for wide margins on a page (2.14.13). | The page margin for both: 20, or 16 on a screen 320 wide | TY §6, Open |
| G53 | Whether the small title is Headline or short Body: a line height of 22 or 20. One line centred in the bar looks the same. | 22 | TY §4, Open |
| G54 | The word colours marked "–" in the element table of 14-text: the tint or the glass decides them. | The model's colours on glass (2.9.1, the table "Words and icon" in 13-buttons). The two prominent section headers stand on a plain page: the label colour (2.14.8), a choice | TY §4, Open |
| G55 | Answered. A cancelled touch flips the switch as letting go does, unless a drag already did (2.16.7). CONFLICTS.md, item 35. | 2.16.7 | SW §2, Open; GP §2 |
| G56 | In which colour space the switch's track colour blends (2.16.6). | An ordinary blend of the two colours | SW Open |
| G57 | Which class of switch the system takes, since an internal preference is asked on the way; what Reduce Motion does to the switch. | The new one, as read; with Reduce Motion as the slider (2.16.15), a choice | SW Open |
| G58 | Where the lengthened track of a slider is held (2.16.12): whether length and shift both act from its middle. | The outer end at e, the far end moved by .27 e. That has the length as read, but not a shift of .77 e of the middle: CONFLICTS.md, item 32 | SW §4, Open |
| G59 | How the slider's haptics feel: their kinds are private numbers, 8 for both ends, 9 for a tick. | A light tick for steps, a soft tap at the ends | SW §4, Open |
| G60 | How glass and solid pass into each other is answered (2.17.11). Left: whether the glass of a sheet samples the solid colour that grows below it; how the heights of a sheet are rounded to pixels; whether b leaves a low sheet in one step, as 2.17.15a has it, or, while it moves, by the share 1 − p of 2.17.13, which the reading names too. | It samples the page and the colour together; heights to the nearest pixel; the share while it moves, the step at a stop. Choices; with the last a low sheet can jump as it lands, by up to nearly b at a stop just under 100 | GP §1, Open |
| G61 | How the lower corners of a sheet go from the value of 2.17.14 to those of the screen. | Linear in L, a choice | OP §2 |
| G62 | Whether a sheet has a shadow of its own. Values were seen, their use was not followed. | None beyond that of the glass | OP Open |
| G63 | Whether the content of a popover or an action sheet has a cross-blur while it opens: what the flag "automatic" gives (2.17.27). | As the menu, row 2.6 of [10-popup.md](10-popup.md) | OP §3, Open |
| G64 | The way of the circle of 2.17.26 sideways. Its share comes from widths and was not checked at its ends. | Straight between the two centres | OP Open |
| G65 | Who can ask for the page behind a popover to be scaled (2.17.30). | It is not scaled | OP §3 |
| G66 | What a glass button on the glass of a sheet samples; who hides the glass of the buttons in a sheet's bar (2.17.32). | Regular glass that samples the finished picture of the sheet; not hidden | OP §4, Open |
| G67 | What changes in regular glass below a sheet that dims is answered (2.17.33; CONFLICTS.md, item 28). Left: how one recipe passes into the other as the sheet comes and goes; clear glass there, which was not read again. | In step with the sheet's dimming (2.17.19), a choice; clear glass as 2.2.16d | GP §6, Open |
| G68 | For the four of page 15: the distances round the words of an alert and an action sheet; where along the chosen side of the button an action sheet or a popover stands, and how far from it (2.17.24); the time of the popover's dimming; what a tap beside each does, and whether "away" counts as a stop when a sheet is let go. | Choices: rows and margins of 14-text; centred on the button, without a gap, before it is pushed inside; the dimming on the spring of 2.17.25; a tap beside closes all but the alert; "away" counts as a stop | Not in OP or GP |
| G69 | For the four of page 15: Reduce Motion and Reduce Transparency, landscape and tablets, and whether SwiftUI's sheets end in the same controller. | Choices: with Reduce Motion a fade without scale or morph (as 2.6.6), for an action sheet and a popover on 1/.15 (2.6.10), a sheet still slides; with Reduce Transparency 2.0.5; portrait only; SwiftUI the same | OP Not done |
| G70 | The words of a switched-off glass button with Increase Contrast. The reading gives only 0.30. | 0.70 light, 0.55 dark, those of the tertiary label (2.14.8) and of an alert (2.9.8). A choice | GB §3 |
| G71 | How the gray and the filled button look that stand in for glass when the system's glass switch is off (2.7.2). Answered for the fill of the gray one and for a press (2.19.11; CONFLICTS.md, item 49). Left: their words, size and shape. For every button without glass, plain and tinted too, the colour of the words at rest was not read either. | The same button without glass, filled with the tint if prominent. A choice | GB §1; PR §3 |
| G72 | Which row holds where UIKit and SwiftUI differ: words on a prominent button, semibold or bold for the main action, a switched-off tint. No reading can say it. | UIKit, everywhere. A choice | GB §2 to §4 |
| G73 | The padding of a bar button with an icon and words, alone in its glass. | That of words alone: 12 and 11. A choice | GB §2 |
| G74 | Inter: the letter spacing of 11 and 13 medium and of the other text sizes; the weight numbers. | Medium as regular at that size. At another text size, 2.14.4 plus the difference the style has from it at Large. Medium 500, semibold 600, bold 700, heavy 800, black 900. Choices | TY, For a skin with Inter |
| G75 | For an alert: the smallest width of a button, that is the room beside its words (2.17.6a); whether the view that gives t is the full screen (2.17.6b); how text and buttons share what the rules leave free (2.17.6c); how it moves for a keyboard. | Choices: the words in one line and 16 on each side; t of the full screen; the weaker rule met exactly, and what one part does not need goes to the other; centred in the room above the keyboard | GP §4, Open |
| G76 | For an action sheet: whether its content already scrolls in the last points below its limit, where the popover is cut (2.17.24b): 20 if both safe areas are at least 16, 4 on a phone with a home button. For it and a popover: what is drawn when the radius is larger than half the short side of the moment (2.17.26a). | Choices: it scrolls from the height at which it is cut; the radius is held at half that side | GP §5, Open |
| G77 | Which callers in UIKit set the flag that lets glass mix when it is set or removed inside a view animation (2.6.12a). | It mixes for every caller. A choice; a sheet as in 2.17.11 | GA §4, Still open |
| G78 | Whether the shape of the glass takes the scale of 1.2 with its content (2.6.4a). Inferred; the last step was not read. | It does | GA §2, Still open |
| G79 | What the blur of the scale pulse acts on (2.6.7). | The content, as the blur of 2.6.3. A choice | GA Still open |
| G80 | Which piece becomes the partner of another (2.6.6a). | The one that the app names. A choice | GA Still open |
| G81 | How long the tab bar takes to hide and to show (2.8.11), and on which curve. | The spring of 2.13.14. A choice | GA §4, Still open |
| G82 | The scroll edge effect: the live heights of the navigation bar (2.18.13), of the bottom toolbar (2.18.16) and of the tab bar with an accessory, also when it is minimized (2.18.15); whether a search bar ever stands in a bottom toolbar, where it alone would count as the bar (2.18.10b). | The bars as the app lays them out; no search bar in a toolbar | SE §2.3, §2.6, Open; EO §3, Open |
| G83 | Whether words and icons inside a glass button, and the words of a tab, count as floating elements (2.18.2, 2.18.12, 2.18.15). | They do: σ 18, i 0 | SE §2.5, Open; EO, Open |
| G84 | The large title: whether a stock page always takes it in as content (2.18.14); the bar of iOS 26 has a helper that puts it into the scroll view, whose conditions were not read through. Any title: whether it has a shadow, a plate or a filter of its own besides the blur of its change (2.18.26); searched by name only. | It does, so it fades like a row; it has none | SE §2.4, §5.2, Open; TP |
| G85 | The scroll edge effect: the dimming picture at alpha .01 (2.18.1), the factor by which the finger's speed counts in 2.18.19; over which area l is taken, how often (2.18.8), and which of veil and shade holds at first if l lies between the two limits. | The picture is left out. Choices: the speed counts as it is; l is the mean over the bar's rectangle, read ten times a second; at first the veil | SE §1.2, §3.3, Open |
| G86 | The edge of the clear lens: how far the captured picture reaches beyond the lens (2.3.24); whether a stretch acts on all of it as a plain scale (2.3.30); equal ramp ends on the graphics chip (2.3.26); what the ovalization .5 of 2.3.27 does to the bend of the words. Nothing of it was seen on a screen. | m/19 on every side, at most 3.5 % of the split; a plain scale; 0 inside the outline; the bend follows the lens's own outline, a choice | LE Open |
| G87 | The light under a finger: that nothing limits it before the mix (2.11.10) was read in the code and not seen on a screen; whether the target stores values above 1 between the two lights; the headroom of a live button; the format in which a bar's brightness is measured. | No limit; stored without a cut until the end; headroom 1; encoded | FL §1, §2, Open |
| G88 | The title of a navigation bar: where a long one is cut and with which sign, and how much tighter the letters of the large one may be set (2.14.9g); which of .45 and .7 is coming in, and whether Reduce Motion changes the small title's move (2.14.11); the order of 2.14.9f in numbers; a margin set by the scene (2.14.9e). | "…" at the end, no tighter letters; .45 coming in; under Reduce Motion the same without bounce; the order as written; margin 16 or 20. The cut, the letters and Reduce Motion are choices | TP §2, §3, §5, Open |
| G89 | The time and curve of the page's way back, with which the gray of a chosen list row fades (2.19.9). | In step with whatever way back is built | PR Open |
| G90 | A gray button pressed on glass: whether its fill stays vibrant or turns flat (2.19.14). | Flat, as the code hands it over | PR §4, Open |
| G91 | Whether a menu row with a submenu opens after .5 s or .1 s on a phone (2.19.13). | .5 s, a choice | PR Open |
| G92 | The gray shape of a menu: its colour, fading and gliding (2.19.1, 2.19.5, 2.19.8) were read once, in the code; only its shape was also run. | As read | PR Open |
| G93 | Without glass: whether an animation that the app puts around a SwiftUI button reaches its dimming; list rows that hold a button; haptics of list rows and buttons, what a scroll does to a pressed button or pill, what a finger off all pills does, and the curves of the system button's .47 s and the pill's .1 s, none of them read (2.19.6 to 2.19.10). | At once; the row as any other. Choices: no haptic; a scroll, and a finger off all pills, let go as in 2.19.6; both curves the default ease | PR §1, §3, Open |
| G94 | The lights of glass that holds things. A surface can carry a flag that ends the search for what lies below (D of 2.11.10); who sets it was not read. A slider, a segmented control and a switch have their own say when a gesture begins; whether they hold back the light of the glass they lie on was not followed (2.19.15). | D is all that lies below. Choice: they do not hold it back | SL 3, Open |

G1, G3, G5, G7, G13, G16, G18 to G21, G27 to G36, G38, G40, G41, G43 to G54, G56 to G71, G73 and G75 to G94 need a read on a live reference device or a new static trace. G2, G4, G8 and G17 can be narrowed from recordings once there is a candidate value. G9 needs the tab seed's field values from the owner of that proof. (GV:520) G72 needs a decision, G74 a measurement of our own.

## The control and its touch (S41 to S61)

These rows of the control source are open as a whole. Where one of them recorded something a law here uses, the law cites it. The source lists the next technique for each (CM:228-250).

| Cell | What is open | In force until then | Source |
| --- | --- | --- | --- |
| S41 | Which options and membership a live button selects. Family, flexibility and tint are read (2.12.2). A press changes none of the values of regular and clear glass (2.11.20) | Regular; the pressed look is the body, the lights and a small change of the words | CM:190, 230; IG §7; GB §1, §3 |
| S42 | The live size of the material (as G7) | 48 for a control | CM:191, 231 |
| S43 | The live luminance and its history (as G3) | None | CM:192, 232 |
| S44 | Which optical values animate when a configuration changes, between which ends. For a press on regular or clear glass: none (2.11.20) | 2.6.18 where a value does change | CM:193, 233; IG §7 |
| S45 | The start value and velocity of those animations when interrupted | Value kept, no optical velocity | CM:194, 234 |
| S46 | The clock and the delay with which a press reaches the material | One monotonic clock; no added delay | CM:195, 235 |
| S47, S48 | What the renderer does when two knots of an edge or blur ramp are equal | No epsilon and no step is invented; equal knots are not built | CM:196-197, 236-237 |
| S49 to S51 | The live contour, its transform and its clip and antialiasing route | Main's outline path and its antialiasing | CM:198-200, 238-240 |
| S52 to S54 | How the background is stored, sampled and scaled | Main's recording at resolution 1 to 0.5 | CM:201-203, 241-243 |
| S55 to S57 | Answered for a button: which lights, their mask and their centre are 2.11.7 to 2.11.16. The soft edge too: 2.11.7 | 2.11.7 to 2.11.16 | CM:204-206, 244-246; IG §1 to §3; FL §3 |
| S58 to S60 | Answered for a button: colour and blend are 2.11.10, with no texture. Left: what remains of G34 and G87, and the prepared image and its destination in the renderer | The adapters of [08-press.md](08-press.md) | CM:207-209, 247-249; IG §2 |
| S61 | A comparison of the drawn result with public footage | None has been made | CM:210, 250 |

## Inputs with no known live value

The settings and device rows are in [00-shared.md](00-shared.md). These are the other rows of the branch table that stay open.

| Input | Default in force | What settles it |
| --- | --- | --- |
| BR32 Options word O (exclusion bits 2/3/4/12/13/16/18/19) | initial ordinary 16384 (\| 2 with SolariumUseDisplayAngle), before group modifiers | final options after group modifiers and interaction invariance at 16384 (S41; RA-V29 covers {0, 2^24} only) |
| BR34 Configuration adaptivity bit 0 | unknown | static read of the configuration default and constructor adaptive value |
| BR35 Host type | app-hosted | app-hosted direct-caller witness (RA011) |
| BR38 Resolved flags F[6] (shadow amount/blur) and F[22] (radius) | clear | producer unrecovered (G01); trace with S41 inputs |
| BR39 Resolved flags F[1]/F[2] pairing ((F&6)==2) | F[1] set, F[2] clear (V0, and an ordinary surface in an active window) | a writer of the elevation trait other than a sheet that dims (2.17.33); the live activity value (G18) |
| BR46 S38 configuration update animated versus direct | appears to be direct; for regular and clear glass a press leaves nothing to animate (2.11.20) | static highlight → configuration writer trace (S41) and our own captures |
| BR47 Configuration delivery timing | unknown | our own side-by-side captures (S44/S46 live joins) |
| BR51 Current-state presence and global enable | unknown | static action construction → AnimationBox trace (S44/S45) |
| BR52 Interaction byte in configuration equality | runtime input | configuration delta beyond interactionState (highlight → configuration writer) and primary regular family × interaction byte → Parameters → eleven keys (S41/S44) |
| BR54 Alternate seed: p[1] and not (F[1] and not F[2]) | common | as BR39 |
| BR58 Late regular override: (F&6)==2 | return post-common | as BR39 |
| BR60 External adaptation producer | unknown | our own captures (S43) |
| BR69 Degenerate ramp domain | unknown whether reached | S47 next technique 4 |
| BR70 Analytic versus cached/generic mask route | unknown | S51 join after S50 root composition |
| BR71 Mask/texture storage route | unknown | S52 join (actual prepared texture route, effective depth and native upload) |
| BR72 Sampler governance | unknown | S53 join (dedicated AIR pair to the final sampler; no generic bind_image substitution) |
| BR84 Glow channel decomposition | false at callback entry | callback-body execution and point transition/tick (S57) |
| BR89 Prepared image slot | unknown | S58 joins after S59 topology |
| BR91 Parent attachment lending | unknown | E-D03 rungs |
| BR97 Resolved flag F[25]: tint distances | clear | producer unrecovered (G01); trace with S41 inputs |
| BR98 Resolved flag F[7] with tint substrate | substrate absent (caLayer); F[7] unknown | producer unrecovered (G01); trace with S41 inputs |
| BR99 Luminance tracking admission (flag 12) | unknown (luminance kind unbound) | bind luminance kind from the ordinary configuration (S41/S43) |
| BR101 Background flag B[21]: clamp keys | clear (V0 B=0) | background flags B are supplied at the presentation boundary; bind their producer (S41) |
| BR102 Configuration contentEffect selector c (content exclusion 0x100) | unknown | bind c from the ordinary factory (S41) |
| BR104 Adaptation other-base selection: pAdapt[1] and (F&6)!=2 | common | as BR39 |
| BR110 Background setter transition kind | runtime input | map insertion/removal only if lifecycle animation is selected |
| BR114 CA frame snapping | unknown | bind the snapping flag on the selected animation (S44) |
| BR115 Backdrop luminance sample domain | runtime input | trace the protected-luma route if NaN is reachable on the selected path |
| BR136 Contour mode | unknown (selected mode) | bind the selected contour mode with S49/S51 |
| BR138 Mip allocation path | unknown | S54 join |
| BR139 Destination format source | unknown | S52/S60 joins |
| BR141 Auxiliary-mask flag | unknown | bind the live flag (S56) |
| BR142 Single-filter reduction eligibility | unknown | S58 route eligibility join |
