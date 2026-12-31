# Appearing and disappearing

How a piece of glass comes and goes, joins another, or changes shape. The popup that grows from a button is in [10-popup.md](10-popup.md); where both speak about popup motion, that file wins. An alert, a sheet, an action sheet and a popover: [15-sheets-and-alerts.md](15-sheets-and-alerts.md).

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Materialize and dematerialize (2.6) | A different law: scale .82 and a linear face, `ui/GlassPresence.kt:11, 24-25` | Everything in "In short" below |
| Container and union rules (2.7) | No general one; joins are drawn by the morph, `ui/GlassMorph.kt` | All of it |
| Reduced motion | Yes, one switch: `ui/InterfaceMotion.kt:86-89` | nothing |

## In short: a piece of glass comes and goes

p runs from 0, no glass, to 1, the full glass of its recipe at its size. The numbers at p = 1 are those of the ordinary rows.

| What | How |
| --- | --- |
| Grows from nothing, each number · p | Bending, inner and outer (height, amount, and the opacity of the outer), blur of the backdrop (radius, opacity), face (opacity, black, fill), shadow, bleed (height, amount, blur, black), edge light (opacity only), tint |
| Runs from 1 to its value instead | Resolution of the backdrop (1 → .25), white of the face, saturation of shadow and bleed |
| Does not move | Offset of the shadow; height, curvature and amount of the edge light. The glass as a whole is never faded or masked |
| Words and icon alone | Opacity 0 → 1, blur 10 → 0 |
| Words and glass together | Scale 1.2 → 1 as it comes, at most 16 points larger than at rest; 1 throughout as it goes |
| Spring | One for all of it, .5 s, bounce 0, both ways |
| Interrupted | The same spring starts anew toward the other end, from the value and the speed of that moment |
| Not part of it | Pulse and kick; they belong to a change from one piece into another |
| Reduce Motion | No scale and no blur of the words |

(settled; open: whether the glass takes the scale, G78, and whether a piece that returns counts as the same one, 2.6.5a. Rows 2.6.2 to 2.6.8a and 2.6.12) A view of UIKit outside a bar changes its glass alone, on the clock of the caller: 2.6.12a. The navigation bar and the toolbar, with their own clocks: 2.13.14 to 2.13.14g. The tab bar: 2.8.11. As one page follows another: [17-pages.md](17-pages.md).

## Laws

**Appear and disappear.** The public transition types are matched geometry (the default inside a container's spacing), materialize, and identity (P, W8 q2–q4; W7 q6, q7; E5 :47). Outside a container, a glass effect that is set or removed materializes (P, W13 q6). [GV:338] An alert and a sheet do not: they come whole, by scale and opacity or by position (2.17.2, 2.17.16).

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.6.1 | Materialize is not a fade: the material appears "by gradually modulating the light bending and lensing"; "the system applies more than opacity changes". | settled | GV:342; W12 q2; W7 q7 |
| 2.6.2 | Materialization drives, on one spring: every number of the glass and its tint (2.6.12), the opacity and the blur of the content, and the appearance scale. Of the five channels that a glass transition has, the last two, scale pulse and translation kick, belong to a matched change alone (2.6.8a; CONFLICTS.md, item 37). | settled | GV:343; E5 :95 (A06); GA §2 |
| 2.6.3 | Insertion: opacity starts at 0; blur starts at the appearance setting, radius 10; scale starts at the pending progress if present, otherwise 1. Removal: opacity from 1, blur from 0, scale progress to the pending value or 0. A scale progress of 1 is the scale 1.2, of 0 the scale 1 (2.6.4): without a pending value a piece shrinks into place as it comes and keeps its size as it goes. Opacity and blur act on the content (words, icon) alone; this blur is not that of the backdrop, and the glass is never faded. | settled | GV:344; E5 :97 (A01), :25 (P07); GA §2 |
| 2.6.4 | Appearance scale: 1.2 for materialize, 0.2 for a matched appearance; with a cap on growth: for a dimension L > 0 and s > 1, sCap = min((L + 16)/L, s), otherwise sCap = s; the output scale is 1 + t (sCap − 1) with t the progress. The cap limits the total growth of a dimension to 16 points at t = 1 only: t is not clamped, so a spring that overshoots exceeds it (a 200-point dimension gets 1.08 at t = 1 and 1.12 at t = 1.5), and shrinking (s < 1, the matched appearance's 0.2) is not capped. | settled | GV:345; E5 :25, :26, :101–:105 (A02); T8 |
| 2.6.4a | Order, from the inside: opacity, blur, scale, pulse, kick, each about the centre of the piece and in its own coordinates. The scale acts on the content and on the glass, which takes its place from the content's bounds. | settled; that the glass takes the scale is inferred, open (G78) | GA §2 |
| 2.6.5 | Transition spring arguments: duration 0.5 s, bounce 0.3. With materialize or Reduce Motion the spring keeps its duration with bounce 0 and blend duration 0. When a piece materializes, content and glass run on the same one, both ways. The navigation bar and the toolbar have springs and waits of their own, and the toolbar keeps its bounce also when a piece materializes: 2.13.14 to 2.13.14g. Own numbers for 2.6.7 and 2.6.8 were read for the navigation bar alone (2.13.14c). | settled | GV:346; E5 :23 (P01), :109 (A05, D05); GA §3 |
| 2.6.5a | Interrupted: the same spring starts anew toward the other end, from the value and the speed of that moment. It is not the old curve played backward. | settled; that a piece that returns counts as the same one: settled law, input open | GA §3 |
| 2.6.6 | Reduce Motion: scale 1 and blur 0, point caps retained. An accessibility cross-fade preference routes to the materialization helper. | settled | GV:347; E5 :97, :107 (C04) |
| 2.6.6a | Which of the two: a piece materializes if it finds no partner, has no matched geometry, or cross-fade is preferred; otherwise it is matched. | settled; which partner it gets open (G80) | GA §2 |
| 2.6.7 | Scale pulse: maximum scale (1.2, 1.2) with the 16-point cap; springs as duration / bounce: up 0.35 s / 0.6; down-height 0.5 s / 0.5 after 0.135 s; down-width 0.5 s / 0.6 after 0.17 s; transition blur radius 10 on spring 0.5 s / 0.3. When it runs: 2.6.8a. | settled | GV:348; E5 :27–:31 (P09–P17) |
| 2.6.8 | Translation kick (duration / bounce): offset spring 0.3 s / 0 after 0.06 s; return 0.6 s / 0.2 after 0.18 s; factor 6. When it runs: 2.6.8a. | settled | GV:349; E5 :32, :33 (P18–P22) |
| 2.6.8a | Pulse and kick run when a piece arrives from a partner; the pulse alone for a piece matched both as it comes and as it goes. Neither runs when a piece materializes, with Reduce Motion, or outside a glass animation. | settled; what the blur of the pulse acts on open (G79) | GA §2 |
| 2.6.9 | Container delay: 0.1 + min(0.2, 0.4 r) s, r = offset / container size; at most 0.3 s; "not a universal materialization delay". | settled | GV:350; E5 :24, :117; T7 |
| 2.6.10 | Matched geometry (morph), springs as damping / response: six channels 1 / 0.4 s; kick 0.8 / 0.35 s; settle 0.8 / 0.5 s; smoothing 0.4; deceleration 0.996. Liquid morph content 0.8 / 0.3 s, deceleration 0.9954; shrink damping 0.9; Reduce Motion content 1 / 0.15 s; second step delayed by 0.1 × content response. The content spring and the second step are those of an action sheet and a popover (2.17.25), which have no kick; the menu does not use them. | settled | GV:351; E5 :59, :61, :73 (M01, M02, M04, M05, M07); OP §3 |
| 2.6.11 | Default container spacing when none is given: the minimum of two globals, both 8.0 statically. A candidate that would not reuse a shape can be rejected at area ratios of 3 or more. | settled | GV:352; E5 :85 (A03, C01), :89 |
| 2.6.11a | **How two outlines of a container flow together.** d1, d2 are the distances to the two outlines, n1, n2 their directions, s the spacing. k = s · clamp(.5 − .5 n1·n2, 0, 1), h = clamp(.5 + .5 (d2 − d1)/k, 0, 1), d = d2 + (d1 − d2) h − k h (1 − h). Two flat sides that face each other at the gap g < s: on the outline of either one d falls by (s − g)²/(4 s), for s = 8 by 2 at 0, .5 at 4, nothing from 8 on. The outline that shows, d = 0, moves out by (g − √(s (2 g − s)))/2 on each side: for s = 8 nothing at 8, .17 at 6, .5 at 5 and 2 at 4, where the two meet; below g = s/2 they are joined. With s = 0 the outlines are only laid together, and that is the default of a container in UIKit, whose spacing is not that of 2.6.11 | settled; the distances computed for flat sides, not seen running (G48) | PS |
| 2.6.12 | The glass itself. Every number of its record is mixed on its own in a straight line, start + (end − start) · p, from the "identity" glass, which draws nothing (p = 0), to the ordinary recipe at its size (p = 1); a group that the identity glass lacks counts as 0. From 0: height and amount of the bending, inner and outer, and the opacity of the outer; radius and opacity of the backdrop's blur; opacity, black and fill of the face; opacity, amount, height, blur, radius and fill of the shadow; amount, height, blur and black of the bleed; opacity of the edge light; the tint. From 1: scale of the backdrop, white of the face, saturation of shadow and bleed. Constant: the shadow's offset; height, curvature and amount of the edge light. The inner amount never rises above 0, so a spring that runs past the start does not bend the other way. The start values were read in light, at a short side of 22, where the opacity of the bleed is 0 throughout; for that opacity on larger glass (2.1.10), and for the white of shadow and bleed in dark, no start value is given: build from 0 and from 1, a choice. The opacity of the content in the record stays 1. Flags and extra layers are switched, not mixed, and count from the start of either direction; the update rate is not mixed. | settled; the colour of the fill read but not replayed; for a UIKit view the input open (2.6.12a) | GV:353; GA §1 |
| 2.6.12a | A UIKit view outside a bar, such as a floating button. Glass set or removed inside a view animation is mixed as in 2.6.12, on the clock of that animation; a reversal sends the running glass to the other end. Outside an animation it is there or gone at once. The glass alone: UIKit adds no opacity, blur or scale to the content. A change of pages is not such a change: glass over a page slides or fades with it (17-pages). | settled law, input open (a flag of the caller, G77) | GA §3, §4 |
| 2.6.13 | Group identity contains the variant id and the enabled bit, so two effects with different variants are never one group, and a variant change is a change of identity. | settled | GV:359; E5 :49, :81 (G05) |
| 2.6.14 | The complete admission switch on the variant id is outside the recorded proof. | open | GV:360; E5 C03; G5 |

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.6.17 | Adaptive (luminance) change: 0.5 s critically damped spring or 0.25 s cubic, both conditional (2.1.24). A configuration update is requested over 0.25 s only when its event and animation guards pass. | settled law, input open | GV:363; CM S38, S44 (line 193), S45 (line 194); G3, G5 |
| 2.6.18 | Tint can be animated "alongside any other glass properties". The recorded conditional law for a changed scalar on a retained basic-animation branch is a + q (b − a) with a cubic (0.42, 0, 0.58, 1) timing and a guarded request of 0.25 s; the record adds that a changed configuration does not imply changed optical keys. Which parameters of the record change between two tints, frosts or interaction states on a live surface, and whether this branch is the one taken, is not recorded. | settled law, input open | GV:364; W13 q4; CM S44 (line 193); E3 GAPS G09; G5 |

## Containers

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.7.1 | Identity: no effect, content unaffected. | settled | GV:371; W4 q2 |
| 2.7.2 | System glass switch off: no glass material is requested. A plain glass button is the gray button, a prominent one the filled button (CONFLICTS.md, item 22). How they look: 2.20.1, 2.20.7. | settled | GV:372; CM S02, line 100; GB §1 |
| 2.7.3 | Reduce Transparency is a flag branch of each recipe (blur 35 / 50, no refraction, the face and fill helper of 2.0.5a), not a separate flat material. Published: it "makes Liquid Glass frostier and obscures more of the content behind it". | settled | GV:373; 2.0.5, 2.0.5a; W12 q20 |
| 2.7.4 | The renderer's fallback blur radius 30 is used only on the fallback path. | settled | GV:374; E3 MATERIALS.md:170 |

## Further recorded values

What the control source adds to rows 2.6.3 to 2.6.11.

- Kick distance (2.6.8): the sequential mean of the offsets, divided by the factor 6; with no offsets it is zero. (settled, CM:338)
- Morph (2.6.10): the six base channels are independent content, x, y, width, height and transform. (settled, CM:345)
- Morph content (2.6.10): the same spring 0.8 / 0.3 s when tracking, target smoothing 0.4, impulse 0.016 s; smoothing and projection are on, unlike the pressed body (S11). (settled, CM:347)
- Shrinking content (2.6.10): only the damping of the ordinary spring becomes 0.9; its named copies are kept. (settled, CM:348) For an action sheet and a popover 0.8 was read both ways (CONFLICTS.md, item 29).
- The second delay (2.6.10) is 0.03 s with the normal content response. (settled, CM:349)
- A transfer to another element carries seven named fields and leaves the destination's ordinary impulse alone; it is not a copy of the whole record. (settled, CM:350)
- The two container globals of 2.6.11 can change at run time, and the spacing is not a threshold for joining shapes (settled, CM:326): they bulge below it and join at half of it (2.6.11a).
- Not known: how identities are matched and scheduled, beyond 2.6.6a, and whether speed and clock carry over from holding to opening. (open, CM:327, 351) The coordinates of pulse and kick, once open too (CM:339), are in 2.6.4a.

- On press-down the guard of 2.6.17 appears to fail, because an accepted touch clears the content-animation flag before the delayed configuration arrives; the change is then direct, not animated. The live path is not known. For regular and clear glass it does not matter: a press changes none of their values (2.11.20). (open; S38, CM:187, BR46, BR47)

- A tapped button that never showed its highlight keeps it until .12 s after touch down. (settled law, input open; S46, CM:195)

## Open here

How a change that keeps its identity is animated (G5); which callers of UIKit let their glass mix (G77); whether the glass takes the scale of 1.2 (G78); what the blur of the pulse acts on (G79); matching of identities, scheduling and continuity (above, G80); how the merging of neighbouring glass looks on a device (G48); what is left of the buttons of a bar as they come and go (G49; 2.13.13 to 2.13.15).
