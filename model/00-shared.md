# Shared rules: variants, inputs and the order of evaluation

What every glass part relies on: which kinds of glass exist, which one a surface gets, what may change a recipe without being a new kind, and the order in which a recipe is evaluated. Row numbers are those of the glass source; "2.0.3" here is the same row it always was.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| One recipe evaluator, one drawing path (P2, P3) | One `LiquidGlassSurface` (`ui/LiquidGlass.kt:224-235`) feeds one lens kernel (`ui/LensRenderer.kt:160-266`) | The recipe itself: main has user settings (`navigation/NavigationModels.kt:113-146`), not variants, sizes or stages |
| Two public variants, regular the default in a capsule (1.1) | Capsule default `ui/LiquidGlass.kt:267`; one unnamed material | A clear variant |
| Variant chosen by the component, never by the screen (1.4) | Screens choose depth scales: `ui/LiquidGlass.kt:48-49`, `ui/SlidingTabs.kt:185, 295`, `ui/GlassMorph.kt:135, 434, 1068, 1232` | The selection rule |
| Accessibility branches (2.0.4 to 2.0.5a, 2.1.21, 2.1.22) | Reduced motion only (`ui/InterfaceMotion.kt:86-89`, `ui/LiquidGlass.kt:269, 278`) | Reduce Transparency, Increase Contrast, Button Shapes |
| A screen without headroom (2.1.13a) | No | The .97 on the glass, the shift of the shadow |
| Platform floor | Lens only on API 33 and later (`ui/LiquidGlass.kt:285, 315`) | nothing |

## Five responsibilities

The whole model is evaluated by five functions. A new surface adds a row of values, not another function.

| ID | Responsibility | Where its laws are | Source |
| --- | --- | --- | --- |
| P1 | Spring response and the pressed body | [08-press.md](08-press.md), [09-appear-disappear.md](09-appear-disappear.md), [10-popup.md](10-popup.md) | CM:54, 62-84 |
| P2 | Ordered evaluation of a material recipe | this file, then parts 01 to 07 and 11 | CM:55, 86-100 |
| P3 | Shape, lens and sampled background | [02-refraction.md](02-refraction.md), [01-color-filter.md](01-color-filter.md) | CM:56, 102-118 |
| P4 | Preparing and compositing the touch glow | [08-press.md](08-press.md) | CM:57, 120-132 |
| P5 | Scalar maps and timing requests | this file (notation below), [09-appear-disappear.md](09-appear-disappear.md) | CM:58, 134-144 |

## Notation

- **m** is the minimum distance of a surface (fallback 48). **M** is the minimum distance of the largest area (fallback m, else 48). Both are in material units; that one material unit is one point is not recorded (G7).
- **pixelLength** is taken as the inverse of the display scale, with no override. This is an assumption (BR120, G7); the fixture has 0.5.
- **F[i]**, **L[i]**, **pass[i]** are bit i of the environment flags, the allowed-layer mask and the pass flags. `(F & 6) == 2` means F[1] set and F[2] clear. That pair is the fixture's, and by the default elevation also that of an ordinary surface in an active window (activity and foreground flags, below).
- **map(x; a…b → c…d)** is linear and clamped: t = clamp((x − a)/(b − a), 0, 1), result c + t(d − c). "Reversed" swaps the outputs. An "upper continuation" follows the map with s(t) = t²(3 − 2t) over a stated further width to a stated result and then holds it. Angle spreads are interpolated in radians × 128 and divided by 128. (settled, CM:136)
- A **YCC triple** is (black, white, saturation). As an affine colour law: luminance slope white − black with bias black; chroma slope saturation with bias (1 − saturation)/2. (settled, CM:92)
- **dark a / light b** gives the value per appearance.
- **Frost** is automatic, reduced or none. **Options** is a word of bits; 16384 is bit 14.
- **Fixture** or **V0** is the one fully evaluated input: light, automatic frost, m = M = 48, pixelLength 0.5, F[1] set, options 0, content effect 0, pass flags 6, layer mask 0x6035f, no tint, no luminance. (settled, CM:170, S21; GV:187)

## Public level

| # | Claim | Tag | Source |
| --- | --- | --- | --- |
| 1.1.1 | The material has two public variants, regular and clear. | settled | GV:53; W1 q5; W12 q14 |
| 1.1.2 | SwiftUI adds a third value, identity: content is unaffected, as if no glass were applied. | settled | GV:54; W4 q2 |
| 1.1.3 | UIKit exposes the same two as styles: regular ("Standard glass effect style") and clear. | settled | GV:55; W10 q5 |
| 1.1.4 | Tint and interactivity are modifiers of a variant, not variants: `tint(_:)`, `interactive(_:)`, `tintColor`, `isInteractive`. | settled | GV:56; W4 q4, q5; W10 q3, q4 |
| 1.1.5 | Regular is the default of the glass effect modifier, in a capsule shape. | settled | GV:57; W7 q2 |
| 1.1.6 | The two variants "should never be mixed". | settled | GV:58; W12 q14 |
| 1.1.7 | Button configurations: glass (standard) and prominentGlass (tinted with the app tint). Clear and prominent-clear button configurations exist. What each one is made of: 2.12.2 | settled | GV:59; W13 q8; DN key D6 (not re-fetched); GB §1 |
| 1.1.8 | A user setting chooses a "preferred look" (the default clear look or a tinted look that increases opacity); it changes how both variants appear. It is a setting axis, not a third variant. | settled | GV:60; W1 q5; W15 q1 |

## Factory routes

All rows settled.

| UIKit variant | Name | Route | Role in the reference | E3 rows |
| --- | --- | --- | --- | --- |
| 0, or out of range | regular | primary regular, alternate regular or a delegate | default for bars, buttons, panels | GV:68; Q, V, J, DG, AD |
| 1 | clear | clear | over media | GV:69; X, Q, Z |
| 2 | dock | clear-derived | home dock | GV:70; DK |
| 3, 4 | appIcons, widgets | chiclet (regular-derived) | icon and widget plates | GV:71; CH |
| 5 | text | text | text-backed glass | GV:72; CS, TX, TH, TS |
| 6, 7 | avplayer, facetime | clear, with a distinct resolved identity | media and call controls | GV:73; X, Q, Z |
| 8 | controlCenter | Control Center | Control Center modules | GV:74; CC |
| 9 | sidebar | ordinary regular | sidebar | GV:75; CS01 |
| 10, 11 | abuttedSidebar, inspector | coplanar (regular, edge-attached) | panels that share a plane with the window | GV:76; CS01, CS02 |
| 12 | monogram | monogram (clear-derived) | contact monogram | GV:77; MN |
| 13 | loupe | loupe tuple | text selection loupe | GV:78; R41, R45, Q09, Q13, B01, W |
| 14 | control | control tuple | selection lens of segmented controls, floating tabs, sidebars | GV:79; R40, R42–R44, CT, S, X |
| 15 | slider | slider tuple | slider and switch thumb while held | GV:80; Q08, Q09, Q13, B |

Two further recipes are selected for content inside a glass surface rather than by the factory: **tab** (resolved bare base 18) and **scrim** (resolved bare base 5). Both are resolved identities, not subvariants of regular and not UIKit variant indices (E3 CS04 names scrim "bare index 5"; RA TAB-CONTRACT.md names "bare tab 18, subvariant 0"). CM S41 selects between them while the current regular subvariant is 0 (which one a live surface takes is open). Their recipes are recorded and are in [11-families.md](11-families.md): the scrim seed (E3 SC01–SC06), the scrim family (RA SCRIM-CONTRACT.md) and the tab family's adaptation, accessibility and common tail (RA TAB-CONTRACT.md, FINDINGS.md). Tab 18 is not the "bare base 19" of the alternate regular rows (2.1.26, 2.1.27); the two carry different adaptation records. [GV:82]

## Inputs that are not variants

Each changes the output of a recipe. None is a variant; turning one into a variant duplicates recipes.

| Axis | Values | Tag | Source |
| --- | --- | --- | --- |
| Size | m and M; recipes are maps over M (most often 48 … 160) | settled | GV:90; E3 MATERIALS.md:17, Q03 |
| Frost | automatic, reduced, none. Automatic is the fixture's value; no default is recorded. The encoding (automatic 0, reduced 1, none 2), the comparison of the trait frost with the variant's frost and an edge-layout producer that writes none or reduced are recorded; the live value is not. | settled law, input open | GV:91; E3 Q03–Q07, V01; BR30; A N79–N81; G11 |
| Appearance | dark, light (and tinted/other where a recipe says "other") | settled | GV:92; E3 V01; CM BR07 |
| Backdrop luminance | optional scalar, clamped to at most 1 | settled | GV:93; E3 AD01 |
| Tint | none, or one or more tint records | settled | GV:94; E3 TI01–TI12 |
| Interaction state | disabled/dimmed, highlighted, held, selected, idle, in that priority | settled | GV:95; CM S03 |
| Accessibility | Reduce Transparency (F[4] and F[24]), Increase Contrast (F[3]), Reduce Motion (F[5]), Button Shapes (F[23]) | settled | GV:96; CM BR01–BR04 |
| Increased diffusion | F[24], set by the environment's diffusion `increased` or a preference | settled | GV:97; E3 CT03, CT04 |
| Activity and foreground flags | F[1] = window appears active (W), true as an environment default unless a value is supplied; F[2] = options bit 6 or (W and not glassMaterialForeground). glassMaterialForeground is true when the trait `_glassElevationLevel` is not 0; the trait's default is −1. So an ordinary surface in an active window has F[1] set and F[2] clear, like the fixture. F[2] is set at elevation 0, which a sheet that dims writes on everything below it (2.17.33), or by options bit 6. | settled; any other writer of the trait and the live activity value open | GV:98; CM line 580; BR39; A N01, N04; ED §1, reading 3; OP §5; G18 |
| Shadow and tint-distance flags | F[6] (shadow amount and blur), F[22] (shadow radius), F[25] (third tint distance); all clear in the fixture, producers of the first two not recovered, that of the third: 2.5.8 | settled law, input open | GV:99; BR38, BR97; E3 CONTROL-CONTRACT.md:44; G19 |
| Container membership | group identity includes the variant id and the enabled bit | settled | GV:100; E5 :49, :81 |
| Preferred look | default clear look, or tinted | settled | GV:101; W15 q1; mapping open (G11) |

## Which surface gets which variant

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 1.4.1 | **Standard bars, sheets, popovers and controls.** adopt the material automatically; "most system components use" regular | settled | GV:107; W3 q2; W1 q6 |
| 1.4.2 | **Glass and prominent-glass buttons.** UIKit variant 0 (regular), flexible; prominent adds the resolved tint. The clear kinds, sizes and words: [13-buttons.md](13-buttons.md). If the system glass switch is off, no glass (2.7.2) | settled | GV:108; CM S02 (RC-C02, RD-V03); GB §1 |
| 1.4.3 | **Ordinary admitted control factories.** regular variant 0, options 16384, automatic size, no initial control tint; bare regular 1, subvariant 0 | settled law, input open | GV:109; CM S41, S20; G16 |
| 1.4.4 | **A glass effect built from a style.** stored glass if present; otherwise style 1 → variant 1 (clear), any other style → variant 0 (regular); then tint and interactivity are copied | settled | GV:110; E3 factory section (`UIGlassEffect.glass`) |
| 1.4.5 | **Components with much text, or where the background may hurt legibility (alerts, sidebars, popovers).** regular | settled | GV:111; W1 q6 |
| 1.4.6 | **Components floating over photos and video.** clear, only when all three hold: the element is over media-rich content, the content tolerates a dimming layer, and the content on the glass is bold and bright | settled | GV:112; W1 q4, q7; W12 q17, q18 |
| 1.4.7 | **Standard media playback controls.** factory 6 (avplayer) → clear route with its own identity; they "provide their own dimming layer" | settled | GV:113; E3 factory table; W1 q10 |
| 1.4.8 | **Slider and switch thumb.** glass only while interacted with; shared clear-glass view style 0 → slider (15), tint colour copied | settled | GV:114; W1 q3; W3 q4; W13 q9; E3 P04, P05, N13–N16 |
| 1.4.9 | **Selection lens of segmented control, floating tab bar, sidebar.** shared clear-glass view style 1 → control (14). In the tab bar the mark is this lens only while lifted (2.10.1); at rest it is not glass (2.8.7) | settled | GV:115; E3 N13–N16, N24; ED §2; TL §2, §6 |
| 1.4.10 | **Text selection loupe.** loupe (13) | settled | GV:116; E3 W01, W02 |
| 1.4.11 | **Content inside glass that inherits a style, when the current surface is regular subvariant 0.** tab (bare base 18) if the parent is regular and (parent options bit 6 is set or parent subvariant is 10); otherwise scrim (bare base 5); never bare primary 1 in that condition | settled law, input open | GV:117; CM S41 (line 190); G9, G16 |
| 1.4.12 | **Any configuration with effective options bit 5, or resolved options bit 21.** scrim: the first supplies bare index 5 in place of the named base, the second calls the scrim leaf before the base switch | settled | GV:118; E3 CS04 |
| 1.4.13 | **Content layer (lists, backgrounds, cards).** no glass; standard materials | settled | GV:119; W1 q2, q3 |
| 1.4.14 | **Glass on glass.** avoided; one floating layer. The system itself has no general ban (2.17.32; CONFLICTS.md, item 30), and the thumb of a switch or a slider becomes its lens on glass as on a page (2.16.3a) | settled | GV:120; W3 q7; W13 q10; LG 1 |
| 1.4.15 | **Which variant, subvariant and size a live menu, popover, sheet, alert, tab bar, bar button or search field resolves to.** Tab bar of a phone: regular, bare 1, subvariant 0, no tint, size automatic (2.8.1). Alert: regular variant 0, no tint (2.9.9). Bar button: regular, bare variant 0, flexible, a tint only for a prominent one, no size set by the button (2.13.1). Sheet, action sheet and popover on a phone: regular variant 0, no subvariant (2.17.10, 2.17.23). Menu: regular variant 0, not adaptive, flexible, flex variant 5. The others are not recorded | settled for the variant of the tab bar, the alert, the bar button, the sheet, the action sheet, the popover and the menu; the tab bar's size, the subvariant and size of the bar button and the menu, the size of the sheet, the action sheet and the popover, and the other surfaces open | GV:121; ED §2; PL Values; GB §7; OP §2, §3; ML 1; G16 |

Row 1.4.4 is the complete public-to-factory rule: the public choice only ever selects factory 0 or 1. Every other route is chosen by the system component that owns the surface, never by the surface's screen. [GV:123]

## What makes a surface change

Size change is 1.5.4 in [06-size.md](06-size.md).

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 1.5.1 | **Interaction on a thumb.** resting state is not glass; the element "lifts up into" glass while touched. A tap on a switch shows it too (2.16.8) | settled | GV:129; W12 q3; W1 q3; QT |
| 1.5.2 | **Backdrop luminance, small elements.** appearance adapts continuously and flips between light and dark | settled | GV:130; W12 q8; W2 q2; W13 q1 |
| 1.5.3 | **Backdrop luminance, large elements.** adapts but does not flip | settled | GV:131; W12 q9 |
| 1.5.5 | **Sheet moving from half to full height.** "transitions to a more opaque appearance": its glass is exchanged for a solid background (2.17.9, 2.17.11; CONFLICTS.md, item 31) | settled | GV:133; W3 q5; OP §2 |
| 1.5.6 | **System appearance.** dark and light recipes | settled | GV:134; W13 q2; E3 V01 |
| 1.5.7 | **Accessibility settings.** flag branches of each recipe (2.0.5, 2.1.21, 2.1.22 and the same rows of each family) | settled | GV:135; W12 q20; CM BR01–BR04 |
| 1.5.8 | **Preferred look setting.** more opacity in the tinted look | settled | GV:136; W15 q1; G11 |
| 1.5.9 | **Tint assignment.** tint records added; animatable with other glass properties | settled | GV:137; W13 q4 |
| 1.5.10 | **Effect set to nil / restored.** dematerialize / materialize ([09-appear-disappear.md](09-appear-disappear.md)) | settled | GV:138; W13 q6 |
| 1.5.11 | **Container membership.** members get "a uniform adaptation" | settled | GV:139; W13 q7; G14 |
| 1.5.12 | **A change of public variant on a live surface.** changes the group identity (variant id is part of it); the animation that carries the parameters is not recorded | settled; one value open | GV:140; E5 :49, :81; G5 |

## Order of evaluation

All routes run the same ordered stages (E3 MATERIALS.md pipeline table and :31): **Select → Construct → Convert → Shared processing → Adapt and exclude → Late override → Present and emit**. The order matters more than any single constant; a later stage overwrites an earlier one. [GV:146]

The order inside those stages: common seed, guarded alternate seed, motion, transparency, contrast, button shapes, conversion, luminance adaptation, exclusion and normalization, late regular override, optional tint. The late regular override is not followed by a second exclusion pass. The common pass word is p | 0x13e0, and the adaptation builder receives it with 0x1380 removed. (settled, CM:90)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.0.1 | Conversion doubles the mapped blur radius into the parameter record; the background filter halves it again. Radii below are the recipe ("Spec") values unless stated. | settled | GV:150; CM S23 (Spec 4/3 → Parameters 8/3 → witness 4/3); E3 MATERIALS.md:39 |
| 2.0.3 | Order of shared processing: luminance adaptation, then environment processing, then layer exclusion, then normalization. Adaptation is applied only when pass bit 3 is set, bit 11 is clear and a luminance is supplied; its builder is skipped when F[24] is set or for subvariants 1, 2 and 20. The primary regular route adds pass mask 0x13e0; other routes add their own masks (clear 0x1780 or 0x1380, 2.2.16); the control tuples add none (2.3.15). | settled | GV:152; E3 N04, AD01, CV01; MATERIALS.md:26, :31 |
| 2.0.3a | Environment processing runs only with pass bit 1 set and has two helpers. First helper: pass bit 5 clear and (F[1] clear, or F[2] set with pass bit 10 set). Second helper: F[2] set, pass bits 10 and 6 clear, and subvariant outside 1 to 3. With the fixture's flags (F[1] set, F[2] clear) neither runs on any route; with F[2] set (elevation 0 or options bit 6, G18) the second helper runs on every route that leaves pass bits 10 and 6 clear, and the first on every route that sets pass bit 10 and leaves bit 5 clear. The primary regular mask 0x13e0 contains bits 5 and 6, so neither runs after the primary regular leaf whatever the flags (0x13e0 is bits 5 to 9 and 12; the record says the mask is added to suppress repeated environment and accessibility operations). | settled law, input open | GV:153; E3 N05; MATERIALS.md:31, :54; BR39 |
| 2.0.3b | First environment helper, writes: blur radius map(M; 48…120 → 5…10) in Spec terms (200 with F[4]), five distances 0, five weights and the overall opacity 1; shadow opacity 0 with its geometry kept; bleed amount and height 0; foreground refraction and aberration amounts 0; both highlight opacities 0 unless F[23]. Face, F[4] clear: opacity 1, black dark 0.05 / light 0.2, white dark 0.8 / light 0.95, saturation 1, white fill of alpha dark 0.05 / light 0.1, no dodge or burn fill. Face, F[4] set: the face is kept and black −0.05 (dark) or white −0.05 (light) is added. | settled | GV:154; E3 N06, S08, S10 |
| 2.0.3c | Second environment helper, writes: blur radius × 2 with distances, weights and opacity kept; outer refraction opacity × 0.7; bleed opacity × 0.5; highlight opacities × 0.4 (not for exact bare base 2 with F[23]); shadow radius × 0.6 and then shadow opacity × 0.6 (not for resolved base tag class 1); face black −0.05 (dark) or white −0.07 (light). | settled | GV:155; E3 X04, S09, S11 |
| 2.0.4 | Reduce Motion (F[5], pass bit 9 clear) in the regular and clear leaves: normalized inner height becomes 0 and blur endpoints (a, b) become (4a, max(2b, 4a)). | settled | GV:157; E3 MATERIALS.md:54; X06 |
| 2.0.5 | Reduce Transparency (F[4], pass bit 7 clear), optics: blur endpoints 35 / 50, all five blur weights 1, the whole refraction specification zero, bleed opacity endpoints zero. | settled | GV:158; E3 X09; MATERIALS.md:54 |
| 2.0.5a | Reduce Transparency, face and fill: one shared helper with two arguments (a, b), called by each leaf as clear (1, 1), dock (1, 1), chiclet (1, 1), Control Center on a phone (1, 1), regular (0, 1), the alternate regular leaf (0, 1), the bare base 1 / subvariant 19 delegate (0, 1) and the subvariant 4 delegate (1, 0). Dark: a true adds −0.3 to face white and keeps black; a false sets black and white both to 0.2; saturation 0.7 either way. Light: a true adds −0.3 to black and −0.5 to white; a false sets both to 0.9; saturation 0.9 either way. Fill: the threshold is 0.4 if a, else 0.55; a present fill whose alpha is at or below the threshold is raised to it and a larger alpha is kept; with b false an absent fill stays absent and a present one keeps its colour; with b true the fill is constructed or replaced in black (dark) or white (light) at the selected alpha. | settled | GV:159; E3 J08, J09; callers in DK04, CH03, CC03, J02, J04–J07, DG05 |
| 2.0.6 | The exclusion step runs only when pass bit 2 is set; with the bit clear the parameters are copied unchanged and normalization (2.0.6a) does not run either. When it runs it zeroes fields whose layer bit is absent (shadow, blur, face, inner/outer refraction, bleed, highlights, glow, radiosity, SDR shifts). These are parameter edits, not proof of what is drawn during an animation. Pass bit 2 is set on the layer route, which supplies pass flags 0x06 or 0x0e (2.2.16e, 2.3.16); the record does not generalize this to other callers. The fixture has pass flags 6 and layer mask 0x6035f. The mask is a fixture input, not a recorded default: how it is built from the resolved content effect, the options word and two preferences is recorded, and the values of those inputs on an ordinary surface are not (G20). | settled law, input open | GV:160; E3 E09–E20, X01; MATERIALS.md:31, :168; CONTROL-CONTRACT.md RC03; BR56, BR57; G20 |
| 2.0.6a | Normalization, the last step of the exclusion path. Let gs = 1 if the shadow opacity is nonzero, gb = 1 if the bleed amount, height and opacity are all nonzero, gBlur = 1 if the blur radius and overall opacity are nonzero, each else 0. Shadow height, shadow radius and shadow opacity are multiplied by gs. Shadow vibrancy is multiplied by gb, and if the result is zero the shadow height becomes zero. Bleed blur and bleed opacity are multiplied by gb. Blur radius and overall opacity are multiplied by gBlur. Then the blur distance tail is trimmed to the outer refraction: with a = the outer amount when outer amount, height and opacity are all nonzero, else 0, and distances d0 … d4: if a ≥ d4 nothing changes; if a < d3 the fourth weight is interpolated and d3 = d4 = a; otherwise the fifth weight is interpolated on [d3, d4] and d4 = a. | settled | GV:161; E3 CV07, N09, N10; CONTROL-CONTRACT.md:181–187 (RC14) |
| 2.0.7 | What the renderer does with the parameter record (kernels, sampling, pass order, colour profile, HDR) is not recorded, except the order of the layers (2.0.8), the drawing of the highlight (2.1.11a to 2.1.11g), the last rounding (2.0.9) and what a screen without headroom changes (2.1.13a). | open | GV:163; E3 GAPS G03, G05; G15 |
| 2.0.8 | Order in which the layers of one glass are drawn: shadow, bleed, background (blur, face, bending), tint, content or control lens, foreground lens, inner glow, highlight, contrast edge. The lights of a touch come after all of these and after all that the glass holds (2.11.9). | settled | ED §1, reading 2; IG §2; TN 3 |

### Soft edges without steps

A soft edge over many points has fewer levels than pixels and would show bands. iOS scatters the last rounding for some layers and not for others.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.0.9 | **The scatter.** n = noise − .5 from one constant picture of 32 × 32 pixels, repeated, not smoothed. Kind: blue noise, each of the four channels on its own, spread about like a triangle. alpha gets n A added, only where it lies between 0 and 1; premultiplied rgb gets n A · alpha; then alpha is cut to 0 to 1 and rgb to 0 to alpha. It is the last step before the layer is blended, fixed to the pixels of the target, the same in every frame | settled | DT |
| 2.0.9a | **Its size A**, by the target: 8 bits 2/255, 10 bits 2/1023, extended 10 bits 1/255, half float 1/8192. So at most one level up or down in every format | settled | DT |
| 2.0.9b | **Formats.** Glass is computed in premultiplied half float and rounded once, into its target. The target is chosen for each display: half float, extended 10 bits, else 8 bits | settled; which phones take which open (G102) | DT |

| Layer | Scatter | Tag |
| --- | --- | --- |
| Shadow of the glass (2.1.8), tint, edge light | none | settled |
| Shadow of a layer with a shape or a path | yes | settled |
| Shadow of a layer from its blurred contents, or from the prepared picture of a corner in a group | none | settled |
| Light of a touch (2.11.7), which is such a shadow of a shape, in white | yes | settled |
| Gradient of a layer or of SwiftUI | yes; its colour table is half float | settled law, input open |
| SwiftUI drawing group and canvas | always, up to 1/255 either way on rgb times alpha; the alpha is not scattered | settled |
| Fading of the page at a bar (2.18.2) | yes, in the mask, before it meets the page colour | settled law, input open |
| Dimming behind an alert | none; it is flat, so it has no bands | settled |

2.0.2 (conversion of refraction) is in [02-refraction.md](02-refraction.md), 2.0.3d (when adaptation is allowed) in [05-adaptation.md](05-adaptation.md), 2.0.6b (what normalization does to each size) in [06-size.md](06-size.md).

## A screen without headroom

The headroom H is how far above white a display can show: 1 is not at all, 1.2 is what the recipe is made for. An Android app that does not ask for more has H = 1, and Localica draws so: the column "At H = 1" is in force (LEAD decision, [12-open.md](12-open.md)). What is then different, on regular glass:

| | From H = 1.2 | At H = 1 | How sure |
| --- | --- | --- | --- |
| **Glass with its fill**, before the tint and the edge light | as the recipe gives it | times .97, light and dark | 2.1.13a: settled law, input open (G20) |
| **At the edge** | | the .97 is whole deeper than 2 pixelLength inside, and gone from 1 pixelLength outwards | the same |
| **Alpha of the shadow's black fill**, light | .12 (2.1.9) | .12 + .08 = .20 at M = 48, .12 + .24 = .36 at M = 160 | the same |
| **Light under a finger** | can pass white, up to H^(1/2.22) encoded | cut at white | settled (2.11.10) |

Worked, of 255, a menu in light over a white page at H = 1, glass / the gray of a held row: at rest 252 / 232, at the finger 255 / 255, so there the gray cannot be seen (2.19.12). (computed) The app limits its light there: "Held row of a menu in light" in [08-press.md](08-press.md).

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.1.13 | **SDR/HDR, the values.** headroom 1.2; shadow opacity shift map(M; 48…160 → 0.08…0.24); white-point shift 0.97; distances (−2, −1) × pixelLength, which is (−1, −0.5) at the fixture's pixelLength 0.5 | settled | GV:184; E3 CV04; CM S31; T1 |
| 2.1.13a | **What they do.** x = (clamp(H, 1, 1.2) − 1)/.2. The rgb of the glass, after face and fill, is multiplied by 1 − .03 (1 − x); this is the end of the background step of 2.0.8, so the tint, the edge light and the touch lights come after it and are not multiplied themselves. And (1 − x) · the shadow shift is added to the alpha of the shadow's fill. The factor fades out in a straight line between the two distances. Nothing of this where 2.1.12 takes the values away, as below a sheet that dims. Not read: whether the shift does anything in dark, where the shadow has no fill, and whether clear glass has these values; until then neither gets anything, a choice (G15) | settled law, input open: the layer mask and the flags of a live surface (G20) | ML 7; for the shadow also the shadow reading behind CM:630 |
| 2.1.13b | **Where H comes from.** From the display service; it starts at 1. The system asks that service for the highest value any visible layer wants, limited by what the display can do, and switches the extended range off if that is not above 1. The light under a finger asks for nothing. Of the glass only its bright edge would ask, for the 1.2 of 2.1.11, so with only glass on the screen H is at most 1.2 | settled; that the service then reports 1 and stays within the request, and that the edge of a live surface carries the 1.2: settled law, input open; what a phone grants: open (G87) | ML 8 to 10 |

## The reference device and the selected control

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| S01 | **Cohort.** historical-26 / 26.6.2 / 23G90 / iPhone18,3 | settled | CM:150; all accepted packages |
| S02 | **Native analogue.** glass/prominentGlass → regular variant 0, flexible true; prominent adds resolved tint | settled | CM:151; S1B-B01; pass 3 confirms the ordinary callback's request (variant 0, flexible true) under UISolariumEnabled, otherwise gray behaviour: RC-C02, RD-V03. By kind: 2.7.2 |
| S03 | **State priority.** disabled/dimmed → highlighted → held → selected → idle; maps disabled/pressed/deeplyPressed/rollover/idle | settled | CM:152; S1B-B02/B04; held is isHeld, not focus. Pass 3 binds the producer: control bits 0/2/3 kept, bit 1 for control bit 1 or tintAdjustmentMode 2 (dimmed), bit 4 for isHeld; precedence bit1→1, bit0→3, bit4→4, bit2→2, else 0 (RC-C02, RD-V03/V05) |
| S05 | **Geometry.** Fixed 64 × 64 logical units; centered circle; dp used as point surrogate | approximation (chosen size) | CM:154; C-A2; physical equivalence unproved |
| S20 | **Endpoint selection.** Bare regular 1/subvariant 0; conditional evaluator only | settled law, input open | CM:169; RC01; factory namespace differs |

## Settings and device inputs

Every value below is an input of the model with the default taken today, never a constant in code. "open, default assumed" means the default itself is an assumption, a fixture value or an absent preference; "open" means the branch or its default is unknown. BR numbers are the branch inventory's. An app field is added only when a built branch uses it.

| Input | Default taken | How the default is known | State |
| --- | --- | --- | --- |
| BR01 Reduce Transparency (or raw Options bit 11) sets F[4] and F[24] | off | setting default | settled |
| BR02 Increase Contrast sets F[3] | off | setting default | settled |
| BR03 Reduce Motion sets F[5] | off | setting default | settled |
| BR04 Button Shapes sets F[23] | off | setting default | settled |
| BR05 Reduce Highlighting Effects (AXReduceHighlightingEffectsEnabled) | off | setting default | settled |
| BR06 Text size feeds the Find preferred-height font-scale seed | default text size | setting default | open |
| BR07 Appearance light/dark | light | setting default | settled |
| BR16 UISolariumEnabled / Solarium design level | enabled | assumption | open, default assumed |
| BR18 SolariumForceFallback preference | absent | absent preference | open, default assumed |
| BR19 Content lensing: EnableContentLensing / UIPreferences feature OR internal diagnostics → effective options bit 0 | unknown | unknown | open |
| BR20 SolariumNoBlurReducedFrost (q) | false | absent preference | open, default assumed |
| BR21 SolariumHighlightWhite | absent (1.2) | absent preference | open, default assumed |
| BR22 SolariumTintMask | false | absent preference | open, default assumed |
| BR23 SolariumForceDarkShadow | absent (S=1) | absent preference | open, default assumed |
| BR24 SolariumDisableOuterRefraction | absent | absent preference | open, default assumed |
| BR25 Increased diffusion (environment enum or SolariumIncreasedDiffusion) | normal | absent preference | open, default assumed |
| BR26 MPLumaChangeDuration preference | absent (.6 s) | absent preference | open, default assumed |
| BR27 Debug settings (disableFilterCache, CA_DISABLE_INLINE_SDFS, CA_DISABLE_SDF_CACHE, display debug override) | off | setting default | settled |
| BR33 SolariumUseDisplayAngle preference → options bit 1 | absent | absent preference | open, default assumed |
| BR73 Source capture ratio (CA_BACKDROP_SCALE override) | no override | setting default | settled |
| BR96 UIAnimationDragCoefficient (slow-animations debug) | 1 | assumption | open, default assumed |
| BR122 Scroll-edge preferences | absent (2.18.7, 2.18.8, 2.18.19) | absent preference | open, default assumed |
| BR126 Blur filter preferences (effectSoftBlur / effectHardBlur) | absent (2.18.9, 2.18.10) | absent preference | open, default assumed |
| BR150 Hysteresis range preference override | absent (fallback ranges) | absent preference | open, default assumed |

| Input | Default taken | How the default is known | State |
| --- | --- | --- | --- |
| BR09 Device idiom | phone | fixture | open, default assumed |
| BR10 Screen scale | 3 | assumption | open, default assumed |
| BR11 GPU mip kernel route | unknown | unknown | open |
| BR12 GPU exceptional arithmetic on degenerate ramps | unknown; no epsilon or threshold built | unknown | open |
| BR13 Display EDR/HDR path | flagship EDR display, headroom supplied; an Android app that does not ask for it has H = 1 (2.1.13a) | assumption | open, default assumed |
| BR14 Driver base-address alignment property | unknown (live property) | unknown | open |
| BR15 Memoryless extra attachment allocation | unknown | unknown | open |
| BR120 pixelLength source | inverse display scale (no DefaultPixelLength override; G7) | assumption | open, default assumed |
| BR147 Compiler load-address feature (bit 51) | clear | recovered | settled |
