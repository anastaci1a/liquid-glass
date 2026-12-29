# Refraction

How the edge of the glass bends the picture behind it: an inner band that pushes inwards and an outer band that samples from outside. Before that the outline from which both are measured, and so are the edge highlight and the shadow: its formula, which thing has which corner, and what becomes of it while something opens (2.21.1 to 2.21.13).

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Inner band (2.1.3) | A different law: a dome lens with a glass-like ray, `ui/LensRenderer.kt:160-183`; its crown is 16.65 dp on a 48 dp body | The circular profile below |
| Outer band (2.1.4) | No | All of it |
| Amounts independent of depth and press | No: depth scales the lens, `ui/LensRenderer.kt:235-238` and `ui/LiquidGlass.kt:340` | D-depth below |
| Foreground lens (2.1.14) | No | Open which surfaces carry it |

## What to build for the regular button

With z the signed distance to the edge (negative inside; d of 2.21.1), n the unit inward gradient of the shape (against 2.21.2), and all lengths in dp:

- **Displacement** P = A · (1 − √(t · (2 − t))), with t = clamp(depth / h, 0, 1). (settled, CM:104-106, 424)
- **Inner band** A = −38.4, h = 12. **Outer band** A = 9.6, h = 6. (settled, CM:425-426)
- **Lookup** at p − P · n. (settled, CM:427)
- **Outer weight** .3 · clamp((−z + 1) / .5, 0, 1). (settled, CM:428) The .5 is the fixture's pixelLength and is what was built (CM:428).
- Mix the two samples premultiplied, then unpremultiply. (settled, CM:429)

The numbers are rows 2.1.3 and 2.1.4 at 48, for every element. (approximation: per-element decision, C-rows below)

## Laws

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.0.2 | Inner refraction converts as height = clamp(nH·m, 0, 20), amount = clamp(nA·m, −60, +∞). Outer converts as (nOH·M, nOA·M). | settled | GV:151; E3 R30, Q03, Q07, X07, X13; CM S25, S26 |
| 2.1.3 | **Inner refraction.** height clamp(0.25 m, 0, 20); amount max(−0.8 m, −60). At m = 48: (12, −38.4). Height saturates at m = 80, amount at m = 75. | settled | GV:174; E3 Q03, Q07; T1, T2; CM S25 |
| 2.1.4 | **Outer refraction.** (0.125 M, 0.2 M), opacity 0.3, distances (−1, pixelLength − 1), which is (−1, −0.5) at the fixture's pixelLength 0.5 (CM:92). At M = 48: (6, 9.6). | settled | GV:175; E3 Q03–Q05, V08; CM S26; T2 |
| 2.1.14 | **Lens, content lens, displacement, inner glow.** absent at the fixture, whose resolved content effect is 0 (a fixture input, BR31); contrast edge (1, 0, 0); radiosity (0, 0, 1, 0). With a resolved content effect of 2 or more the foreground lens is present: refraction height 16, amount −16, inset −3.3; aberration height 6.6, amount −5, inset 0, angle π/2; edge distances (0, 0) and edge opacities (0, 1); removing both layer bits 5 and 20 zeroes its two amount fields only (contract V26). How a foreground lens is drawn, and the stretch of its dispersion: the laws below and 2.3.22 to 2.3.25. An absent record requests positive zeros. Which content effect an ordinary surface resolves to is not recorded (G20). | settled law, input open | GV:185; CM S33; CM:224; E3 CV06; CONTROL-CONTRACT.md RC11; contract V26; BR31; G20 |

- General profile, before the values are filled in: t = sat((−d − offset)/height), P = amount · (1 − sat(√((2 − t) · t))). With height 0 it gives the whole amount wherever −d − offset is negative (CONFLICTS.md, item 44). Equal ramp ends are outside the law. (settled, CM:106; LE §1)
- Edge attenuation of the foreground lens: 1 − mix(o0, o1, sat((d − e0)/(e1 − e0))). No repair is defined for equal ends (0, 0). (settled, CM:108)
- Foreground lens: the shape gradient g is rotated by the lens angle pair, R(g), and the basis M is applied. Refraction samples at u + P_refraction · M R(g). Dispersion offsets by P_aberration · swap(M R(g)), the same vector with its two components swapped, in seven samples stepped by ±1/3. M divides by width and height of the captured picture, so in points a dispersion along x is stretched by width/height and one along y by height/width. Formula and weights: 2.3.24 and 2.3.25 in [11-families.md](11-families.md). (settled, CM:108; LE §1)
- The background reads the first four of the five blur distances of 2.1.2a. With opacities o0 to o3 the ramp coefficients are (o0, o0 − o1, o1 − o2, o2 − o3), which for the fixture is (1, .5, 0, −.5), and the blur level is max(0, log2(r < 2 ? 1 + r/2 : r)), with r = blurRadius · (a0 − Σ a[j+1] · ramp[j]), where a are the ramp coefficients above and each ramp is taken at the displaced distance with its own reciprocal and bias. (settled, CM:110, S35, S36)
- Foreground coverage is sat(.5 − d / max(fwidth(d), .0001)); alpha divisions are floored at the half-precision value with bits 0x068e. (settled, CM:108, 112)
- The reference's blur pyramid step uses 13 taps: centre .10546875, near axis .0902099609375, diagonal .07708740234375, far axis .05633544921875. The single Gaussian of [01-color-filter.md](01-color-filter.md) replaces it. (settled, CM:114)
- The contour is the continuous corner where the view has one, else the plain round one: 2.21.1 for the formula, 2.21.10 for who has which. (settled; CM:112; SH §1, §4)
- The guard that lets the inner band run (S37) is true for every finite input that was checked; equal ramp ends are not resolved. See D8 below. (settled law, input open; CM:186)

## The outline

W × H is the size of a shape, m its shorter side, r its corner, at most m/2. A corner is **C**, the continuous one, or **R**, the plain round one; who has which: 2.21.10. The glass measures a distance (2.21.1), and a clipped layer is cut by the same; what is drawn follows a path (2.21.6). The two are at most .16 apart (2.21.7). The app was not compared with this section yet.

**The distance**, for a point p from the middle of the shape. |p|, max(p, 0) and the like go by component, clamp is to 0…1, mix(a, b, x) = a + (b − a) x, length(·) is the length of a vector:

```
K = 1.528665     e = (W/2, H/2)     R = K · r
wx = clamp(2.891557 − 1.4457785 · W/(K r))     wy the same with H     (curve R: both are 1)
v = max(0, (|p| − e + R)/R)     l = length(v)     t = min(vx, vy)/max(vx, vy), 0 if both are 0
P = (((3.15600991 − .92605400 t) t − 3.64122009) t + 1.26803005) t + .26853099
A = l + 1 − 1/(1 − t² · clamp(l) · P)
B = .65416557 · length(max(0, K v − .52866501)) + .34583443
o = clamp(t − .5) if vy > vx, else clamp(1.5 − t)
f = mix(mix(A, B, wx), mix(A, B, wy), o) − 1
q = |p| − e + mix(R, r, max(wx, wy))
d = min(0, max(qx, qy)) + R · f
```

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.21.1 | **Distance of one shape.** The lines above; d is negative inside. A is the continuous corner, B the plain round one, wx and wy the share of B along the width and along the height. With both at 1 it is the usual distance of a rounded rectangle. r is at least .01 | settled | SH §1; CM:112, 436 |
| 2.21.2 | **Direction**, outward: max(q, 0) to length 1, with the signs of p; on the straight part towards the nearer side. So it comes from one centre in the corner, 1.5287 r from both sides for C with room for its whole curve, r from both for R, a capsule and a circle. At a C of 34 it turns over 52, not over 34 | settled | SH §1, §4 |
| 2.21.3 | **Where the curve begins, and the way to a circle.** C begins 1.528665 r along a side if half that side is as long: 52.0 at 34, 48.9 at 32; R at r. If half the side is shorter, C goes over into R in a straight line, all of it R at half the side = r, each side by itself and without a step. So a square with r at half its side is a true circle in both. **A capsule in C has no half circles at its ends:** its short sides are R, along the long ones the curve still begins at 1.5287 r, 47.4 at a height of 62, where that of R begins at 31 | settled | SH §1 |
| 2.21.4 | **Other shapes.** Four different corners: each computed, the greatest d holds. Several shapes that flow together (2.6.11a), or a free path such as a popover with its arrow (2.17.24f): a picture of distances instead of the formula. A corner to which a layer is cut has the same polynomial | settled | SH §1, §4 |
| 2.21.5 | **Cheap form.** wx, wy, R and the last term of q once for each shape, not for each pixel. Then three cases. Both 1 (every R, a circle): the plain round corner. Both 0 (C with room: alert, popover, sheet, large menu): A alone, one root and two divisions, d = min(0, max(qx, qy)) + R (l − 1/(1 − t² · min(l, 1) · P)), within .001 of the whole. Else (capsules in C, small shapes): the whole; the second case is off by .55 there, at a circle by .39 | settled; computed | SH §7 |
| 2.21.6 | **Drawn path**, of Core Graphics. For each side S by itself: t = clamp((1.52866 − S/2/r)/.52866), c_i(S) = r (C_i + (R_i − C_i) t) with the table below; a_i = c_i(W), b_i = c_i(H). The upper left corner, x and y from its two edges, is three cubic curves, each as start, two controls, end: (b9, b0) (b8, b1) (b7, b2) (b6, b3); (b6, b3) (b5, b4) (a4, a5) (a3, a6); (a3, a6) (a2, a7) (a1, a8) (a0, a9). The others are its mirror pictures, with straight lines between. If the four corners differ, each is drawn as curve, arc, curve, and two that need more than their side, 1.528665 times their sum, get half of it each | settled | SH §1 |
| 2.21.7 | **How far apart.** The second table below. The distance and the path are both iOS; the plain round corner is what a builder is tempted to use. In the outline it is off by less than .6, but inside it bends another way: up to 2.4 in depth and 25° in direction. No larger r mends it: the best, 1.022 r, leaves .39 | settled; computed | SH §1, §7 |
| 2.21.8 | **Turned direction** ("ovalization"). d stays. Its direction is mixed by the share given, .5 being half, towards that of an ellipse, (px, py · W/H) at length 1. The lens of 2.3.27 and 2.3.29 has .5 | settled; whether ordinary glass has .5 or 0: open (G104) | SH §4, in the model |
| 2.21.9 | **On a device.** The outline of 2.21.1 and that of 2.21.6 with a corner of 34 agree with a device picture: .08 off on average and at most .25 at 95 of 100 points, which is as fine as the picture shows, so it does not tell the two apart. A plain round 34 is off by up to .55, a C of 33 or 35 by about .4 | settled; compared at one corner | our own comparison |

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C_i | 1.528665 | 1.08849 | .868407 | .631494 | .372824 | .16906 | .0749114 | 0 | 0 | 0 |
| R_i | 1 | .8732602 | .7476757 | .6299338 | .3747659 | .1726399 | .0709946 | .0240925 | 0 | 0 |

d at the points of the drawn path, + where the path lies outside; then the greatest errors of the plain round corner of the same r against 2.21.1, depth down to 20 inside, direction down to 12:

| Shape, in C | wx, wy | 2.21.1 | Plain round | Its outline | Its depth | Its direction |
| --- | --- | --- | --- | --- | --- | --- |
| 320 × 150, r 34 | 0, 0 | 0 to .154 | −.469 to .067 | .582 | 2.34 | 24.5° |
| 130 × 120, r 32 | 0, 0 | 0 to .145 | −.442 to .063 | .548 | 2.39 | 24.9° |
| 320 × 80, r 34 | 0, .67 | −.048 to .154 | −.469 to .044 | – | – | – |
| 200 × 62, r 31 | 0, 1 | 0 to .141 | −.428 to .030 | .531 | 1.42 | 0 |
| Circle, 44 | 1, 1 | under .0001 | 0 | 0 | 0 | 0 |

(computed; SH §1, §7)

## Which corner and which curve

**2.21.10** Each thing once; the row named states the thing itself. Everything whose corner is set through a corner configuration of UIKit is C.

| Thing | Corner | Curve | Row |
| --- | --- | --- | --- |
| **Tab bar** | Half its height: 31 at 62, 24 at 48 | R, half circles | 2.8.2 |
| Mark of the chosen tab, at rest | Half its height: 27 at 54 | R as the blurred layer; C where a plain colour stands in for it | 2.8.8 |
| Its lens, lifted | m/2 | C | 2.10.2 |
| **Group in the navigation bar** | m/2; one icon: a circle, 22 at 44 | R, half circles | 2.13.3 |
| **Glass button of UIKit**, and its gray and filled button | Half its height; an icon alone: a circle | C, no half circles | 2.12.7, 2.20.4 |
| The same where the app asks for a rounded rectangle; without glass also on two lines | 14, 17 or 25 | C | 2.12.7, 2.20.4 |
| Buttons of SwiftUI | 2.12.7 | Open (G106) | 2.12.7 |
| Alert | 34 | C | 2.9.9 |
| Pill in an alert | Half its height, at most 32 at accessibility text sizes | R | 2.9.7 |
| Text field in an alert | 24, half its height; joined fields keep only the outer corners | C | 2.17.1f |
| Popover, action sheet | 34; with an arrow less if the body is small (2.17.24g) | C | 2.17.24 |
| Content in a popover | 2.21.11 | C | |
| Menu | 32, at most m/2. The 26 of the cases in [10-popup.md](10-popup.md) is not that of a phone | C | 2.19.3 |
| Held shape in a menu | 22; medium and small items 24; at most m/2 | C | 2.19.3 |
| Preview beside a menu | 32, if the view has no corner of its own | C | |
| Sheet, partly raised | By the law of its row, at most half its height | C | 2.17.14 |
| Sheet at full height, lower corners | Those of the screen | C | 2.17.14 |
| Track of the switch | 14 | C | 2.15.1 |
| Thumb of the switch or the slider, and its lens | m/2 | C | 2.15.1, 2.15.4 |
| Track of the slider, and its filled part | m/2 | R | 2.15.4 |
| Group of an inset list | 26, only the outer corners | C | 2.14.16 |
| Search field | Half its height, to a pixel | C | |
| Text field with a rounded border | The value set, at most half its height; which one on a phone: open (G107) | C | |
| Picture in a list | 0; a value of the app's at most m/2 | C | |
| Notice of UIKit (`_UIBannerView`), not glass | 13 | C | |

(C: settled. R: settled law, input open: these places set a corner and no curve, and a layer without one is taken as circular (G105). The 0 of a picture is the field of a new object, not run. SH §2; CONFLICTS.md, item 70)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.21.11 | **Concentric corners.** The holder is the nearest view above that has a corner of its own there, at the top the screen. r = max(least, R − max(dx, dy)), with R the holder's corner and dx, dy the distances from its two edges; insets that the holder gives, by itself 0, first move its corner inwards by that much, and dx and dy count from there, at least 0. Then r is at most m/2. The least value is 0 unless the app gives one, and it is also r if there is no holder. "The same all round" takes the greatest of the four. Always C. By this rule: the content and the background of a popover; a glass segmented control has a switch of its own for it. By fixed numbers that give the same: the held shape of a menu (32 − 10, 32 − 8). Not: the tab bar | settled; SwiftUI's `ConcentricRectangle` not read (G106) | SH §3 |
| 2.21.12 | **While something opens** only the radii move, by the table below. The kind of curve is set in one step to that of the target. From a circle to a rounded rectangle nothing jumps, by 2.21.3. From an R to a C the outline steps by about half a point | settled; the step: computed from 2.21.7, not seen | SH §6 |
| 2.21.13 | **What follows the outline.** By d: the cut at the edge, the fill, the edge bleed, and the shadow, moved by its offset. By d and its direction: both bands of bending, the content lens and the edge highlight. The light of a touch does not: a layer cuts it (2.11.8). The glass takes corner, four corners and curve of the view it belongs to | settled | SH §4 |

| Thing | Its corner on the way | Tag |
| --- | --- | --- |
| Menu | One number for all four, from half its width to its own corner, cut at m/2, so at first a capsule ([10-popup.md](10-popup.md), §5) | settled |
| Popover or action sheet, from a button in a bar | A number of its own, cut at m/2 (2.17.26a) | settled |
| The same from any other view | Out of its arrow, by the older animation | open (G68) |
| Alert | Stays; the alert is scaled as a whole (2.17.2) | settled law, not run: no code was found that moves it |
| Sheet | Follows its height at each moment (2.17.14) | settled |

## Approximations in force

D5 and D6 are part of the single blur. "Built" is what was built on the refraction branch; it is not on main.

| ID | Unclosed join or choice | Built | Residual | Line |
| --- | --- | --- | --- | --- |
| D1 K-density | K numeric (scale-k conditions) | K = density × view scale; press/ancestor scale multiplies the output as on the reference | 0 in dp at rest under scale-k's conditions | CM:434 |
| D2 route-analytic | BR70 sampled-mask distance unit | always the analytic distance | 0 if the sampled mask encodes layer units; otherwise not boundable statically (measure with own edge-band captures) | CM:435 |
| D3 contour-continuous | BR136 contour mode; contour weights as one helper parameter | E4-Q01..Q03 helper with E4-Q08 style-flagged equal-radius weights (capsule 120×48 → (0, 1)), Float32, minimum radius .01 | 0 against the helper, whose formula is 2.21.1. The style guard has since been read: it is the curve of the view (2.21.10). Set for C, so (0, 1) is right for the capsule of a button; clear for R, as on the bars. If clear, weights are [1,1] and the reference reduces to the circular SDF: up to 9.9 pt = 29.8 px at 3x (120×48), 9.5 pt = 28.6 px (88×44). The weight-to-axis order (LEDGER limit) is answered too: 2.21.1. The clip path stays the circular RoundRect, so at caps the SDF boundary sits up to ~.4 dp inside the clip. Seam: where both offsets are non-positive the helper falls back to an axis, so the inward direction turns 90° across the interior diagonal at depth 1.5287 r. That lies inside the 12 dp profile only when r < 7.85 dp (including corner 0). For larger radii the profile never meets it (GlassRefractionTest#diagonalSeamEntersTheProfileOnlyBelowTheRegisteredRadius); below that it is an unmeasured residual | CM:436 |
| D4 field | (removed code) membrane field as d | not built; removed | reference only: 7.3 pt = 21.9 px at 3x at the cap (120×48), 4.7 pt = 14.0 px (88×44); exact only at mid-side | CM:437 |
| D5 outer-weight-half | BR69/BR12 outer-sample LOD weight | folded into S1b-SingleGaussianBackdrop (LEAD 20:20:31Z) | that entry's conditional outer .5 column | CM:438 |
| D6 per-sample LOD | E4-B04 explicit per-sample LOD | not built: the single fixed Gaussian of S1b-SingleGaussianBackdrop absorbs it (no second LOD input, no per-sample lerp; rule 12/13) | S1b-SingleGaussianBackdrop residuals | CM:439 |
| D7 precision | Half rounding of P, M·g and coordinates | Float32 | < .03 pt × K (≈ .1 px at 3x) | CM:440 |
| D8 complex-refraction | complex_refraction guard (S37 holds it true only on finite CPU fixtures); refraction opacity .3 | guard held true: the inner profile always applies; opacity .3 | 0 if true at the default button; if false the reference bypasses the inner profile entirely (up to 38.4 pt × K at the rim) | CM:441 |
| D-power | press/presentation `power` (no V0-rest counterpart) | kept: it multiplies both lookups (morph refraction 0→1, press) | 0 at rest (power = 1); in a press iOS changes no optical value (2.11.20); elsewhere unmeasured | CM:442 |
| D-depth | the user Depth setting and press compression (thickness/flattening); no counterpart in the recovered law | Neither scales refraction any more. Both drive only the reflection/highlight slope (optics.x = .62·d/√(1 + d²/4), optics.y = .4 + .06·flattening). Refraction uses the fixed inner/outer A, h at every Depth and press state (LEAD decision 22:42Z, option A; press compression added per review 23:52Z) | 0 in refraction at every Depth and press state. Changing Depth or pressing no longer bends the backdrop. Refraction oracles compare lens power 1 with 0, or the lens with the same scene with the lens hidden. The highlight slope of a press has no counterpart in iOS (2.11.20) | CM:443 |
| D-highlight-normal | highlight normal (open value; rule 7 would keep the old membrane gradient) | The constants are unchanged, but the normal is the model shape's unit continuous-corner gradient, not the membrane gradient. The membrane field is removed, not restored (LEAD 23:52Z) | Direction and magnitude differ from the old membrane gradient on every non-circular shape; in −1 < z < 0 the old gradient was 0 and is now the steepest slope (u = 1). Pinned on device by GlassBodyOpticsTest#kernelHighlightFollowsTheShapeNormal (illumination 1, tone trim .3, tint .1, power .7); the visual residual against the old highlight is unmeasured | CM:444 |
| D-silhouette-transition | circle ↔ sampled silhouette blend (0 < fieldWeight < 1) | kept: mix of the paired-circle bridge and the EDT | not a true distance; not boundable statically. Against the nearest-disk distance it reaches 29–131 px at bridge 1 (ρ 2–3), which the EDT replaces | CM:445 |
| D-silhouette-sampled | sampled silhouette (EDT of the clip path, 2 px texels, half float) | kept | about one recorded px (texel/EDT quantization) | CM:446 |
| C-thumb | slider/switch thumb (GlassControlScene) | base-button optic values on thumb geometry (LEAD per-element-values) | element values not recovered; unmeasured | CM:447 |
| C-panel | popups, morph panels, presentation surfaces | base-button values; geometry and presentation power kept | unmeasured | CM:448 |
| C-selector | tab/queue selectors (SelectionLens) | base-button values | unmeasured | CM:449 |
| C-field | text fields, cards, chips with explicit corners | base-button values with the continuous corner at their radius | unmeasured | CM:450 |
| C-silhouette | lyrics header pill (circles/split/sampled) | base-button values on its own exact or EDT distance | unmeasured; see D-silhouette rows | CM:451 |

## Open here

Which content effect, and so which foreground lens, an ordinary surface has (G20); whether the reference bypasses the inner band under a guard (D8); values per element other than the button (C-rows). For the outline: G104 to G107.
