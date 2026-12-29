# Color filter of the regular glass

What the regular glass does to the picture behind it: a blur, a colour change and a flat fill. This is the first piece to build. All values are for the primary regular route.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Blur of the backdrop | Yes, the declared single blur: `glassBackdropBlurRadius`, `ui/LiquidGlass.kt:42-45`; drawn at `ui/LensRenderer.kt:261-266` | Blur that grows with size (2.1.2) |
| Colour change (2.1.5) | No. A white-tint lift and trim instead: `ui/GlassTone.kt:219-238`, only the luma weights agree (`:223`) | The matrix below |
| Flat fill (2.1.6) | No. The user setting `whiteTint` 0.06 (`navigation/NavigationModels.kt:113-146`) is not a fill: it is the lift inside the shader of the row above (`ui/LiquidGlass.kt:341`, `ui/LensRenderer.kt:182`, `ui/GlassTone.kt:222-226`). Outside the flat (None) mode, the only flat fill is the surface's own tint colour, transparent by default (`ui/LiquidGlass.kt:365-367`) | Fill at alpha 0.4, inside the matrix below |
| Backdrop resolution (2.1.1) | Scale follows the blur radius, 0.5 to 1, never 0.25 (`ui/LiquidGlass.kt:319-320`) | Not needed for the look; see "Approximations" |

## What to build for the regular button

For light appearance, automatic frost and no luminance adaptation, rows 2.1.5 and 2.1.6 together are one colour matrix. In plain form, with rgb the encoded colour behind the glass and Y = 0.2126 R + 0.7152 G + 0.0722 B:

**out = 0.6 · (rgb − 0.47 · Y + 0.5) + 0.4**

The first bracket sends black to 0.5 and white to 1.03 and keeps the colour differences; the 0.6 and 0.4 are the white fill laid over it. (settled; arithmetic from GV:176, 177 and 325)

For dark appearance, with the same limits (automatic frost, no luminance adaptation):

**Dark: out = 0.6 · (rgb − 0.6 · Y + 0.2)**

(settled; computed from 2.1.5 and 2.1.6: face 0.2 to 0.6 under a black fill of 0.4. The sources print no dark rows.)

Worked example, computed, before clipping. Light is from the rows below, dark from the formula:

| Backdrop | Light R, G, B | Dark R, G, B |
| --- | --- | --- |
| black | .7002, .7002, .7002 | .12, .12, .12 |
| mid red (.5, 0, 0) | .9702, .6702, .6702 | .3817, .0817, .0817 |
| white | 1.0181, 1.0183, 1.0181 | .36, .36, .36 |

On a screen without headroom the result is multiplied by .97 (2.1.13a): white becomes .9875 = 252 of 255 in light and .349 in dark, black .679 and .116. So white glass in light is not cut at 1 there. (settled law, input open: G20; the numbers computed)

**Order.** Blur first: the inner and the outer sample of [02-refraction.md](02-refraction.md) are both taken from the blurred backdrop, at their bent positions. Then the two are mixed at the edge, premultiplied, and unpremultiplied. Then comes this matrix. So the blur comes before the matrix, and refraction and the edge mix stand between them. (settled for this one step, CM:110, 114, 429, 483; the order of the layers is 2.0.8, the passes inside them stay open, 2.0.7, GV:163)

On the glass itself the matrix replaces main's old tone and `whiteTint` lift (`glassColor`, `ui/GlassTone.kt:219-238`, called at `ui/LensRenderer.kt:182`); it is not added to them. The frosted panels call the same function (`ui/GlassTone.kt:249`) and keep the old tone: broad grading is a separate role (CM:483). The sliders for white tint and contrast are gone before this step: the glass has the model's look only (operator decision of 2026-12-25, glass-config-removed-1225). Light or dark is main's `lightMix` (`ui/LiquidGlass.kt:255-256`, 1 is the dark side); between 0 and 1 the two results are mixed by it. That mix is a choice, not a recovered fact.

The same law as the recorded half-precision rows, which are the values to build:

| Output | R | G | B | Constant | Tag | Source |
| --- | --- | --- | --- | --- | --- | --- |
| R | .5400391 | −.2017822 | −.0203094 | .7001953 | settled | CM:483 |
| G | −.0599365 | .3984375 | −.0203705 | .7001953 | settled | CM:483 |
| B | −.0599976 | −.2016602 | .5795898 | .7001953 | settled | CM:483 |

- Input is the encoded, unpremultiplied colour of what is behind the glass. Restore premultiplication after the matrix. (input encoding: approximation, D-FILL-SPACE, a LEAD decision and not a recovered fact, CM:483, 488, 490; restoring premultiplication: settled, CM:483)
- No dp, density or position input. (settled, CM:483)
- Every kind of glass element takes these button rows. (approximation: LEAD's per-element decision; the traced values of controls and sliders are in [11-families.md](11-families.md), CM:483)
- Broad grading of the backdrop and reflection are separate roles, not part of this matrix. (CM:483)

## Laws

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.1.1 | **Backdrop scale / update rate / content opacity.** Backdrop scale by frost: automatic 0.25, reduced 0.5, none 0.25; subvariant 12 with pass bit 1 set: 1 (2.1.28). Update rate: the constant 0 of the primary regular contract. Content opacity: 0 with options bit 24 set, otherwise 1; the fixture has the bit clear (1), as has the ordinary initial options word 16384, and the final options word is not bound (G20). Contract V19 (reduced frost) has scale 0.5 and V20 (no frost) 0.25. | settled; content opacity input open | GV:171; E3 Q03, Q04; CONTROL-CONTRACT.md:76, :128, :129; contract V19, V20; CM S22; BR100; A N13; G20 |
| 2.1.2 | **Blur radius.** map(M; 48…160 → 4/3…4). Reduced frost: 0 if an unobserved preference is true, else 2/3. No frost: 0. | settled | GV:172; E3 Q03, Q07; CM S23 |
| 2.1.2a | **Blur arrays.** Seed law: distances (−0.5 m, −1, 0, 0, 2 M); weights (1, 0.5, 0.5, 1, 1); opacity 1. On the exclusion path the tail trim of 2.0.6a replaces the fifth distance by the outer amount 0.2 M, so the fixture (m = M = 48, pass flags 6) presents (−24, −1, 0, 0, 9.6); with pass bit 2 clear the seed value 96 is kept (contract V32). The two records agree: one states the seed, the other the presented fixture value. | settled | GV:173; E3 R13; CONTROL-CONTRACT.md:79, :187; CM S24; contract V0, V32; T1 |
| 2.1.5 | **Face.** opacity 1; YCC black/white dark (0.2, 0.6), light (0.5, 1.03); saturation 1 with automatic frost, dark 1.3 / light 1.1 with reduced or no frost | settled | GV:176; E3 V01; CM S27, S1b-ColourFill |
| 2.1.6 | **Normal fill (the "tint" of untinted glass).** colour black in dark, white in light; alpha 0.4. With Increase Contrast (F[3]) and pass bit 1 clear: alpha dark 0.78 / light 0.85. Reduced or no frost: alpha 0. | settled | GV:177; E3 V01; contract V16 (dark); CM S27 |
| 2.1.7 | **Increased diffusion (F[24]).** saturation 2; (black, white, fill alpha) dark (0.2, 0.75, 0.6), light (0.25, 1.03, 0.8); the adaptation builder is skipped (2.0.3) | settled | GV:178; E3 V01; contract V13 |
| 2.1.14a | **Background input clamp.** When background flag bit 21 is set there is no clamp. Otherwise an input clamp is emitted as a function of the face YCC white, with a result of at least 1, and hue preservation off. The transfer is a piecewise curve recorded with five bit-pattern constants; it is not reproduced or tabulated here. The fixture has the bit clear; the producer of the background flags is not bound (G21). | open (curve not restated, input open) | GV:186; E3 CV08; BR101; G21 |
| 2.1.15 | **Fixture check.** Contract V0 is light, automatic frost, m = M = 48, pixelLength 0.5, F = F[1]: blur 4/3, inner (12, −38.4), outer (6, 9.6) at 0.3, face (0.5, 1.03, 1), fill 0.4, shadow (0, 8)/30/40/24 at 0.5 × 0.12, bleed opacity 0, spread π/2, SDR shadow shift 0.08. T1 at M = 48 reproduces every size-dependent one. | settled | GV:187; T1; CM S21–S33 |
| 2.5.5 | Colour model: luma row (0.2126, 0.7152, 0.0722); chroma rows (−0.1146, −0.3854, 0.5; +0.5) and (0.5, −0.4542, −0.0458; +0.5); inverse rows (1, 0, 1.5748; −0.7874), (1, −0.1873, −0.4681; 0.3277), (1, 1.8556, 0; −0.9278). | settled | GV:325; E3 MATERIALS.md:158 |

What luminance adaptation does to the face and fill is in [05-adaptation.md](05-adaptation.md); per-size values are in T1 of [tables.md](tables.md).

## Approximations in force

**The single blur (S1b-SingleGaussianBackdrop).** One Gaussian replaces the two-level sampled blur of the reference, for the ordinary button at the default blur setting 0.2. The radius is fixed in recorded pixels at three densities, interpolated between them and held outside 2 to 3. The three are 2, 2.625 and 3 (`ui/LiquidGlass.kt:42-45`; CM:387 does not name them). The fourth row of the table, 2.481250048, is the test phone. Its radius is the interpolated value, not a separate fit; only its two gaps were computed for that density (`1005-ios-interaction-parity/sol-1005-s1b-blur/DESIGN-NOTE.md:21`). rho is the resolution of the app's recording of the backdrop relative to the screen, .5 here (CM:385); effective dp = recorded px / (K · rho). It is not an exact match and no bound is stated away from the measured points, for other blur settings, or for the other sizes of 2.1.2 (G15). (approximation, CM:383-417)

| Display density K | Candidate radius at rho=.5 (recorded px) | Effective default-rest dp | Rest ESF gap (device px) | Maximum gap over sampled weights, including conditional outer .5 (device px) | Line |
| --- | --- | --- | --- | --- | --- |
| 2 | 5.16559357624602 | 5.16559357624602 | 1.705106302775105 | 4.102048667102246 | CM:391 |
| 2.481250048 (actual A35, preserved operator override 397 dpi) | 5.619443416595459 | 4.529526233673096 | 1.250720031068754 | 3.942862236748340 | CM:392 |
| 2.625 (requested A35 reference density) | 5.755008753607619 | 4.384768574177234 | 1.102132321383777 | 3.903182355423555 | CM:393 |
| 3 | 6.062170952331097 | 4.041447301554064 | .784462937520871 | 3.719216919565652 | CM:394 |

What follows from normalizing by the default setting, for the other uses of the same radius:

| Display density | Default rest dp (baseline 4.4) | Full frost dp (baseline 22) | Tab .3 dp (baseline 6.6) | Relative radius change from baseline | Line |
| --- | --- | --- | --- | --- | --- |
| 1 | 10.331187 | 51.655936 | 15.496781 | 134.800% | CM:402 |
| 1.75 | 5.903536 | 29.517678 | 8.855303 | 34.171% | CM:403 |
| 2 | 5.165594 | 25.827968 | 7.748390 | 17.400% | CM:404 |
| 2.481250048 | 4.529526 | 22.647630 | 6.794289 | 2.944% | CM:405 |
| 2.625 | 4.384769 | 21.923843 | 6.577153 | -0.346% | CM:406 |
| 3 | 4.041447 | 20.207237 | 6.062171 | -8.149% | CM:407 |
| 4 | 3.031085 | 15.155427 | 4.546628 | -31.112% | CM:408 |

Below density 1.614247993 the full-frost radius exceeds the 32 dp recording margin; that risk was accepted. The static frosted panels stay at 22 dp. (approximation, CM:398, 410)

**Two samples of the outer blur (D5, D6).** The reference weights the blur of the outer refraction sample by 0.5 or 1 and picks a blur level per sample. The single Gaussian absorbs both. The last column of the first table is the residual if the weight is 0.5. (approximation, CM:417)

**The colour matrix (D-FILL).**

| Named deviation | Accepted domain and bound | Authority | Line |
| --- | --- | --- | --- |
| D-FILL-EXT | Conditional: with an extended destination and emitted 1.06961 clamp, SDR clips by at most 17.75 codes. If that native clamp is absent, excess can reach 71.3 codes (1.2796); on BGRA8Unorm the destination excess is 0 | Fill implementation assignment, 2026-11-18 | CM:487 |
| D-FILL-SPACE | Window treated as ENCODED, the common default (0 encoding discrepancy under that reading); alternative linear reading differs by up to 69.3 codes | LEAD fill-space-encoded; operator captures are the last resort | CM:488 |

The recorded intermediate upper limit 1.06961 is left out on purpose on Android SDR output: the surface clips instead. (The .97 of 2.1.13a was read later and is not in this reckoning.) Half against full precision differs by at most .083 codes. (approximation, CM:483, 490)

## Open here

The scale, the blur kernel and the passes inside a layer of the reference renderer (2.0.7, G15); the live content opacity (G20); the input clamp (2.1.14a, G21); the live frost (G11).
