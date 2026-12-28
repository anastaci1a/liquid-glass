# Appearing and disappearing

How a piece of glass comes and goes, joins another, or changes shape. The popup that grows from a button is in [10-popup.md](10-popup.md); where both speak about popup motion, that file wins. An alert, a sheet, an action sheet and a popover: [15-sheets-and-alerts.md](15-sheets-and-alerts.md).

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Materialize and dematerialize (2.6) | A different law: scale .82 and a linear face, `ui/GlassPresence.kt:11, 24-25` | The staged appearance |
| Container and union rules (2.7) | No general one; joins are drawn by the morph, `ui/GlassMorph.kt` | All of it |
| Reduced motion | Yes, one switch: `ui/InterfaceMotion.kt:86-89` | nothing |

## Laws

**Appear and disappear.** The public transition types are matched geometry (the default inside a container's spacing), materialize, and identity (P, W8 q2–q4; W7 q6, q7; E5 :47). Outside a container, a glass effect that is set or removed materializes (P, W13 q6). [GV:338] An alert and a sheet do not: they come whole, by scale and opacity or by position (2.17.2, 2.17.16).

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.6.1 | Materialize is not a fade: the material appears "by gradually modulating the light bending and lensing"; "the system applies more than opacity changes". | settled | GV:342; W12 q2; W7 q7 |
| 2.6.2 | Materialization consumes five channels: opacity, blur, appearance scale, scale pulse, translation kick. | settled | GV:343; E5 :95 (A06) |
| 2.6.3 | Insertion: opacity starts at 0; blur starts at the appearance setting, radius 10; scale starts at the pending progress if present, otherwise 1. Removal: opacity from 1, blur from 0, scale progress to the pending value or 0. | settled | GV:344; E5 :97 (A01), :25 (P07) |
| 2.6.4 | Appearance scale: 1.2 for materialize, 0.2 for a matched appearance; with a cap on growth: for a dimension L > 0 and s > 1, sCap = min((L + 16)/L, s), otherwise sCap = s; the output scale is 1 + t (sCap − 1) with t the progress. The cap limits the total growth of a dimension to 16 points at t = 1 only: t is not clamped, so a spring that overshoots exceeds it (a 200-point dimension gets 1.08 at t = 1 and 1.12 at t = 1.5), and shrinking (s < 1, the matched appearance's 0.2) is not capped. | settled | GV:345; E5 :25, :26, :101–:105 (A02); T8 |
| 2.6.5 | Transition spring arguments: duration 0.5 s, bounce 0.3. With materialize or Reduce Motion the spring keeps its duration with bounce 0 and blend duration 0. | settled | GV:346; E5 :23 (P01), :109 (A05, D05) |
| 2.6.6 | Reduce Motion: scale 1 and blur 0, point caps retained. An accessibility cross-fade preference routes to the materialization helper. | settled | GV:347; E5 :97, :107 (C04) |
| 2.6.7 | Scale pulse: maximum scale (1.2, 1.2) with the 16-point cap; springs as duration / bounce: up 0.35 s / 0.6; down-height 0.5 s / 0.5 after 0.135 s; down-width 0.5 s / 0.6 after 0.17 s; transition blur radius 10 on spring 0.5 s / 0.3. | settled | GV:348; E5 :27–:31 (P09–P17) |
| 2.6.8 | Translation kick (duration / bounce): offset spring 0.3 s / 0 after 0.06 s; return 0.6 s / 0.2 after 0.18 s; factor 6. | settled | GV:349; E5 :32, :33 (P18–P22) |
| 2.6.9 | Container delay: 0.1 + min(0.2, 0.4 r) s, r = offset / container size; at most 0.3 s; "not a universal materialization delay". | settled | GV:350; E5 :24, :117; T7 |
| 2.6.10 | Matched geometry (morph), springs as damping / response: six channels 1 / 0.4 s; kick 0.8 / 0.35 s; settle 0.8 / 0.5 s; smoothing 0.4; deceleration 0.996. Liquid morph content 0.8 / 0.3 s, deceleration 0.9954; shrink damping 0.9; Reduce Motion content 1 / 0.15 s; second step delayed by 0.1 × content response. The content spring and the second step are those of an action sheet and a popover (2.17.25), which have no kick; the menu does not use them. | settled | GV:351; E5 :59, :61, :73 (M01, M02, M04, M05, M07); OP §3 |
| 2.6.11 | Default container spacing when none is given: the minimum of two globals, both 8.0 statically. A candidate that would not reuse a shape can be rejected at area ratios of 3 or more. | settled | GV:352; E5 :85 (A03, C01), :89 |
| 2.6.12 | Which optical parameters besides opacity, blur and scale are driven during materialization ("light bending and lensing"), and by what law, is not recorded. | open | GV:353; G6 |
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
| 2.7.2 | System glass switch off: no glass material is requested. A plain glass button is the gray button, a prominent one the filled button (CONFLICTS.md, item 22). | settled | GV:372; CM S02, line 100; GB §1 |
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
- The two container globals of 2.6.11 can change at run time, and the spacing is not a threshold for joining shapes. (settled, CM:326)
- Not known: how identities are matched and scheduled, in which coordinates pulse and kick are applied, and whether speed and clock carry over from holding to opening. (open, CM:327, 339, 351)

- On press-down the guard of 2.6.17 appears to fail, because an accepted touch clears the content-animation flag before the delayed configuration arrives; the change is then direct, not animated. The live path is not known. For regular and clear glass it does not matter: a press changes none of their values (2.11.20). (open; S38, CM:187, BR46, BR47)

- A tapped button that never showed its highlight keeps it until .12 s after touch down. (settled law, input open; S46, CM:195)

## Open here

How a change that keeps its identity is animated (G5); where the animation starts (G6); matching of identities, scheduling and continuity (above); the merging of neighbouring glass (G48); the buttons of a bar as they come and go (G49; what is known is 2.13.13 to 2.13.15).
