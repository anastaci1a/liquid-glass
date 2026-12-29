# Refraction

How the edge of the glass bends the picture behind it: an inner band that pushes inwards and an outer band that samples from outside.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Inner band (2.1.3) | A different law: a dome lens with a glass-like ray, `ui/LensRenderer.kt:160-183`; its crown is 16.65 dp on a 48 dp body | The circular profile below |
| Outer band (2.1.4) | No | All of it |
| Amounts independent of depth and press | No: depth scales the lens, `ui/LensRenderer.kt:235-238` and `ui/LiquidGlass.kt:340` | D-depth below |
| Foreground lens (2.1.14) | No | Open which surfaces carry it |

## What to build for the regular button

With z the signed distance to the edge (negative inside), n the unit inward gradient of the shape, and all lengths in dp:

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
- The contour is the continuous corner, not a rounded rectangle; the polynomial and its ordering stay in the evidence folder that CM:112 names. (settled law, input open)

- The guard that lets the inner band run (S37) is true for every finite input that was checked; equal ramp ends are not resolved. See D8 below. (settled law, input open; CM:186)

## Approximations in force

D5 and D6 are part of the single blur. "Built" is what was built on the refraction branch; it is not on main.

| ID | Unclosed join or choice | Built | Residual | Line |
| --- | --- | --- | --- | --- |
| D1 K-density | K numeric (scale-k conditions) | K = density × view scale; press/ancestor scale multiplies the output as on the reference | 0 in dp at rest under scale-k's conditions | CM:434 |
| D2 route-analytic | BR70 sampled-mask distance unit | always the analytic distance | 0 if the sampled mask encodes layer units; otherwise not boundable statically (measure with own edge-band captures) | CM:435 |
| D3 contour-continuous | BR136 contour mode; contour weights as one helper parameter | E4-Q01..Q03 helper with E4-Q08 style-flagged equal-radius weights (capsule 120×48 → (0, 1)), Float32, minimum radius .01 | 0 against the helper if the style guard is set (S49 conditional default). If clear, weights are [1,1] and the reference reduces to the circular SDF: up to 9.9 pt = 29.8 px at 3x (120×48), 9.5 pt = 28.6 px (88×44). The weight-to-axis order (LEDGER limit) is a second, unquantified condition. The clip path stays the circular RoundRect, so at caps the SDF boundary sits up to ~.4 dp inside the clip. Seam: where both offsets are non-positive the helper falls back to an axis, so the inward direction turns 90° across the interior diagonal at depth 1.5287 r. That lies inside the 12 dp profile only when r < 7.85 dp (including corner 0). For larger radii the profile never meets it (GlassRefractionTest#diagonalSeamEntersTheProfileOnlyBelowTheRegisteredRadius); below that it is an unmeasured residual | CM:436 |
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

Which content effect, and so which foreground lens, an ordinary surface has (G20); whether the reference bypasses the inner band under a guard (D8); values per element other than the button (C-rows).
