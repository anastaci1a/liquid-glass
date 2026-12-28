# Edge highlights

The bright line around the glass and the coloured light that bleeds in from what is next to it.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Key and fill highlight (2.1.11) | A different law: two rim brushes, white at .32 and .025 and black at .11, `ui/GlassRimCache.kt:39-54`, drawn at `ui/LiquidGlass.kt:381-388`; reflection on the dome slope, `ui/LensRenderer.kt:186-199` | The recorded amount, curvature, spread and colours, and the drawing of 2.1.11a to 2.1.11e |
| Edge bleed (2.1.10) | No | All of it; it is invisible up to M = 64 |
| Extended brightness (2.1.13) | No | All of it |

## Laws

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.1.10 | **Edge bleed.** height and amount 0.35 M; blur min(0.7 M, 160); opacity map(M; 64…160 → 0 … dark 0.8 / light 0.5); YCC dark (0, 0.5, 1), light (0.9, 1, 1.2); no fills; darken blending in light only; distances (1, 0) | settled | GV:181; E3 V03, C08, M03, CV03; CM S29; T1 |
| 2.1.11 | **Highlights (key and fill).** amount 0.5, curvature 0.7, height 1, offset 0, inset 0, opacity 1; spread map(M; 166…201.3 → π/2 … 2.792526803190927); YCC dark (0.06, 0.6, 1.2) with an opaque gray 0.6 dodge fill, light (0.9, 1, 1.5) with no dodge fill; HDR white from a preference, fallback 1.2000000476837158 (G12) | settled | GV:182; E3 R50, CV02, S05–S07, P07; CM S30 |
| 2.1.12 | **Late tail of the primary regular leaf.** unless (F & 6) == 2: both highlight opacities become 0 (kept when Button Shapes F[23]), SDR shadow shift 0, face white-point shift 1, face distances 0. With the fixture's flags (F[1] set, F[2] clear) the tail does not run; with F[1] clear or F[2] set it runs (contract V4, V5, V6). An ordinary surface in an active window has the fixture's pair (activity and foreground flags in [00-shared.md](00-shared.md)), so it keeps its highlights. It loses them in an inactive window, at elevation 0, as below a sheet that dims (2.17.33), or with options bit 6. | settled; any other writer of the elevation open (G18) | GV:183; E3 V07; CONTROL-CONTRACT.md RC15; CM line 580; BR39, BR58; ED §1, reading 3; OP §5 |
| 2.1.13 | **SDR/HDR.** headroom 1.2; shadow opacity shift map(M; 48…160 → 0.08…0.24); white-point shift 0.97; distances (−2, −1) × pixelLength, which is (−1, −0.5) at the fixture's pixelLength 0.5 | settled | GV:184; E3 CV04; CM S31; T1 |

The button-shape branch of the highlights is 2.1.22 in [05-adaptation.md](05-adaptation.md); what is drawn then is 2.1.11f.

## How the highlight is drawn

It is not a white rim. It is a line one unit wide in which everything below, the finished glass included, is shown recoloured.

y points down. s is the signed distance to the outline, negative inside, and G its gradient, pointing outward. n = G/|G|; d = −(s + offset)/|G| is the depth inside; w = max(fwidth(d), 1e-4) is one pixel. clamp is to 0…1. B is the picture already drawn below, as encoded rgb.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.1.11a | **Line and falloff.** line = clamp(d/w + 0.5) · clamp((height − d)/w + 0.5); fall = 1 − curvature · clamp(d/height) for d < height, else 0. With 2.1.11: 1 at the outline, straight down to 0.3 at depth 1, then cut; outside only half a pixel of smoothing | settled | ED §1, reading 1 |
| 2.1.11b | **Direction.** lobe(D) = clamp((n · D − cos a)/(1 − cos a)) with a the spread; at π/2 this is max(0, n · D). Key D = (−0.7071, −0.7071), fill D = (0.7071, 0.7071). At π/2: full at top left and bottom right, 0.71 on the four straight sides, nothing at top right and bottom left | settled | ED §1, readings 1 and 2 |
| 2.1.11c | **The two directions are fixed.** Base angle −45°, the fill opposite the key. They follow the device only with the display-angle option (BR33) and Reduce Motion off. A pointer or touch offset (x, y) turns the fixed light: base A in degrees plus x(45 − A) for x > 0, else plus x(45 + A), times (1 + 0.3 y) | settled; for the preference absent and the offset 0 at rest: settled law, input open | ED §1, reading 2 |
| 2.1.11d | **Amount.** For each light v = line · fall · lobe and k = v/(1 + (1 − v)(1/amount − 2)); the two k are added. Amount 0.5 gives k = v; amount 0 or spread 0 draws nothing | settled | ED §1, reading 1 |
| 2.1.11e | **Colour.** out = B (1 − k) + C(B) k, with Y = 0.2126 R + 0.7152 G + 0.0722 B of the picture below. Light C = 0.9 + 0.1 Y + 1.5 (B − Y); dark C = 2.5 (0.06 + 0.54 Y + 1.2 (B − Y)), where 2.5 is the 0.6 dodge fill by 2.5.6. Gray 0 / 0.5 / 1 becomes light 0.90 / 0.95 / 1, dark 0.15 / 0.83 / 1.5 (above 1: G12). C is 2.1.11 put through 2.5.5 and 2.5.6 by the reader, not replayed in one piece | settled | ED §1, reading 2 |
| 2.1.11f | **Button Shapes.** A white stroke one pixel wide, with the key's opacity, is drawn instead of the highlight. 2.1.22 writes other values for the same setting (CONFLICTS.md, item 15) | settled | ED §1, reading 2 |
| 2.1.11g | **Unit.** The height is not multiplied by the screen scale. One unit is one point if the layer has no scale transform | settled law, input open | ED §1, reading 2; G7 |

The highlight is drawn after everything but the contrast edge (2.0.8), so it is not bent itself.

## Approximations in force

D-highlight-normal in [02-refraction.md](02-refraction.md): the highlight keeps main's constants and follows the gradient of the shape. That was chosen while the drawing of the recorded highlight was unknown. It is now 2.1.11a to 2.1.11e; main's reflection stays only until the highlight step is built.

## Open here

What besides a sheet can write the elevation of a surface (2.1.12, G18), and what else changes in the glass below one (G67); the live highlight white and how it shows on a screen without headroom (G12); the unit on a live surface (G7).
