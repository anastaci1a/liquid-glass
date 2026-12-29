# Controls and other families

Everything that is glass but not the ordinary regular or clear surface: the moving lens of a control, the slider thumb, the loupe, and the recipes derived from regular or clear. Also pieces of the system as they are at rest: the tab bar, the switch and the slider, the buttons of an alert. None of these is needed for the first pieces.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Slider and switch thumb is glass only while held (1.4.8) | Partly: `ui/GlassControlScene.kt:18-19, 95`, blur 0 and depth 1.35 × thickness | The tuple below; 2.15.1 to 2.16.15 were not compared |
| Selection lens (1.4.9) | A lens of its own, `ui/SelectionLens.kt:27, 31` | The tuple below, the mark at rest (2.8.7) and its motion (2.10.1 to 2.10.10) |
| Dock, chiclet, Control Center, monogram, text, scrim, tab | No | Not planned |
| Scrolling | Main's own scrolling | Reference only |

## Control, slider and loupe

Settled, except that the flag branch of 2.3.2 is "settled law, input open".

| # | Parameter | control (14) | slider (15) | loupe (13) | Source |
| --- | --- | --- | --- | --- | --- |
| 2.3.1 | Blur (tuple); the slider's course and unit: 2.3.26 | 0 | 2 | 0 | GV:270; E3 R40, Q08, Q09, R41; LE §2 |
| 2.3.2 | Blur on the layer route | 0 when F[1] is set and F[2] clear, the fixture's flags; with F[1] clear 5 + 5·clamp((M − 48)/72, 0, 1), or 200 with Reduce Transparency; doubled when F[2] is set and the subvariant is outside 1 to 3. F[1] is true only as an environment default. In an active window with the default elevation F[2] is clear; that a live control lens has that elevation was not read (G18). | same helper | same helper | GV:271; E3 X10, N05–N10; BR39; A N01, N04 |
| 2.3.3 | Inner refraction (nH, nA) | (0.1, −0.25): at m = 48 (4.8, −12) | (0.1 × 1.8, −0.25 + −0.25) = (0.18, −0.5): at m = 48 (8.64, −24) | (0.095, −0.3): at m = 48 (4.56, −14.4) | GV:272; E3 R40, Q08, Q09, R41; T2 |
| 2.3.4 | Inner refraction under Reduce Motion or Reduce Transparency | both 0 | both 0 | both 0 | GV:273; E3 X11 |
| 2.3.5 | Outer refraction | 0, opacity 0 | 0 | 0 | GV:274; E3 X11 |
| 2.3.6 | Backdrop scale | 1 | 1 | 1 (the loupe uses the control leaf, which writes it) | GV:275; E3 B01; CONTROL-CHAINS C13 |
| 2.3.7 | Face | (opacity 1, black 0, white 1, saturation 1); white fill of alpha 0, present; no dodge or burn fill | black 0.1 | as control | GV:276; E3 CT01, B01 |
| 2.3.8 | Shadow | height 0; amount min(0.25 M, 75); blur 0; radius 8; offset (0, 7); opacity 0.1; YCC (0, 1, 1); black fill of alpha 1, present | opacity × 1.8 = 0.18; tinted (2.3.11) | as control | GV:277; E3 CT01, S01–S04, B02; T4 |
| 2.3.9 | Bleed | 0; stored blur min(0.35 M, 120) | same | same | GV:278; E3 CT01 |
| 2.3.10 | Highlights | curvature 0.8; YCC dark (0.6, 1, 1.2), light (0.9, 1.25, 1.2); gray 0.2 dodge | key YCC (0.2, 0.5, 1.2), tint as burn fill at alpha × 0.5, (curvature, spread, amount) (1, π/2, 0.5); fill (1, 3.490658503988659, 0.25) | as control | GV:279; E3 S01–S04, B03–B06 |
| 2.3.11 | Tint | none | control tint, fallback sRGB (0, 0.4779999852180481, 1, 1); shadow takes the tint's hue with saturation × 0.25, lightness 0.45, alpha 1 | none | GV:280; E3 B02, B04 |
| 2.3.12 | Content lens tuple. Lengths are coefficients × m. For control and slider the aberration works on the picture behind the lens, not on its content (2.3.22; CONFLICTS.md, item 43), and with height 0 the whole amount holds everywhere, because the inset 5 m/9 lies deeper than the middle (2.3.24). For the loupe neither was read; its inset 4 m/17 lies before the middle. | content height 0.2 m, amount −0.25 m; aberration height 0, amount m/19, inset 5 m/9; edge start −0.2 m, end 0; angle −0.2617993877991494 rad (−15°); edge opacity (1, 0); foreground refraction all 0 | content height and amount both 0; every other lens field inherited from control | content 0.2 m and −0.25 m kept; overrides: aberration amount 0.012 m, inset 4 m/17, edge start 0, end −0.135 m, angle 0.2007128639793479 rad (11.5°) | GV:281; E3 R42–R44 (control), Q08, Q13 (slider), R45, Q13 (loupe); LE §1 |
| 2.3.13 | Displacement and content lensing | both inserted by the shared clear-glass view, values in 2.3.27; lifted Reduce Transparency forces displacement amount 0 | same | the loupe's initializer inserts the content-lensing option when a preference getter returns true; the live value of that preference is unresolved | GV:282; E3 N13–N16, N24, W02; G12; LE §3 |
| 2.3.14 | Loupe decorations (drawn by the owner, not the material) | n/a | n/a | inner shadow opacity 0.13, offset (0, 11/3), radius 20/3; outer shadow opacity 0.00496, offset (0, 11), radius 20/3; highlight parent alpha 0.08; dark border width 16.2392; gaussian blur 10/3 | GV:283; E3 W03–W06 |

**Adaptivity and shared processing of the tuples.** The tuple values above are intermediate endpoints, not final output: the control dispatcher builds the tuple, runs the control leaf and then calls the shared processing of 2.0.3 with the original pass flags and no skip mask. The loupe and the slider end the same way. [GV:285]

| # | Claim | Tag | Source |
| --- | --- | --- | --- |
| 2.3.15 | The control, slider and loupe routes call shared processing with the caller's pass flags unchanged, so both the adaptation guard and the environment guards of 2.0.3 and 2.0.3a apply to them. | settled | GV:289; E3 CT02; MATERIALS.md:26; CONTROL-CHAINS C13–C15 |
| 2.3.16 | The layer route supplies pass flags 0x06 or 0x0e. Adaptation is applied only with 0x0e (bit 3 set), a luminance supplied and F[24] clear. Bit 3 is set when the resolved distance is at most 64 and F[16] is set (2.0.3d, conditional; a bound on the resolved distance that holds for dynamic and automatic sizes alike). | settled | GV:290; E3 X01, N04; MATERIALS.md:31; A N19 |
| 2.3.17 | Record used: pass bit 1 is set on this route, so the common record (2.1.17 to 2.1.19) applies when (F & 6) == 2, the fixture's flag pair; otherwise the third record (2.1.17a). Which of the two a live control lens takes follows from the flag pair (2.3.2, G18). Then the accessibility override (2.1.21). | settled law, input open | GV:291; E3 AD03, AD04, AD06; BR54 |
| 2.3.18 | Effect on the tuple when applied: face black and white move from (0, 1) to the clamps of 2.1.17; the face fill (white, alpha 0, present) takes the face map of 2.1.18; the shadow fill (black, alpha 1, present) takes the shadow map of 2.1.19, in both appearances because the control shadow fill is present in both. | settled | GV:292; E3 AD01, CT01, S01; T5 |
| 2.3.19 | Environment helpers: none with the fixture's flags (F[1] set, F[2] clear). With F[1] clear the first helper (2.0.3b) runs and gives the blur of 2.3.2 and zero shadow opacity; with F[2] set the second (2.0.3c) runs. Which holds on a live control lens follows from the flag pair (2.3.2, G18). | settled law, input open | GV:293; E3 N05, X10; 2.0.3a; BR39 |
| 2.3.20 | Whether a live control lens is given pass 0x0e and a luminance is not recorded: the producer of bit 3 is recorded conditionally (2.0.3d), its live inputs are not, and no live adaptive loop is claimed by the contract. | open | GV:294; G3; E3 CONTROL-CONTRACT.md:540; BR55 |

Role, from the published side: this is the "transient interactive element" of sliders and toggles (P, W1 q3). [GV:296]

Every element keeps the regular button's recipe (C-rows of [02-refraction.md](02-refraction.md)) until its own glass step; it gets a recipe of its own only together with that step. (LEAD decision of 2026-12-25 (one-model-questions-1225), a choice and not a recovered fact; CONFLICTS.md, item 8) These tuples are the recorded values for those steps. What is still unknown is in [12-open.md](12-open.md); for the switch and the slider G56 to G59.

## The edge of the clear lens, from bottom to top

What the mark of the tab bar and the thumbs of a switch and a slider draw while they are lifted. With the bend of the lens (2.3.3) and its face, shadow, highlights and tint (2.3.7 to 2.3.11), content slider for the thumbs and control for the mark, this section is enough to draw it. m is the short side of the lifted lens, depth the distance inward from the outline, x runs to the right and y down.

| # | Layer or law | Value | Tag | Source |
| --- | --- | --- | --- | --- |
| 2.3.21 | **Order**, from the bottom | the page, for the tab mark alone bent once already (2.3.29); the shadow (2.3.8) and the bent, blurred picture; the tint (2.3.11); the split copy; the highlights (2.3.10); the lens's own content; the inner shadow | settled | LE §3 |
| 2.3.22 | **Split copy: of what** | The picture behind the lens, already bent, blurred and tinted, drawn a second time in seven samples. Never the lens's own content. On by default on all three lenses | settled | LE §1 |
| 2.3.23 | **Its strength** | s = max(0, 1 − depth/(.2 m)), times the coverage of the outline; all four channels are multiplied, then it is laid over the picture. Of the way from the outline to the middle: 0 % 1, 5 % .875, 10 % .75, 25 % .375, from 40 % on 0 | settled | LE §1 |
| 2.3.24 | **Its shift** | P = m/19 everywhere; only the strength falls inward. With g the outward direction of the edge, of length 1, and W × H the captured picture: shift x = P (cos 15° · g_y − sin 15° · g_x) W/H, shift y = P (cos 15° · g_x + sin 15° · g_y) H/W. So it runs mostly along the edge: upright lines that cross the top edge get coloured, lines along it hardly | settled; W and H: settled law, input open (G86), taken as the lens and m/19 more on every side | LE §1 |
| 2.3.25 | **Its seven samples** | The table below. The weights of each colour add up to 1 | settled | LE §1 |
| 2.3.26 | **Ring of blur, thumbs only** | Filter radius 2. Weight .25 · clamp(1 − depth′/10, 0, 1), depth′ being the depth after the bend; in the switch 15.5 in place of 10. r = 2 · 1.6 · pixels per point · weight, times 1.55 in the switch; the level follows from r by the blur law of [02-refraction.md](02-refraction.md). The bend fetches the outline's picture from deep inside, so the outline is sharp, a ring a quarter of the way in is soft and the middle is sharp. The tab mark has no blur | settled; the equal ends of the other ramps: settled law, input open (G86), taken as 0 inside | LE §2 |
| 2.3.27 | **Own content** (words, icons) | A bend of its own, not split: height 11.2, curvature 1, ovalization .5, amount 0 → −17.5; 0 with Reduce Transparency. The same two numbers on all three lenses | settled | LE §3 |
| 2.3.28 | **Inner shadow** | Black, cut to the pill: radius 0 → 3, offset 0 → 7 down, opacity 0 → .12. On all three; the switch shows it 1.55 times larger, 4.65 and 10.85 | settled | LE §3 |
| 2.3.29 | **The page below** | Tab mark only: height 36, curvature 1, amount 9 when lifted, no blur; the lens then bends it once more by 2.3.3. The thumbs of a phone do not have it | settled | LE §3 |
| 2.3.30 | **What grows with the lift** | On the spring of the lift, from 0: 2.3.27 to 2.3.29. With the opacity of the glass, min(1, 4p): split and blur, whose radius stays the same. P and the .2 m grow with m where the lens really grows (tab mark, slider); the switch's lens is drawn larger as a whole. All the same in light and dark | settled; in a stretch all of it is drawn along as a scale: open (G86) | LE §4 |
| 2.3.31 | **When it is off** | The split: with Reduce Motion and in a window that is not active. Reduce Transparency leaves it. There is no inner glow, and the contrast edge has opacity 0 | settled; the live window flag open (G18) | LE §1, §3 |

| Sample at | +1 | +2/3 | +1/3 | 0 | −1/3 | −2/3 | −1 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| red | 1/2 | 1/3 | 1/6 | 0 | 0 | 0 | 0 |
| green | 0 | 1/9 | 2/9 | 1/3 | 2/9 | 1/9 | 0 |
| blue | 0 | 0 | 0 | 0 | 1/6 | 1/3 | 1/2 |

(settled, LE §1; the position is a multiple of the shift)

Examples, computed from the rows above and not laws of their own: the distance in points between the centres of red and blue, which is 14/9 of the shift; the outermost samples lie 1.29 times as far apart.

| Lens | Top, bottom | Left, right | Diagonals |
| --- | --- | --- | --- |
| Switch, 58.9 × 38.75 | 4.54, of it .56 across the edge | 2.41, of it 1.21 across | 4.18 and 2.99 |
| Slider, 57.35 × 37.2 | 4.42 | 2.30 | 4.06 and 2.88 |
| Tab mark, 110 × 70 | 8.45 | 4.29 | 7.76 and 5.44 |

And the σ of the blur in points at 3 pixels per point:

| Way in | 0 % | 5 % | 10 % | 25 % | 50 % | 75 % | middle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Switch | 0 | .59 | .70 | .99 | .63 | .29 | 0 |
| Slider | 0 | 0 | .44 | .57 | .25 | 0 | 0 |

What can be left out at 3 pixels per point is a judgement from these sizes, not a reading: the slider's blur, the part of the split across the top and bottom edge of the thumbs, and the margin of the captured picture (at most 3.5 % of the split). Three samples in place of seven are not enough: on the tab mark, whose steps are 1.8, they show as doubles.

## Derived families

Settled. Each starts from regular or clear; only the overrides are listed.

| # | Family | Starts from | Overrides | Source |
| --- | --- | --- | --- | --- |
| 2.4.1 | Dock (2) | clear seed | blur map(M; 48…120 → 2 … dark 3 / light phone 2 / light other 3); inner (0.127, −0.42); outer (0.13, 0.42) at 0.2; shadow opacity dark phone 0 / other 0.05, light phone 0.1 / other 0.15; dark face black 0.075, white phone 0.95 / other 0.9, saturation 1.06, black fill alpha 0.1; light face black equal to the selected shadow opacity (0.1 on a phone), white phone 0.92 / other 0.9, saturation 1.05, white fill alpha 0.1; highlight YCC dark (0.3, 1.2, 1.3), light (0.65, 1, 1.2), no fills; Reduce Motion blur 8 / 8 and inner height 0; Reduce Transparency helper (1, 1) (2.0.5a); Increase Contrast white −0.35, saturation dark 0.7 / light 0.8; Button Shapes as 2.2.14; shared processing with 0x1380 added | GV:304; E3 DK01–DK06; T3 |
| 2.4.2 | Chiclet (3, 4) | regular recipe (pass bit 1 cleared, 0x1380 set) | shadow and bleed opacity 0; blur map(M; 90…235 → 1.4…4); inner (0.15, −0.65); outer (0.13, 0.35) at 0.5; face opacity 1, dark (0.05, 0.3, 0.8), light black 0.12, saturation 1.2, white 0.8 (1 when F[13] or F[18]), transparent black fill; Reduce Motion blur 5.6…8 and inner height 0; Reduce Transparency helper (1, 1); Increase Contrast white −0.35, saturation dark 0.7 / light 0.8; after conversion the highlights are replaced unconditionally by YCC dark (0.7, 1, 1.2), light (0.6, 1, 1.1) with no fills, so the Button Shapes colours and dodge fill do not survive while its spread, amount, opacity and HDR writes do; tinting opacity 1, distances (−1, 0, 0); shared processing with 0x1380 added | GV:305; E3 CH01–CH05; T3; G19 (F[13], F[18]) |
| 2.4.3 | Control Center (8), phone | clear seed | blur 0.5 over the inherited domain 48…120; first blur distance −0.466667 m; inner (0.116667, −1); outer (0.116667, 0.173333) at opacity 0.3; face black 0.2, white 1.1, saturation 1.6, no fills, opacity 1; scale 0.5; shadow and bleed opacity 0. Reduce Motion: inner height 0, blur (a, b) → (4 a, max(2 b, 4 a)), which is 2 / 2. Reduce Transparency: helper (1, 1), then both blur endpoints 10. Button Shapes: as 2.2.14 but HDR white 1 and the per-base opacity always written (this family's bare base 7 gives 1). Increase Contrast, applied last: face black +0.2, saturation 0.8, white kept. Shared processing with 0x1380 added. | GV:306; E3 CC01–CC03, CC06; T2, T3 |
| 2.4.4 | Control Center subvariants 13, 14 (and idioms other than phone, mac, pad) | clear leaf called with pass bits 1 to 3 cleared | Parameters blur radius max(radius, 6); face (opacity 1, black 0.15, white 0.7, saturation 1.4) with a white fill of alpha 0.04. Reduce Transparency: Parameters radius 20; face black dark 0.1 / light 0, white dark 0.5 / light 0.65, saturation dark 0.7 / light 0.9. Increase Contrast: white − dark 0.3 / light 0.1, saturation dark 0.7 / light 0.8. Shared processing with 0x1380 added. The mac and pad numeric recipes are declared omissions of the record. | GV:307; E3 CC01, CC04–CC06 |
| 2.4.5 | Monogram (12) | clear, then direct parameter writes, no later common pass | blur 0; inner (20, −50) fixed lengths; outer (16, 10), distances (4, −1), opacity 0; shadow and face opacity 0; shadow offset (0, 2.6), blur 20; highlights YCC (0.25, 2, 1), white fill alpha 0.5, height 3.5, curvature 1, spread 0.8726646259971648, key/fill opacity 0.8 / 0.7; lens edge opacities 0. Bleed: blur, both distances, amount, height and YCC black set to 0, saturation 1, darken blending in light only; opacity, YCC white and fills kept from the incoming payload (the record adds that these writes do not prove an optional bleed payload survives). | GV:308; E3 MN01–MN09 (bleed: MN03) |
| 2.4.6 | Text (5), general route. **Partial for the special subvariants 15 to 18 and 33: they have their own recipes in the record, which are named here and not restated.** | own recipe | "By default" in this row is the record's name for the case of the recipe's switch with neither frost endpoint and F[2] clear; it is not a statement of which case a live surface takes (G11, G18). Blur 3 by default, 1 at frost endpoint 0, 10 at endpoint 1, 16 when F[2]; distances (−0.5 m, −1, 0, 0, 0); scale 0.25; content opacity 1; outer refraction zero. Inner refraction: amount maps slope −20 / intercept −50 by default and at endpoint 1, −20 / −80 at endpoint 0; height maps slope 0 / intercept 6; F[2] zeroes all the maps, so the ordinary height is 6 and the F[2] height 0; these are maps over the text dimensions, not coefficients of m or M. Face: opacity 0 by default and at both endpoints, 1 with F[2] (0 again with F[18]); no face fills; two YCC records, the first selected when a luminance is present and ≤ 0.5, the second when it is absent or higher: default and endpoint 1 (0.5, 1, 1) and (0, 0.8, 1); endpoint 0 (0.2, 1, 1) and (0, 0.75, 1); F[2] (0.6, 1, 1) for both. Bleed, default and endpoint 1: amount 64, height 8, blur 40, opacity 1, distances (1, 0), YCC (0, 1, 1), a transparent white normal fill, no darken blending; endpoint 0 and F[2]: zero bleed. Highlight spec: key and fill opacity 1 (0 with F[2]); height map (0, 0.75), (0, 1) at endpoint 0 and with F[2]; spread map (10, 50) degrees, (−10, 60) with F[2]; a helper then supplies defaults and the appearance and accessibility overrides, so these are not final highlight inputs. Highlight YCC (0.4, 0.6, 1.5) with gray 0.6 dodge when luminance is absent or high, (0.9, 1, 1.5) with gray 0.25 when ≤ 0.5. | GV:309; E3 TX01–TX08, TH01–TH03, TS; G19 (F[18]) |
| 2.4.7 | Scrim seed (bare base 5; reached by 1.4.11 or the options bits of 1.4.12) | own recipe, written as Parameters directly; exclusions with the original pass flags; no shared processing | scale 1; update rate 0; content opacity 0 only for options bit 24; blur 0 with weights (1, 0.2, 0.2, 0.4, 0.4) and opacity 0; no refraction; shadow offset (0, 8), all else 0; face opacity 0; highlight opacities 0; foreground lens refraction (16, 0, −3.3), aberration (0, −5, 0), angle π/2, edge distances (0, 0), opacities (0, 1); tint opacity 0, distances (−1, 0, 10) | GV:310; E3 SC01–SC06; MATERIALS.md:148; CONTROL-CHAINS C20 |
| 2.4.7a | Scrim family (the selected scrim builder around that seed), over its supplied dimension D | scrim seed and its exclusion pass | scale 0.25; blur map(D; 48…120 → 4…6); Reduce Motion (F[5], pass bit 9 clear) 16 / 16, then Reduce Transparency (F[4], pass bit 7 clear) 15 / 15; five distances 0, weights and opacity 1; face opacity 1, dark YCC (0.15, 0.6, 1) with a black fill of alpha 0.4, light (0.2, 0.95, 1) with a white fill of alpha 0.1. Reduce Transparency, first: dark (0.05, 0.5, 0.7) with black fill alpha 0.3; light (0.15, 0.86, 0.9), fill kept. Increase Contrast, next: dark white −0.5 and saturation 0.7; light black +0.5 and saturation 0.8. Button Shapes (F[23], pass bit 12 clear): key opacity 1, fill opacity stays 0; key black/white dark (0.9, 1) / light (0, 0.05) when (F & 6) == 2, otherwise dark (0.6, 0.93) / light (0.05, 0.35); key dodge opaque black; HDR 1 with F[15], otherwise the supplied highlight white. No second exclusion pass. The record leaves the actual selection for an ordinary button and the live scene values open (G9, G16). | GV:311; RA SCRIM-CONTRACT.md (RA-V28, RA-V29); CM line 100; T3; G9, G16; G19 (F[15]) |
| 2.4.8 | Tab (bare base 18, subvariant 0), adaptation record | common adaptation record (2.1.17 to 2.1.19), then | dark: face fill map(l; 0…0.7) with the constant output 0.15 when F[1] is set, 0.07 otherwise; black lowerLimit 0 with offset −1 and white upperLimit 1 with offset +1, so face black 0 and white 1 for l from 0 to 1. Light: the common face map kept; both offsets −0.05, so with automatic frost black max(0.1, l − 0.20) and white min(1.03, l + 0.40) with F[1] set, upperLimit 1 with F[1] clear. Reduce Transparency: limits dark (0.1, 0.5) / light (0.85, 1) with offsets (−1, +1), shadow map outputs 0.3 with the reversal and continuation kept. Increase Contrast: dark white upperLimit −0.5, or light black lowerLimit +0.5; with Reduce Transparency the direct values 0 and 1.35. A builder record; its application to a live luminance sample is not recorded. | GV:312; RA FINDINGS.md:108; TAB-CONTRACT.md; RA-V31, RA-V33 |
| 2.4.8a | Tab, accessibility before adaptation | tab seed (common or alternate by F[1]) | Button Shapes without Increase Contrast, on base 18: HDR white 1 and key and fill opacities dark 0.4 / light 0.2. Reduce Transparency: blur 10 / 10; face YCC dark (0.1, 0.5, 0.7), light (0.85, 1, 0.9); white fill with alpha at least 0.15. Reduce Motion applies its blur override before Reduce Transparency. The tab keeps the shared key and fill highlight opacity 1 (the scrim zeros them). | GV:313; RA FINDINGS.md:102, :112; TAB-CONTRACT.md; RA-V30, RA-V32 |
| 2.4.8b | Tab, common tail |  | the tab adaptation is applied only when the incoming pass bit 3 is set and bit 11 clear; shared processing is then entered with 0x1be0 added, which prevents a second application; luminance application as 2.1.16 (no missing fill is created) | GV:314; RA TAB-CONTRACT.md; RA-V34; CM lines 100, 549, 551 |
| 2.4.8c | Tab, seed numbers (backdrop scale, blur map, face YCC and fill, highlight header) |  | not stated as values anywhere in the sources read. The record says only that numeric checks cover those fields; its receipt holds case hashes and traces, no field values. So the tab seed numbers are untraced here, not verified. | GV:315; RA FINDINGS.md:102 (RA-V30); G9 |

## Special routes of regular

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.1.26 | **Alternate regular seeds: chosen with pass bit 1 set when (F & 6) != 2 (contract V4, V5, V6; the fixture V0 has pass bit 1 set and (F & 6) == 2 and takes the common seed, and so does an ordinary surface in an active window, G18); one builder for exact bare base 19, one for every other payload.** both start from the common seed and keep the inner coefficients and clamps; outer height, amount and opacity 0; shadow and bleed opacity endpoints 0; five blur distances 0 and weights 1; blur map(M; 48…160 → 6…12) for bare base 19, 2…4 otherwise; reduced frost 1, or 0 with the same preference as 2.1.2; no frost 1. Face, bare base 19 with F[24] clear: dark YCC black/white (0.15, 0.3) with a transparent black fill; light (0.8, 0.96) with a gray 0.96 fill of alpha 0.04; with F[24] set the common face is kept. Face, other payloads: dark keeps the common black/white with a black fill of alpha 0.35 when F[24] is clear, and takes black 0.4 when F[24] is set; light white 0.95 (0.75 when F[24] is set) and, with F[24] clear, a white fill of alpha 0.35. Regular glass below a sheet that dims takes the seed for other payloads (2.17.33). | settled | GV:213; E3 Q04, Q05, V04; T3; GP §6 |
| 2.1.26a | **Alternate regular leaf: resolved bare base 2, chosen after the subvariant 4 delegate and before the primary route.** calls the common regular recipe with pass bit 1 cleared, so the common seed of 2.1.1 to 2.1.11 applies; shadow vibrancy map outputs become (1, 1); Reduce Motion as 2.0.4; Reduce Transparency helper (0, 1) (2.0.5a); Increase Contrast as 2.1.22; Button Shapes: spread π, light amount 0.2, q = F[1] clear only, the same black/white pairs, opaque black dodge, and if contrast did not run HDR white 1 with opacities dark 0.4 / light 0.2 and no per-base table; shared processing with pass mask 0x1380 added; no late tail (2.1.12) | settled | GV:214; E3 J01–J03; MATERIALS.md:23, :76 |
| 2.1.27 | **Bare base 19 adaptation.** black/white limits and offsets dark (0.07, −0.1, 0.8, 0.3), light (0.3, −0.2, 0.97, 0.55); face fill map dark (l; 0…1 → 0…0), light (l; 0.3…1 → 0.04…0.04), so the fill alpha is 0 in dark and 0.04 in light; the shadow map of 2.1.19 is kept | settled | GV:215; E3 AD05; T5 |
| 2.1.28 | **Subvariant 12 with pass bit 1 set (priority over the alternate seeds).** common seed with scale 1, blur opacity 0 and blur endpoints and distances 0; face black 0, white 1, saturation 1, opacity 1, no fills; shadow and bleed stay as the common seed; the Increase Contrast and Button Shapes overrides still apply | settled | GV:216; E3 Q04, V08; MATERIALS.md:52 |
| 2.1.29 | **Subvariant 4 delegate (pass bit 1 set; highest priority).** environment copied with the light colour scheme; regular recipe called with pass bit 1 cleared and 0x1380 set; shadow, bleed and outer opacity 0; blur 2…3.5; weights (1, 0.35, 0.5, 1, 1); face (opacity 1, black 0.2, white 0.5, saturation 0.7) with a transparent black fill; Reduce Motion blur 8 / 8 and inner height 0; Reduce Transparency helper (1, 0); Increase Contrast white −0.35 and saturation 0.8; highlight YCC (0.15, 1, 1.5) with an opaque gray 0.4 dodge; update rate 1/30 (its time unit is open in the record); shared processing with the original pass flags; no late tail | settled | GV:217; E3 J01, J04–J07; MATERIALS.md:76 |
| 2.1.30 | **Bare base 1 / subvariant 19 delegate. In this row "x / y" means F[2] clear / F[2] set unless the pair is labelled light / dark.** regular recipe called with pass bit 1 cleared, then: blur constant 1 / 2; first and fifth blur distances −43 and 172; inner clamps made equal, which forces height 13.33 / 5 and amount −40.66 / −18 (Reduce Motion's zero of the normalized height does not undo this); outer (0.136 M, 0.218 M), opacity × 0.7 when F[2]; face black 0, white 1 / 0.86, saturation light 2 / dark 1.2, fill light white alpha 0.75 / dark black alpha 0.6; only when F[2]: shadow opacity map(M; 28.8…96 → 0.15 … light 0.3 / dark 0.24) reversed, shadow radius × 0.6, bleed opacity 0, highlight opacities × 0.4; Reduce Motion blur 4 / 8; Reduce Transparency helper (0, 1) and the whole refraction zero; Increase Contrast and Button Shapes as 2.1.22, with opacities dark 0.4 / light 0.2 if contrast did not run; shared processing with pass bit 3 cleared and 0x13e0 set, so adaptation is disabled; no late tail | settled | GV:218; E3 DG01–DG06 (SUBVARIANT19-LEDGER); MATERIALS.md:78 |
| 2.1.31 | **Coplanar sidebar and inspector (factories 10, 11).** primary regular with pass bits 1 to 3 cleared; shadow radius 0; shadow offset (1, 0) / (−1, 0) | settled | GV:219; E3 CS01, CS02 |
| 2.1.32 | **Sidebar (factory 9).** ordinary regular, no recipe change | settled | GV:220; E3 CS01 |

## Tab bar

The floating bar of a phone in portrait (compact width, regular height). W is the platter's width, n the number of items, w = max(54, the widest item's own width). The motion of the mark is 2.10.1 to 2.10.10 in [08-press.md](08-press.md).

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.8.1 | **Glass.** Public regular: bare 1, subvariant 0, no tint, flexible. No size is set where the glass is made, so it is automatic, with a short side of 62. It gets a content-lensing option if a preference is on, whose live value was not read (G12) | settled; the size (no later writer was looked for): settled law, input open; the preference open | ED §2, reading 5 |
| 2.8.2 | **Height and corners.** 62, minimized 48. Capsule, radius 31, not concentric with the screen | settled | ED §2, readings 4 and 5 |
| 2.8.3 | **Side margin.** At least 21 on each side, the platter centred. With a search button or an accessory: at the leading side, 8 before the other | settled | ED §2, reading 4 |
| 2.8.4 | **Bottom margin.** max(21, home allowance), from the bottom of the bar | settled; the allowance of each phone open (G30) | ED §2, reading 4 |
| 2.8.5 | **Width.** 1 to 3 items: W = min(bar − 42, 48 + 32 (n − 1) + n w); 3 items 112 + 3w, with short labels 274. 4 or more: bar − 42 | settled; w of a real label open (G30) | ED §2, reading 4 |
| 2.8.6 | **Padding.** 1 to 3 items: 24 at the ends, 4 top and bottom, gap 32. 4 items: 24 at the ends; 5 or more: 15; both fill the width, with 12 added to each item's own width. A bar that hosts other elements fills the width with 1 to 3 items too | settled | ED §2, reading 4 |
| 2.8.7 | **The mark of the chosen tab at rest is not glass and has no edge light.** It is a backdrop at scale 0.25 with a blur of radius 2 and then a matrix M on rgb. Light: M B − 0.2, rows (1.185, −0.05, −0.005), (−0.015, 1.15, −0.005), (−0.015, −0.05, 1.195). Dark: M B + 0.135, rows (1.082, −0.113, −0.011), (−0.034, 1.003, −0.011), (−0.034, −0.113, 1.105). Gray B: light 1.13 B − 0.2, dark 0.958 B + 0.135 | settled | ED §2, reading 5 |
| 2.8.8 | **Frame of the mark.** 4 from the top, the bottom and the near end; 54 high, w + 40 wide (94 at w = 54); item i, from 0, starts at 4 + i (w + 32). Capsule, radius 27 | settled (1 to 3 items) | ED §2, readings 4 and 5 |
| 2.8.9 | **Scroll edge effect.** Yes, over the bar's room at the platter's height; with an accessory, up to the accessory's upper edge. Nothing else above the bar takes part. None of it if a container above has one. How it looks: [16-scroll-edge.md](16-scroll-edge.md), its place 2.18.15. The "style 2" with which the bar asks for it says that it is a bar, not how it looks (CONFLICTS.md, item 38) | settled | ED §2, reading 5; SE §2.5, §3.4; EO §3 |
| 2.8.10 | **Wide set**, when the width is regular, or when the height is compact and the bar at least 568 wide: side margin 38, bottom 20, height 44, minimized 44. The extra inset when minimized is 7 in the compact set and 0 here | settled | ED §2, reading 4 |
| 2.8.11 | **Hidden and shown.** No glass is set or removed, so nothing materializes. The bar moves by its frame, down by its own height and back up, or sideways with a push; one kind fades by opacity instead | settled; duration open (G81) | GA §4 |

## Switch and slider at rest

Neither is glass at rest; the thumb becomes the lens of 1.4.8 only while it is held or, on the switch, tapped. Under a finger and after it: 2.16.1 to 2.16.15 in [08-press.md](08-press.md). W is the length of the slider's track.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.15.1 | **Switch, shape.** Track 68 × 30, a capsule. Thumb a pill of 38 × 25, 2.5 from the edges, so its travel is 25 | settled | SW §1 |
| 2.15.2 | **Switch, track colour** (light / dark). On 52, 199, 89 / 48, 209, 88, which a set tint replaces; with Increase Contrast 36, 138, 61 / 48, 219, 91. Off 120, 120, 128 at .16 / .32; with Increase Contrast at .24 / .40 | settled; which switch class is taken: settled law, input open (G57) | SW §1 |
| 2.15.3 | **Switch, thumb.** White, in dark white at .85. No shadow | settled | SW §1 |
| 2.15.4 | **Slider, shape.** The control is 34 high. Track over its full width, 6 high, round ends, centred. Thumb a pill of 37 × 24, its centre at the start of the track + 18.5 + (W − 37) · fraction | settled | SW §3 |
| 2.15.5 | **Slider, colours.** Track black .1 in light, white .1 in dark. Thumb white in both. The shadow belongs to this white and goes with it on a lift (2.16.3): black .14, radius 5, offset (0, 1), cut out under the pill | settled | SW §3; GP §3 |
| 2.15.6 | **Slider, fill.** The tint, from the neutral value, normally the start, to the thumb's centre. Over the last 2 % at each end its edge slides from the thumb's centre to the end of the track, so 0 is empty and 1 is full | settled | SW §3 |
| 2.15.7 | **Slider, ticks and images.** Ticks: round dots 3 wide in the separator colour, about 4 to 7 below the track. Images at the ends: 11 from the track | settled; the place of the ticks computed | SW §3 |
| 2.15.8 | **Other sliders.** Without a thumb, a style of its own: track 7 high, 16.8 while held on .8/.4; ticks 4 wide inside the track, seen only while held and not at the ends. With the app's own thumb image: shown as it is, without glass, growth or shadow. With the app's own track images: an older kind of slider | settled | SW §3 |
| 2.15.9 | **Switched off**, both: the whole control at alpha .5, no touches | settled | SW §1, §3 |
| 2.15.10 | **Layers**, from the bottom. Switch: the track in one colour; the white pill; the lens. Slider: the ticks; a rounded clip that holds the track, then the fill; the lens, white at rest. One piece of glass in each. What lies below is drawn once and seen through the lens: no second set and no cut-out (2.10.9), and what lies below is bent by the thumb's own lens alone (2.3.3), without the further 9 of the tab bar's mark (2.3.29) | settled | SW §5, LE §3 |

## Fills and buttons on glass

A pill button on the glass of an alert is a fill drawn on the finished glass, not a second glass: no blur, no backdrop of its own, no edge light, no shadow, and no tint on the glass. D is the finished picture under it, encoded rgb per channel.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.9.1 | **System fills on glass.** Each of the four fills becomes a colour matrix on what lies below: identity with bias −1 (light) or +1 (dark), clamped to −0.75…1, mixed in by its level (light / dark): system 0.20 / 0.17, secondary 0.16 / 0.15, tertiary 0.12 / 0.11, quaternary 0.08 / 0.08. It does not react to Increase Contrast. Two conditions: the standard background prominence, and a preference that is on for ordinary apps. The four label colours are mapped too; every other colour stays flat | settled for the mapping, the matrix and the levels; the blend with what lies below: settled law, input open (G8) | PL Values, reading 1 |
| 2.9.2 | **Gray (secondary) pill** is the tertiary fill: light D − 0.12 (for D of at least 0.25), dark 0.89 D + 0.11 | settled for the fill and its matrix; the blend: settled law, input open (G8); the light amount open (G27) | PL Values, reading 1 |
| 2.9.3 | **Accent (preferred) pill.** Opaque, 0, 136, 255 light and 0, 145, 255 dark; an app tint replaces it. A preferred action that destroys keeps the gray pill and red words | settled | PL Values, reading 2 |
| 2.9.4 | **Words.** Flat colours. On gray 0, 0, 0 light and 255, 255, 255 dark; on accent white; red 255, 56, 60 light and 255, 66, 69 dark. Body style, medium; preferred semibold | settled | PL Values |
| 2.9.5 | **Disabled.** The pill is the gray one, also for the accent; words 60, 60, 67 at 0.30 light and 235, 235, 245 at 0.30 dark. A glass button has another rule, 2.12.10 | settled | PL Values |
| 2.9.6 | **Pressed.** Only the pill fades, there and back: 2.19.1 to 2.19.10 in [08-press.md](08-press.md), last column. For gray its opacity there composes to light D − 0.048, dark 0.956 D + 0.044, if the opacity acts on the filtered view | settled; the composition: settled law, input open (G8) | PL Values; PR §4 |
| 2.9.7 | **Shape.** Height at least 48, 16 in from each side, 8 between buttons; smallest width 2.17.6a. Corner half the height, at most 32 at accessibility text sizes, no continuous curve. Used only when the action's title is centred | settled | PL Values |
| 2.9.8 | **Increase Contrast** (light / dark): blue 30, 110, 244 / 92, 184, 255; red 233, 21, 45 / 255, 97, 101; disabled words at 0.70 / 0.55. The flat tertiary fill at 0.20 / 0.32; it matters only where the fill is flat (2.9.10) | settled | PL reading 2 |
| 2.9.9 | **Glass of the alert.** Regular variant 0, flexible, no tint; corner 34 continuous. Width 320; at accessibility text sizes, or if a button is wider than that, the short side of the screen − 36, at least 270. Height, scrolling and how the buttons stand: 2.17.6a to 2.17.6c | settled | PL Values; GP §4 |
| 2.9.10 | **Action sheet.** The same pill and the same colour rule, on regular glass (2.17.23). The inline style has no pill. Whether its gray is this fill or the flat one follows from 2.9.1 and was not read by itself. Flat tertiary fill: 118, 118, 128 at 0.12 light, 0.24 dark | settled; the gray: settled law, input open | PL Values, reading 2; OP §3; PR §4 |

## Scrolling

Partial physics, kept because a scroll element was read with the same solver family. Nothing is built from it.

| Parameter/law | Value | Boundary | Line |
| --- | --- | --- | --- |
| Rate selector | Finite input <.994 → .99, otherwise .998; nonzero adjusted rate wins | E6-R01/R02/D01 | CM:359 |
| Time normalization | τ=1 ms; λ=ln(r)/τ; h elapsed; v points/ms | Corrected C03; cached ln(r) itself dimensionless | CM:360 |
| Decay | P(z)=exp(z) if z<−.5 else 1+z+z²/2; q=P(λh); A=τr(1−q)/(1−r); x'=x+s v A, v'=qv | D03; do not replace polynomial or assume step subdivision invariance | CM:361 |
| Outside recurrence | b=P(−.01005 h/τ); x'=B+b(x−B)+b v A; v'=qbv | D05/C01/C02; recomputed interior position selects upper B; no remembered-crossing repair | CM:362 |
| Rubber band / inverse | B±c d R/(R+c d); B±dR/[c(R−d)] | R03/H03; inverse valid open range d<R, singular/tiny guards retained | CM:363 |
| Touch coefficient | .55; other input categories remain reference | R04/H08; event category selection open | CM:364 |
| Release join | .25 current+.75 previous if either previous axis nonzero | H02; not universal old-fling continuity | CM:365 |
| Paging core | Integer-ms substeps: u=(u+pull(target−x))friction; x=x+u, u=vτ | H09/C04; target/pull/friction/completion open | CM:366 |
| Full adoption | open | E6-U01–U13; partial physics evidence only, separate owner via LEAD | CM:367 |
