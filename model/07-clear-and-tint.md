# Clear glass and tint

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Clear variant (2.2) | No | All of it |
| Dimming layer under clear glass (2.2.17 to 2.2.22) | A different use: `overlayDarkening`, default 0, `navigation/NavigationModels.kt:113-146`, drawn at `ui/SlidingTabs.kt:296` | A dimming layer owned by whoever places clear glass |
| Tint (2.5) | A flat colour fill, `ui/LiquidGlass.kt:365-367` | The two-colour law of 2.5.7a and 2.5.7b |
| Preferred look setting (1.1.8) | Not as such; main has continuous sliders, `ui/GlassSettings.kt:99-152` | Mapping open (G11) |

## Clear

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.2.1 | **Backdrop scale.** 0.5 (seed); 0.25 for subvariants 1, 2, 20 | settled | GV:226; E3 X05, Z03, Z05; CORRECTIONS C01 |
| 2.2.2 | **Blur radius.** 1, constant over M 48…120 (seed). Subvariants: 1 and 2: 6 × pixelLength; 20: 3.5; 5: 7; 26: 5; 12: 0 with opacity 0; 11: copies regular's processed blur. | settled | GV:227; E3 X05 |
| 2.2.3 | **Blur replacement on the layer route.** this is the first environment helper (2.0.3b) as it lands on clear: when F[1] is clear, or subvariant 0 with F[2]: radius becomes 5 + 5·clamp((M − 48)/72, 0, 1), or 200 with Reduce Transparency, at opacity 1; and the second helper (2.0.3c): the radius is doubled when F[2] is set and the subvariant is outside 0 to 3 | settled | GV:228; E3 X12, N05, N06, X04 |
| 2.2.4 | **Inner refraction.** (0.36, −1): at m = 48 (17.28, −48); height saturates at m ≈ 55.6, amount at m = 60. Subvariants 1, 2, 20: (0.18, −0.5), or (0.115, −0.38) when F[2]. Subvariant 26 dark: (0.15, −0.3). | settled | GV:229; E3 X07, X13; T2 |
| 2.2.5 | **Outer refraction.** (0.125 M, 0.2 M) with opacity 0 (present, invisible). Subvariant 5: (1, 2)·M at 0.6; subvariant 26: (0.15, 0.9)·M at 1. Reduce Transparency zeros all; the first environment helper zeros height and amount; the second multiplies the opacity by 0.7. | settled | GV:230; E3 Q11, QP02 |
| 2.2.6 | **Shadow.** opacity 0 through the whole static path; geometry retained | settled | GV:231; E3 Z01 |
| 2.2.7 | **Edge bleed.** opacity 0, except: subvariant 5 (height, amount) (M, 2 M), blur min(M, 120), opacity 0.6; subvariant 26 (0.5 M, M), blur min(0.35 M, 120), opacity 1. Both use YCC (0, 1, 1), no fills and no darken blending. | settled | GV:232; E3 Z02 |
| 2.2.8 | **Face, subvariants 1 and 2.** opacity 1; light: black 0.48, white 1.1, saturation 1; otherwise black 0.075, white 1.15, saturation 1.06; no fills. Subvariant 20: black light 0.48 / other 0.08, white 1.1. | settled | GV:233; E3 Z03, Z05 |
| 2.2.9 | **Face, seed (subvariant 0 and every subvariant not named in 2.2.8 or 2.2.12).** opacity 1; black 0.075, white 1.15, saturation 1.06. Subvariants 3 and 6: black 0.15, white 0.96, and all five blur weights 1. Whether the seed carries a normal fill is not restated in the rows read (G1). | settled; fill open | GV:234; E3 R28, R29; DK02 and CC02 (both start from this seed and name the fields they inherit) |
| 2.2.10 | **Highlights, subvariants 1, 2, 20.** YCC (0.55, 1, 1.1); spread 1.2217304763960306 rad (subvariant 20: 1.6580627893946132); opacity × 0.4 when F[2] (subvariants 1, 2) | settled | GV:235; E3 Z03, Z05 |
| 2.2.11 | **Blur weights and distances, subvariants 1, 2, 20.** weights (1, 0.5, 0.5, 1, 1); fixed distances (−44, 3, 0, 0, 0) | settled | GV:236; E3 Z03, Z05 |
| 2.2.12 | **Increased diffusion on subvariant 2.** dark face (0.2, 0.75, sat 2), fill black alpha 0.6 (0.65 with F[2]); light (0.25, 1.03 or 0.8 with F[2], sat 2), fill white alpha 0.8 (0.75 with F[2]) | settled | GV:237; E3 Z04 |
| 2.2.13 | **Increase Contrast.** face white −0.35; saturation dark 0.7 / other 0.8 | settled | GV:238; E3 Z06 |
| 2.2.14 | **Button Shapes (F[23], pass bit 12 clear).** spread π; amount 0.2 in light (kept otherwise); with q = F[1] clear or (F[2] set and pass bit 6 clear), key and fill YCC black 0.6 if q else 0.9 and white 0.93 if q else 1, the same in both appearances; dodge fill opaque black. Only if the contrast branch (2.2.13) did not run: HDR white 1 and both highlight opacities by resolved bare base: 9, 10, 14 → 0.9; 3 → 0.5 for subvariants 1 and 2, otherwise 0.9; 7 → 1; every other payload dark 0.4 / other 0.2. These bare base numbers are resolved identities, not the factory numbers of 1.2. | settled | GV:239; E3 Z07 |
| 2.2.16 | **Pass mask added before shared processing.** 0x1780 for subvariant 0, otherwise 0x1380. Both set bits 7, 8, 9 and 12; only subvariant 0 also sets bit 10. Neither contains bit 3 or bit 11, the adaptation guard. | settled | GV:241; E3 X08 |

### Adaptation of clear

Published: clear "does not have adaptive behaviors. It is permanently more transparent". The record is narrower than that sentence:

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.2.16a | The clear leaf ends in the shared processing of 2.0.3, and its mask leaves the adaptation guard to the caller. So the luminance adaptation is applied to a clear surface under the same guard as to regular: pass bit 3 set, bit 11 clear, a luminance supplied. | settled | GV:247; E3 N04, X08; CONTROL-CHAINS C01 |
| 2.2.16b | The adaptation builder is skipped outright for subvariants 1, 2 and 20 and when F[24] is set. For the others, including subvariant 0, the record is chosen as in 2.1.16a: the common record when pass bit 1 is clear or (F & 6) == 2, which is the flag pair of the fixture and of an ordinary surface in an active window (G18), otherwise the bare-19 or the third record. | settled | GV:248; E3 N04, AD03; BR54 |
| 2.2.16c | What the adaptation can change on clear: the face black and white clamps (2.1.17; the application law is written for any parameter record) replace the seed's 0.075 and 1.15; a fill alpha is replaced only where that fill is present (2.1.16); the shadow opacity is 0 on the whole static path, so the shadow fill map has nothing visible to scale (2.2.6). | settled | GV:249; E3 AD01, Z01 |
| 2.2.16d | Environment helpers on clear: the first runs when F[1] is clear, or for subvariant 0 when F[2] is set; the second when F[2] is set and the subvariant is outside 0 to 3. Neither runs with the fixture's flags (F[1] set, F[2] clear). With F[2] set (elevation 0 or options bit 6, G18) a subvariant 0 clear surface takes the first helper: blur 5 to 10 by size and zero outer refraction height and amount (2.2.3, 2.2.5). | settled law, input open | GV:250; E3 N05, X12; 2.2.3; BR39 |
| 2.2.16e | The layer route supplies pass flags 0x06 or 0x0e. The producer of pass bit 3 is recorded conditionally and has no variant input: the bit is set when the resolved distance is at most 64 and F[16] is set (2.0.3d), a bound on the resolved distance that holds for dynamic and automatic sizes alike. Whether a live clear surface is given a luminance, and which subvariant a public clear effect resolves to, is not recorded. | settled law, input open | GV:251; A N19, N33; G1, G3; E3 X01; MATERIALS.md:31 |

### Dimming

**Dimming.** The dimming layer is not part of the clear material; it is a separate layer under it, owned by whoever places the glass. [GV:253]

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.2.17 | Over bright content, add a dark dimming layer of 35 % opacity. | settled | GV:257; W1 q9 |
| 2.2.18 | The API page's example uses black at opacity 0.3 under clear glass. | settled | GV:258; W5 q3 |
| 2.2.19 | The two published values disagree (0.35 and 0.30). T12 shows the difference: white becomes 0.65 or 0.70, a difference of 0.05 of full scale at most. | settled | GV:259; T12 |
| 2.2.20 | No dimming layer when the content is already dark, or under standard media controls, which provide their own. | settled | GV:260; W1 q10 |
| 2.2.21 | Small clear elements may use localized dimming so the rest of the content keeps its vibrancy. | settled | GV:261; W12 q13 |
| 2.2.22 | The value and colour of the media controls' own dimming layer, and which of 0.35 / 0.30 the system itself uses, are not recorded. | open | GV:262; G2 |

**What Localica does.** Clear glass is offered, at its own step. The dimming layer under it, over bright content (2.2.17, 2.2.20), is 0.35, the design guideline (2.2.17), over the 0.30 of the API page's example (2.2.18). Until that step the app has regular glass only. (LEAD decision of 2026-12-25 (one-model-questions-1225), a choice and not a recovered fact; CONFLICTS.md, item 7)

## Tint

The colour model is 2.5.5 in [01-color-filter.md](01-color-filter.md).

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.5.1 | Untinted glass has no colour of its own; it takes colour from the content behind. Tint marks prominence and is what prominent buttons use. | settled | GV:321; W2 q1; W7 q3 |
| 2.5.2 | Tint recipes: text, default, chiclet, adaptiveColor, controlCenter. The constructor picks chiclet for app icons and widgets, Control Center for that base, text when a payload is present, default otherwise. | settled | GV:322; E3 TI01–TI12 |
| 2.5.3 | With F[10] clear, one tint group is emitted per tint, each with opacity 1 and the tint's tags as its shape filter; an empty list emits none. With F[10] set only the last tint is used. A colour of alpha 0 is a present colour. | settled | GV:323; E3 TI02; G19 (F[10]) |
| 2.5.4 | Empty list with F[10] set: fallback, text only (not text subvariants 15 to 18, and never with F[2]): white in dark, black in light, alpha 0.1. The record calls it a fallback, never evidence of a live tint. | settled | GV:324; E3 TI03; G19 (F[10]) |
| 2.5.6 | Dodge fill: q = min(channel × fillOpacity, 255/256); factor 1 + q/(1 − q). | settled | GV:326; E3 P13 |
| 2.5.7 | A tint colour "generates a range of tones that are mapped to content brightness underneath"; tinted glass "automatically adapts to a vibrant version". | settled | GV:327; W12 q19; W13 q4 |
| 2.5.7a | The recorded law behind that sentence, default recipe. With (H, S, L) the tint in HSL, a its alpha and p the tinting opacity: (1) F[1] clear: the tint's RGB is ignored and a hue-zero YCC matrix (black, white, saturation) dark (0.1, 1.1, 0.7) / light (−0.1, 0.9, 0.7) is used. (2) S = 0: black 0.95 L, white L + 0.1 (1 − L), saturation 1. (3) otherwise two colours: dark A = HSL(H, 0.95 S, 1.1 L), B = the tint, YCC (0.15, 0.75, 0); light A = the tint, B = HSL(H, 1.2 S, 0.6 L), YCC (0.15, 1, 0). | settled | GV:328; E3 TI05 |
| 2.5.7b | Composition for case (3): the backdrop is reduced to luma y (saturation 0), then t = (y − b)/(w − b) with (b, w) the YCC black and white, then each channel = lo + (hi − lo) t with lo = B and hi = A; the alpha diagonal is multiplied by a p. So a backdrop at luma b shows colour B, a backdrop at luma w shows colour A, and the map is linear between and beyond (it is not clamped in the matrix). The backdrop is the finished picture below the tint, blurred and bent, with face and fill (2.0.8), not a flattened page: its colours go, its light and dark stay. T13 evaluates it for the example tint of contract V27 (light) and V28 (dark) and reproduces their lo, hi, slope and bias, and the constant column of V27's final matrix (0.4659, 0.0635, 0.1976 at y = 0). | settled | GV:329; E3 TI06, TA02; contract V27–V31 (arithmetic expectations); T13; TN 3 |
| 2.5.7c | Other recipes. Chiclet dark: A = the tint with its alpha, B = black mixed with 5 % of the tint, YCC (0, 1, 1 − a); chiclet light: A = the tint, B = HSL(H, S, 0.475 L), YCC (0.5, 1, 0.5). Control Center: A = HSL(H, S, L + 0.15), B = HSL(H, S, 0.7 L + 0.15), YCC (0.15, 0.9, 0). adaptiveColor with S > 0: RGB diagonal 0.5 with translation equal to the tint RGB in dark and the tint RGB − 0.5 in light, alpha a p, no YCC step. Text: A = the tint, B = HSL(H, 1.2 S, 0.6 L), YCC (0.5, 1, 0.5), or (0.6, 1, 1) with F[2]; then a text step with two offsets, negative and positive: (−0.25, +0.25) with no frost value, else −0.3 f − 0.1 (1 − f) and 0.3 f + 0.05 (1 − f). With S = 0 the matrix is replaced by the RGB identity plus the equal translation (1 − L) × negative + L × positive, alpha identity. Otherwise T = the identity with an RGB translation of the positive offset in dark or the negative in light, and the result is (1 − a) T + a × the previous matrix. The tinting opacity p is not used in the final text result. HDR limit: only the single-last or fallback group (2.5.3, 2.5.4) of a text case with F[15] clear sets the group's maximum colour component, to max(highlight white preference, 1); other recipes and the per-tint groups do not. | settled | GV:330; E3 TI07–TI11; G19 (F[15]) |
| 2.5.7d | Gradient and attachment: the tint gradient is opaque white, opaque white, transparent white at the three tinting distances, −1, 0 and 10, negative inside: so full strength everywhere inside the outline, and a fade only from 0 to 10 outside it, which 2.5.9 cuts off; the matrix is attached as a backdrop-aware colour matrix; the foreground style provider reuses the same matrix law with opacity 1. | settled | GV:331; E3 TI04, TI02, TI12; TN 2 |
| 2.5.7e | Still not recorded: how the compositor applies that matrix (colour space and profile conversion; the record calls TI06 a CPU helper only), and the hue-rotation parameter of the colour model, for which the record says that no nonzero-hue or GPU colour law is claimed. What it works on is known: 2.5.7b. | open | GV:332; G8; E3 TA02; MATERIALS.md:158 |
| 2.5.8 | Fixture V0 carries a tint record (opacity 1, distances (−1, 0, 10)) and emits no tint group. The third distance is 10 with F[25] clear, the fixture's value, and 0 with F[25] set (contract V35). F[25] is "sharp tinting", options bit 25; nothing in UIKit or SwiftUI was found to set it, so 10. | settled law, input open | GV:333; CM S32; CONTROL-CONTRACT.md RC11; contract V35; BR97, BR29; TN 2 |
| 2.5.9 | **Tint mask.** The part of the tint outside the outline (2.5.7d) is cut off by a mask in the button's shape, so the fill is even, with no fade towards the edge or the middle. At the inspected caller a mask is requested when the tint substrate is the layer substrate (an absent substrate counts as that) and F[7] is set, and it is needed only when the largest tint distance is above 0. A preference (SolariumTintMask) then selects pass-through composition with an opaque shape mask, or a compositing group with a white shape child; without a needed mask the composition is pass-through. The raw blend values of the record are not restated. F[7] is set, unless options bit 7 or 8 or the preference SolariumBackgroundFilter says otherwise. The mask gives the tint a layer group of its own; the surfaces around the group are drawn into it before the matrix runs, so the group does not hide the page. | settled law, input open: both preferences were read as absent, and what sets the two bits is open (G19) | GV:334; E3 CONTROL-CONTRACT.md RC18 (:230); MATERIALS.md:181; E3 TG01–TG03; BR98; G19; TN 2, 3; CONFLICTS.md, item 59 |

T12 and T13 of [tables.md](tables.md) give worked values for dimming and tint; a button's tint over its own glass, light and dark, on and off, is in [13-buttons.md](13-buttons.md).

## Open here

What a public clear effect resolves to (G1); the media controls' dimming (G2); the colour space of the tint matrix (G8); the tint flags (G19).
