# Shadow

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Opacity and colour (2.1.9) | A different law: 1 − exp(−.34594453 · strength · u³), `ui/engine/GlassShadowRenderer.kt:90`; at the default strength .12 its peak is .0407 | Peak .06 by 2.1.9; without headroom see below |
| Geometry (2.1.8) | Reach (4 + 28 · spread) dp, 20.8 dp at the default, and a shift of 2 dp, `ui/engine/GlassShadowRenderer.kt:108-109` | Shift 8, blur 40, radius 24 |
| Adaptation to what is behind (2.1.19) | No | See [05-adaptation.md](05-adaptation.md) |

## Laws

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.1.8 | **Shadow geometry.** offset (0, 8); inset 0. With F[6] clear: amount min(0.625 M, 75), which is capped from M = 120, and blur 40; with F[6] set: amount min(0.3125 M, 75) and blur 9. Radius 24 with F[22] clear, 20 with F[22] set. The fixture has both flags clear (amount 30 at M = 48); contract V25 has both set (amount 15, blur 9, radius 20). Neither flag has a recorded producer or default (G19). Height: 0.4 M converted; the presented height is 0 for M ≤ 64 and 0.4 M above on the exclusion path (2.0.6b), which is why the fixture presents height 0. | settled law, input open | GV:179; E3 V02, S02, C08, M03; CONTROL-CONTRACT.md:83, :130; MATERIALS.md:62; CM S28; BR38; contract V25; T1 |
| 2.1.9 | **Shadow opacity and colour.** opacity: reversed map over M 48…160, dark 0.4 → 0.25, light 0.5 → 0.25. YCC black 0; (white, saturation) dark (0.5, 1), light (1, 1.8). Fill: absent in dark; black with alpha 0.12 in light. Vibrancy: forward map(M; 64…160 → 0…1). | settled | GV:180; E3 V02, C08, CV03; contract V16; CM S28; T1 |

At M = 48 in light the visible peak is 0.5 × 0.12 = 0.06. (settled, arithmetic from 2.1.9)

**Without headroom the shadow is darker** (2.1.13a in [00-shared.md](00-shared.md)). Light, computed:

| M | Fill, headroom 1.2 | Peak | Fill, none | Peak |
| --- | --- | --- | --- | --- |
| 48 | .12 | .06 | .20 | .10 |
| 160 | .12 | .03 | .36 | .09 |

(settled law, input open: G20)

## Approximations in force: the shadow built on the branch (S1b-Shadow)

This shadow was approved and is not on main. Shift 8 dp, mask radius 24 dp, support 48 dp, drawing inset 56 dp plus a separate 2 px guard, black fill .20 at opacity .5, drawn as rings that accumulate in 8 bits. The caster's corner radius is independent of the mask radius. The polynomial of the rings is in `1005-ios-interaction-parity/astra-1005-shadow/FINDINGS.md`, "Exact conditional formula and shared Android landing points" (under the sources' root, see [README.md](README.md)). (approximation, CM:624, 626)

**Its fill of .20 is not the recorded fill.** The recorded fill without a luminance is .12 (2.1.9) and with one .18 to .30 (2.1.19). In force is .12 in light appearance, and the unmerged branch changes to it before it lands. (LEAD decision of 2026-12-25 (one-model-questions-1225), a choice and not a recovered fact; CONFLICTS.md, item 1) Since then the .20 is explained: it is .12 plus the shift for a screen without headroom at M = 48 (2.1.13a; CONFLICTS.md, item 51). The .12 stays in force until G95 is decided.

| Named deviation | Selection and residual domain | Line |
| --- | --- | --- |
| D-SHADOW-ENV | F22 clear, H1, K=D, light V0, no adaptive contribution. .20 is conditional, not an observed default. R20 alternative moves sampled k/255 contours by up to 4.90625 D px and support by 8 D px. F6 residual 0 only at contribution 0. Headroom/working space/ancestry/route have no certified finite whole-field bound. | CM:630 |
| D-SHADOW-RINGS | Polynomial rings over physical [-8,48s] dp for spread multiplier s, sampled at distance/s; s=0 uses the sign-step limit. Default s=1 spans [-8,48] dp; the numerical contour residuals below apply at default strength/spread. General ring width is (48s+8)D/N, with no generalized GPU/AA bound. Unchanged cap 128; at D 2 N 112, exterior quantizer-contour error .390625 px; at D 3 N 128, error .64453125 px. These are supplied straight-edge numerical domains excluding GPU/AA/corners/receivers. At A35 D 2.48125 N 128, radial width 1.085546875 px; at D 3 width 1.3125 px. One-sample-per-pixel premise fails above D 128/56. Old default A35 N 52; new default N 128, since migration sets spread 1. No cost or full-field equivalence claim. | CM:631 |
| D-SHADOW-GEOMETRY | Single uniform rectangles clamp contracted corners and omit empty interiors. Generic silhouettes and neighbor fields erode the complete union by cached native stroke-outline subtraction; path operations materialize once per geometry. Scalar law is exact at pinned samples; no finite generalized contour/GPU error bound is certified. | CM:632 |
| D-SHADOW-SLIDERS | Existing settings become normalized model multipliers. Defaults 1/1; old strength/.12 and spread/.6 clamp to [0,2]. 0–200% UI, 100% = model. This preserves proportional custom values only before the authorized clamp. No version flag; existing preferences read/write owns new keys and removes old keys on save. | CM:633 |
| D-SHADOW-BUTTON | Glass buttons/utility controls use V0 shadow; per-element values unrecovered, no finite full-field bound. | CM:634 |
| D-SHADOW-NAVIGATION | Tabs/selector/navigation controls use V0 shadow where they cast; per-element values unrecovered, no finite full-field bound. | CM:635 |
| D-SHADOW-CHROME | Floating bars/chrome use V0 shadow; per-element values unrecovered, no finite full-field bound. | CM:636 |
| D-SHADOW-MENU | Menu/row-menu/bottom-menu surfaces use V0 shadow; per-element values unrecovered, no finite full-field bound. | CM:637 |
| D-SHADOW-DIALOG | Dialog/panel surfaces use V0 shadow; per-element values unrecovered, no finite full-field bound. | CM:638 |
| D-SHADOW-PLAYER | Player/header/queue surfaces use V0 shadow; per-element values unrecovered, no finite full-field bound. | CM:639 |
| D-SHADOW-SELECTION | Selection pills/lenses/joined/split groups use V0 shadow; existing strength multipliers stay. Per-element values unrecovered, no finite full-field bound. | CM:640 |
| D-SHADOW-LIFT | Lifted/floating rows use V0 shadow multiplied by existing lift strength; per-element values unrecovered, no finite full-field bound. | CM:641 |
| D-SHADOW-DRAG | Retained drag panes/arbitrary silhouettes use V0 shadow; per-element values unrecovered, no finite full-field bound. | CM:642 |

## Open here

The two flags that change the geometry (G19); the text-dependent shadow (2.1.20, G17); whether an ordinary button is given a luminance (G3). The fill to build is decided, .12, but before 2.1.13a was read (G95); the .18 to .30 of 2.1.19 applies only once a luminance is supplied.
