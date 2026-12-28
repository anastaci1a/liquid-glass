# Size

The same recipe at another size. A menu is not another material; it is the regular glass evaluated at a larger M.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Every value is a function of M (2.6.15) | No. One set of values, with depth scales per kind of surface: 1.3 raised and .72 bottom pill, `ui/LiquidGlass.kt:48-49` | All size maps |
| Recipe re-evaluated while a surface grows (1.5.4) | No. The morph blends its own frost and panel values, `ui/GlassMorph.kt:1068, 1232` | All of it |

## Laws

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 1.5.4 | **Size change (a button morphing into a menu).** the recipe is re-evaluated at the larger M. Published: "When glass flexes and morphs to larger sizes – like when presenting a menu from a toolbar button – its material characteristics change to simulate a thicker, more substantial material. It casts deeper, richer shadows, has more pronounced lensing and refraction effects, and a softer scattering of light." | settled | GV:132; W12 q11; T1 |
| 2.0.6b | Consequences for the common regular recipe, all layers present: the bleed opacity map is zero up to M = 64 (2.1.10), so for M ≤ 64 the presented shadow height and bleed blur are zero and for M > 64 they are 0.4 M and min(0.7 M, 160); the fifth blur distance 2 M (2.1.2a) is trimmed to the outer amount 0.2 M at every M. T1 prints the converted and the presented values. Contract V0 (M = 48, pass flags 6) has shadow height 0, bleed blur 0 and fifth distance 9.6; contract V32 (the same input with pass flags 2, so no exclusion and no normalization) has 19.2, 33.6 and 96. | settled | GV:162; T1; E3 contract V0, V32 (CONTROL-CONTRACT.md:507); CM S28, S29 |
| 2.6.15 | A size change needs no variant change: every recipe is a continuous map over M, so the same variant re-evaluated during a morph carries it (blur 4/3 → 4, inner band 12 → 20, bleed 0 → 0.5 or 0.8, shadow amount 30 → 75 from M = 48 to 160, capped at 75 from M = 120). Two presented fields are not continuous on the exclusion path: the shadow height and the bleed blur are 0 up to M = 64 and 0.4 M and min(0.7 M, 160) above (2.0.6b), a step of 25.6 and 44.8 at M = 64, where the bleed opacity and shadow vibrancy that scale their visible effect are themselves 0. | settled | GV:361; T1 |
| 2.6.16 | Published statement that larger glass "casts deeper, richer shadows": the recorded shadow amount (up to its cap of 75, reached at M = 120) and bleed grow with M, while the shadow opacity factor falls from 0.5 to 0.25. Both are recorded; which dominates on screen depends on the renderer. | settled; mapping open | GV:362; W12 q11; T1; G15 |

The size maps are stated with the value they belong to: blur 2.1.2, refraction 2.1.3 and 2.1.4, shadow 2.1.8 and 2.1.9, bleed 2.1.10, highlight spread 2.1.11, shadow shift 2.1.13. T1 of [tables.md](tables.md) prints all of them for eleven sizes, and T8 the size at which each band reaches the middle of the shape.

## Open here

Which size a live menu, sheet, action sheet, popover or bar resolves to (G16; for the tab bar 2.8.1); whether a material unit is a point (G7); what makes a large element more opaque (G4).
