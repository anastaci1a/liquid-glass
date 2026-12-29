# Conflicts between the sources

Rule used: the later approved source wins (FS and GV were frozen on 2026-12-24, CM was last edited on 2026-11-18); where neither is clearly later, the value is open and goes to LEAD. CM, GV, FS and line numbers as in model/README.md.

## A. Different values, decided

| # | What | One source | The other | In the model | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | Alpha of the black shadow fill, light appearance | CM:624, 630 (the shadow built on a branch): .20, at opacity .5 a peak of .10. CM marks it "conditional, not an observed default" | GV:180 and CM:177 (S28): .12, peak .06 | .12 (2.1.9). With a known brightness behind the glass .18 to .30 (2.1.19) | GV is later, and CM's own fixture row agrees with it. .20 is what 2.1.19 gives at a brightness of about .86, which no source says a button has. **In force: .12 in light appearance; the approved but unmerged shadow uses .20 and changes to .12 before it lands** (LEAD decision of 2026-12-25 (one-model-questions-1225), a choice and not a recovered fact) |
| 2 | Which case is "the default" of the flag pair F[1]/F[2], the automatic frost, the content effect and the layer mask | CM: some of these are listed as defaults because the evaluated control had them | GV:41, 171, 517: they are values of that one evaluated control; no default is recorded | The values stay in force, tagged "settled law, input open" (G11, G18, G20). The flag pair has since been read for an ordinary surface: it is the same (ED, G18) | GV is later and is a correction of the status, not of a number |
| 3 | Damping and response of a menu that grows from its button | GV:351 (2.6.10): 1 / 0.4 s, kick 0.8 / 0.35 s, settle 0.8 / 0.5 s | FS §3.2: the springs listed there, with speed 0.7 | FS for the popup (10); GV's row stays in 09 for other matched shapes | Both approved on the same day, but FS is the specific source for this motion and has a tested twin. They were read from different builds, so neither corrects the other |
| 4 | Reduce Motion for the popup | GV:347 (2.6.6): scale 1, blur 0; GV:351: content 1 / 0.15 s | FS:57 (2.13): a separate crossfade route, its springs unknown (§16 G25) | FS for the popup, GV for glass that appears by itself | As item 3 |
| 5 | Glass values of a menu while it grows | FS §11.1: one mixed material over the union, values left to the glass model | GV:132 (1.5.4), 2.6.15: the recipe evaluated at the growing size | Both: FS says there is one material, GV says which values it has | They answer different questions |
| 6 | Edge highlight | CM:444 (D-highlight-normal): the app's constants stay, only the direction changes | GV:182 (2.1.11): recorded amount, curvature, spread and colours | 2.1.11 is settled as parameters. How they become light was read on 2026-12-28 (2.1.11a to 2.1.11g). The app's reflection stays only until the highlight step is built | GV is later for the parameters; for the drawing it says nothing, so CM's approved choice held until the reading |

## B. Not decided by the rule: LEAD chose

Each is a LEAD decision of 2026-12-25 (one-model-questions-1225), a choice and not a recovered fact.

| # | What | Value 1 | Value 2 | Decision |
| --- | --- | --- | --- | --- |
| 7 | Dimming under clear glass over bright content | 0.35 (GV:257, the design guideline) | 0.30 (GV:258, the example on the API page) | 0.35, the design guideline, over 0.30. Clear glass is offered, at its own step. Both numbers are published and neither is later; which one the system uses stays unknown (G2) |
| 8 | Values for elements that are not plain buttons (thumb, selection lens, panels, fields) | CM:447-450 and 634-642: every element takes the button's values, because its own were not recovered | GV §2.3, §2.4: recorded values for control, slider, loupe and derived families | Every element keeps the regular button's recipe until its own glass step. GV gives the numbers but does not say which Localica element takes them |

## C. A source that corrects itself

| # | What | Superseded | In the model |
| --- | --- | --- | --- |
| 9 | Blur radius fitted at twice the scale | 5.166041 (CM:412, a shorthand) | 5.16559357624602 dp, same line |
| 10 | Alignment of the glow mask | 16, a supplied value (CM:205) | 32/32, the correction in the same row |
| 11 | End times of the popup | FS §3.4 gives 95 and 104 frames (1583 and 1733 ms) without naming the case | They are for the case "circle" and are now labelled so. §9.4 has every case: Open 1400 ms for the picker, Close 1750 ms for the fixture |
| 12 | Largest offset of the stranded kick | FS:526 and §10.3: "at most 10 pt at rest, 15.4 pt in transit", without naming the case | These are the case "fixture". The stock placements reach 7.831 to 8.403 pt at rest and 12.060 to 12.940 pt in transit (twin 5) |
| 13 | Settling bounds in §9.4 | 0.044 pt (Open) and 0.647 pt (Close), stated for six cases "at 60 Hz" | Unchanged, valid at 60 Hz only. The blind review of FS measured 0.714 pt for the picker at 120 Hz; that figure is not in FS and is not in the model |

## D. The readings of 2026-12-28 and 2026-12-29

ED, PL, TL, IG, GB, TY, SW, OP, GP, GA, SE, TP, LE, FL and EO as in model/README.md. Both sides stand; neither is smoothed over.

| # | What | One side | The other | In the model |
| --- | --- | --- | --- | --- |
| 14 | How much darker than its glass the gray pill of an alert is, light appearance | PL, by the reading: 0.12, 31 levels of 255 | PL, in the reference pictures: about 17 levels, closer to the flat fill of 2.9.10; where the pictures were made is unknown | 2.9.2 as read, its amount open (G27) |
| 15 | The highlight with Button Shapes on | GV:203, 239 (2.1.22, 2.2.14): the highlight stays, with spread π, amount 0.2 in light, other colours and opacities | ED: a white stroke one pixel wide, with the key's opacity, replaces it | Both: 2.1.22 and 2.2.14 are what the recipe writes, 2.1.11f what the layer draws. Whether the other values of the recipe show anywhere is not known |
| 16 | How a pressed button is lifted | CM:301-304, 467: the lift is a spring of its own, .625/.27 down and .7/.5 up, with a hang time; chosen for the app | IG §1: the lift is part of the body scale, on the body's springs, with no hang time | IG for a button (2.11.2 to 2.11.4). CM's values are the lens's and stay for it alone. IG is later and read the button's own path |
| 17 | How a held body follows the finger | CM:469: FP-FingerStrain, .05 · (dx² − dy²) clamped to −.22 … .12, and FP-FingerDrift, (sat(point) − .5) · size · max(0, liftScale − 1); choices | IG §1 and E2 F02: a pull from the finger's travel | The pull, 2.11.5. The two choices are dropped |
| 18 | Dodge level of the local light when nothing is known about the brightness behind it | CM:504 (GG-BackdropLuma): always from the brightness, "no .45 fallback" | IG §2: a fallback exists, dark .85 and light .45; which case a live button is in was not read | Both cases exist (FL §1): a button in the content of a page has no brightness and takes the fallback, glass in a bar takes the brightness of the scroll edge effect (2.11.11). GG-BackdropLuma is not in force |
| 19 | Movement limit of large glass | IG §1: at most 10, and 5 for large | E2 P06: from 120 on, the blend by size covers named fields only, and the movement limit is not among them, so it stays 10; by the older size reading the other movement fields keep the values of the small preset, and the 5 belongs to a separate large one | Both; 10 in force (G41) |
| 20 | Where the lift of 16 comes from | CM:155: supplied for the comparison, "not an inferred universal preset" | IG §1: the system's own value below 120, less above | 16 below 120, settled (S06), and the table "By size" in 08 |
| 21 | The pill of a bottom toolbar on a phone | The model until now (G36, a point IG left open): the pill of the navigation bar, 44 high | GB §2: a pill of its own, 48 high, with its own paddings | GB (2.13.2). The other was an assumption, not a reading. Whether it answers a finger stays open (G36) |
| 22 | A glass button with the system's glass switch off | GV:108, 372 and CM S02: gray, both kinds | GB §1: the plain kind gray, the prominent kind the filled button | GB (2.7.2): it is later and read each kind. That no glass is drawn is common to both |
| 23 | What a press changes in a button | IG §7, as S41 had it: the body, the lights and nothing else | GB §3: the words of the plain and clear kinds change colour a little too | Both: IG speaks of the glass, whose values stay (2.11.20); the words are in 13-buttons |
| 24 | Eight line heights of text styles (page / system) | Apple's public typography page: Title 1 xL 37, xxL 39, AX4 62; Headline AX4 56; Subheadline xxxL 28, AX2 37; Caption 1 AX1 28; Caption 2 AX2 30 | TY §1, the system's own table: 36, 38, 61; 51; 26, 36; 27; 29 | TY (14-text): it is what the system holds. Headline 51 looks like a slip, since Body has 56 at the same size. All sizes, weights and line heights at Large agree; Caption 2 at xxL, AX1, AX3 and AX5 was not compared |
| 25 | Line height of a button's words | GB §2: about 18 and 20.3, the usual ones, not read | TY §1, §4: the short styles, 18 and 20 | TY's line heights. They give 28, 34 and 50; the mark of these heights stays as GB has it |
| 26 | A light under the finger on the thumbs and on the lens of the tab bar | CM:512, 513: slider, switch and selectors carry the touch glow in their lens bounds, a choice. Apple's talk (WWDC25, session 219): glass responds "by instantly flexing and energizing with light" | SW §5: the two lights are shown only in the flex mode that starts from touch, which the lens never asks for | SW (2.16.4). The talk speaks of glass in general; the light of the platter round the tab lens stays (2.11.7) |
| 27 | Whether anything writes the elevation of a surface | ED §1, G18: the default leaves F[2] clear; a later writer was not found | OP §5: a sheet that dims writes 0 on everything below it | Both: the default holds, except below such a sheet (2.17.33) |
| 28 | What elevation 0 does to regular glass | OP §5: it loses its bright edge "and its helpers run" | GV:153 (2.0.3a): after the primary regular recipe no helper runs, whatever the flags. GV:213 (2.1.26): with F[2] set another seed is taken, with another blur and fill and no shadow. For clear glass 2.2.16d agrees with OP | GV, for regular glass: GP §6 followed the live route. The other seed is taken, the edge is lost and no helper runs, so OP is wrong on the helpers, and so was the choice built until now, that only the edge is lost (2.17.33). Clear glass was not read again: 2.2.16d (G67) |
| 29 | Damping of an action sheet or popover as it shrinks | CM:348, GV:351 (2.6.10): shrinking content .9 | OP §3: .8/.3 both ways | OP for these two (2.17.25): it read their own path. 2.6.10 stays as recorded |
| 30 | Glass on glass | Apple's pages (1.4.14): avoided, one floating layer | OP §4: no general ban; the buttons in a sheet's bar have glass of their own, whatever they stand on | Both: the first is advice for apps, the second what the system does (2.17.32) |
| 31 | How a sheet becomes opaque | Apple's talk (WWDC25, session 356): dragged up it becomes "more opaque and gently growing in size"; 1.5.5 | OP §2: the growing is the scale of 2.17.12; the opacity is an exchange at L = .5, not a value that slides with the finger | OP (2.17.11). How the exchange looks: item 34 |
| 32 | The track of a slider past its end | SW §4, the values as written: length W + .73 e, shift .77 e | SW Open, what it would build: outer end at e, far end moved by .27 e. The length is the same, the middle moves by .635 e | The values stand in 2.16.12; the second is built until it is known where they act from (G58) |
| 33 | An action sheet | The model until now (G38, a point IG left open): as the alert | OP §3: with a source a popover, only without one an alert | OP (2.17.21). The other was an assumption, not a reading |
| 34 | Glass and solid of a sheet during the exchange | OP Open, what it would build, and the model until now (G60): the solid one fades in over the glass, and out the same way | GP §1: the solid colour lies below the glass and fades; the glass does not fade, it is taken away or put in in one step | GP (2.17.11). The other was advice for what had not been followed |
| 35 | The switch when a touch is cancelled or leaves it | SW §2: leaving ends the press, with no word of a flip; a cancel flips, but without a second check, so its advice was not to flip, and the model built that (G55) | GP §2: both flip it, unless a drag already did | GP (2.16.7): it read both paths. SW was right on the cancel, its advice was not |
| 36 | Width and place of an action sheet at its source | OP §3: it covers its button. The model until now (G68), a choice: 320 wide, centred on the button, inside the page margin | GP §5: 240 wide, at the side with the largest visible area, pushed inside the safe area less 10; it may cover the button | GP (2.17.24, 2.17.24a). The width and the centring were assumptions, and "covers" said too much |
| 37 | What drives a piece of glass that materializes | GV:343 (2.6.2, from E5 A06): five channels, opacity, blur, appearance scale, scale pulse and translation kick; whether anything optical changes was not recorded (GV:353), and the model built "only those three" (G6) | GA §1, §2: every number of the glass, and of the five channels the first three; pulse and kick run only in a matched change. Opacity and blur never touch the glass | GA (2.6.2, 2.6.8a, 2.6.12). The five are the channels of the modifier; GA read when each of them runs |
| 38 | "Style 2" of the tab bar's scroll edge effect | ED §2 and the model until now (G31): pocket style 2, taken as a look that was not known | SE §2.5, addresses: the number is the kind of the element, 2 for a bar; the look is the soft one, as under every bar | SE (2.8.9, 2.18.20) |
| 39 | The large title as it leaves | The model until now (14-text): cut off under the bar | SE §2.4: the page can take it in as content, and it then fades like a row; that a stock page always does was not read | SE, with its mark (2.18.14, G84). The switch of 2.14.10 speaks of the height that is left, not of the edge (item 41) |
| 40 | Glass that UIKit sets or removes while an animation runs | GP §1: the glass of a sheet is there or gone in one step, although the exchange runs inside the animation (2.17.11) | GA §4: glass set or removed inside a view animation is mixed, if the caller passes a flag | Both: GP followed the path of the sheet, GA the general one, and which callers pass the flag is not known (G77). A sheet stays as GP has it |
| 41 | Change-over between the large and the small title | TY §4: progress = (visible height − 14)/(full height − 14), switch below 0.05, at Large after 36.1 of scrolling; both opacities in 0.2 s, no spring | TP §5: switch when nothing of the height is left, after 52; the small title comes on a spring, out of a blur and from below | TP (2.14.10, 2.14.11). iOS 26 has two programs for the bar; TY read the older one, which the new look does not run. The room (2.14.9) and the pull (2.14.12) serve both and stay |
| 42 | A limit of the touch light before it is mixed | IG §2 and CM:507: the light is limited to −.75 to 1, and the model had it as settled | FL §2: the limit is in the shader, but runs only if asked for, and the light does not ask | FL (2.11.10): it followed the switch. Read in the code, not seen on a screen (G87) |
| 43 | What the split of colours at the edge of the clear lens works on | GV:281: its numbers stand in the tuple of the content lens (2.3.12) | LE §1: the picture behind the lens, already bent; the lens's own content lies above it and is not split | LE (2.3.22). GV has the numbers, not the picture that they act on |
| 44 | A profile of height 0 | CM:106: outside the law | LE §1, the program run with numbers: the whole amount everywhere in a lens whose inset lies deeper than its middle | LE (02-refraction, 2.3.24). CM left the case out, it did not read it differently |
| 45 | The mask of the local light | CM:502 (GG-DiskBlur): a disc whose blur was reckoned by fixed steps, with σ and shape not known | FL §3: the shadow of a round layer, σ equal to its radius, .393 in the middle and .27 at the radius | FL (2.11.7) |
| 46 | The brightness that sets the level of the light | CM:504, 505: a linear luminance of what is behind any button | FL §1: only in a bar, a weighted mean of encoded values; a tint counts encoded too | FL (2.11.11) |
| 47 | The bend of the content of the lens | TL §2 and the model until now: 0 → −17.5, "the −0.25 m of 2.3.12 at m = 70" | LE §3: height 11.2 and −17.5 on all three lenses, also on the thumbs, whose m is 37 to 39 | LE (2.3.27): two fixed numbers. −0.25 m fits at 70 only, and the height is not the 0.2 m of 2.3.12 there either. What the pair in 2.3.12 is used for was not read |

## E. Looks like a conflict and is not

| What | Why both are right |
| --- | --- |
| Colour matrix of CM's evaluated control against GV 2.1.5 and 2.1.6 | The matrix is those two rows multiplied out |
| Backdrop scale 0.25 (GV:171, CM:171) against 0.5 (CM:385, FS §11.2) | 0.25 is the recipe. 0.5 is the resolution of the app's own recording, whose blur is converted for it |
| Brightness spring 0.5 s against 0.6 s (GV:206, CM:194) | 0.6 s applies only if a named duration is absent. Both are in 2.1.24 |
| Brightness spring .5 s (2.1.24) against .6 s in a bar (2.18.8, 2.18.23) | The first is the glass that adapts by itself; the second belongs to the scroll edge effect and the bar above it |
| Fifth blur distance 96 against 9.6 (GV, CM:173) | Seed value and presented value |
| Shadow height 19.2 against 0; bleed blur 33.6 against 0 (GV:179, 181; CM:177, 178) | Before and after the normalization that applies at M ≤ 64 |
| Shadow radius 24, blur 40 against support 48 (GV:179, CM:624) | 48 is the shift of 8 plus the blur of 40 |
| Deceleration 0.996 against 0.9954 (GV:351, CM) | The first is for the shape, the second for the content |
| Blur 10 of a piece that comes (2.6.3) against the blur of its glass (2.6.12) | The first is on the words and the icon, the second on what lies behind the glass |
| A mark at rest that is not glass (2.8.7) against the selection lens (1.4.9) | The lens is there only while the mark is lifted |
| Glass at rest drawn by the regular recipe against a pill that is only a fill (2.9.2) | The pill lies on the alert's glass; it has none of its own (1.4.14) |
| Apple's talk (WWDC25, session 219) says the lens "moves in tandem with your interaction"; TL reads a spring (2.10.5) | The spring is short, .85/.2; the talk gives no number |
| A switched-off accent pill turns gray (2.9.5); a switched-off prominent glass button keeps a faint gray made from its tint (2.12.10) | Two controls: the first is a fill on the alert's glass, the second is glass |
| The touched icon in a pill dims by .2 or .4 (2.11.19); the words of a pressed button by the table in 13-buttons | Two controls: an icon inside a shared pill, and a button with its own glass |
| A bottom toolbar item of 44 in the checks of the popup (10) against 48 (2.13.2) | The 44 is an input of the twin, from another build; no number is carried between them |
| A scale of 1.2 as an alert comes (2.17.2) against the 1.2 of materialize (2.6.4) | Two paths: the first is the whole alert, without a cap; the second is one piece of glass with its words, capped at 16 points |
| .8/.3 for a popover (2.17.25) against the menu's springs in 10 | Two morphs; the menu's has two bodies |
| .625/.27 for the lift of a thumb (2.16.3) against 1/.25 for the tab bar's mark (2.10.2) | One lens in two sizes |
| Margin of 16 for a navigation bar up to 402 wide (2.14.9e) against 20 for a page wider than 320 (2.14.13) | Two rules, one for the bar and its titles, one for the text of a page or list |
| Blur 2 on the thumbs (2.3.1) and a sharp outline (2.3.26) | The weight of the blur is taken after the bend, which looks deep inside at the outline |
| Distance between red and blue at the edge of the clear lens: 4.54, 4.42 and 8.45 at the top (11-families) against 2.27, 2.21 and 4.23 in LE §1 | The table of LE has half of what its own law, samples and weights give; its steps of 1.8 on the tab mark fit the law. The model computes from the law |
| A slider that follows the finger at once against (W − 37)/W of its travel (2.16.10) | The value follows the finger over W; the thumb has only W − 37 to go |
| 428 checks of the twin with 4 notes | All four notes are about the fixture, which no stock app shows |

App code cited by FS and GV was read at 9dee2270. The "On main" tables were made anew at c28744cf; differences there are changes in the app, not conflicts.
