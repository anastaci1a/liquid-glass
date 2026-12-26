# Edge highlights

The bright line around the glass and the coloured light that bleeds in from what is next to it.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Key and fill highlight (2.1.11) | A different law: two rim brushes, white at .32 and .025 and black at .11, `ui/GlassRimCache.kt:39-54`, drawn at `ui/LiquidGlass.kt:381-388`; reflection on the dome slope, `ui/LensRenderer.kt:186-199` | The recorded amount, curvature, spread and colours |
| Edge bleed (2.1.10) | No | All of it; it is invisible up to M = 64 |
| Extended brightness (2.1.13) | No | All of it |

## Laws

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.1.10 | **Edge bleed.** height and amount 0.35 M; blur min(0.7 M, 160); opacity map(M; 64…160 → 0 … dark 0.8 / light 0.5); YCC dark (0, 0.5, 1), light (0.9, 1, 1.2); no fills; darken blending in light only; distances (1, 0) | settled | GV:181; E3 V03, C08, M03, CV03; CM S29; T1 |
| 2.1.11 | **Highlights (key and fill).** amount 0.5, curvature 0.7, height 1, offset 0, inset 0, opacity 1; spread map(M; 166…201.3 → π/2 … 2.792526803190927); YCC dark (0.06, 0.6, 1.2) with an opaque gray 0.6 dodge fill, light (0.9, 1, 1.5) with no dodge fill; HDR white from a preference, fallback 1.2000000476837158 (G12) | settled | GV:182; E3 R50, CV02, S05–S07, P07; CM S30 |
| 2.1.12 | **Late tail of the primary regular leaf.** unless (F & 6) == 2: both highlight opacities become 0 (kept when Button Shapes F[23]), SDR shadow shift 0, face white-point shift 1, face distances 0. With the fixture's flags (F[1] set, F[2] clear) the tail does not run; with F[1] clear or F[2] set it runs (contract V4, V5, V6). The fixture's pair is not a recorded default, so whether the specular highlights of an ordinary regular surface survive this tail is open (G18). | settled law, input open | GV:183; E3 V07; CONTROL-CONTRACT.md RC15; CM line 580; BR39, BR58 |
| 2.1.13 | **SDR/HDR.** headroom 1.2; shadow opacity shift map(M; 48…160 → 0.08…0.24); white-point shift 0.97; distances (−2, −1) × pixelLength, which is (−1, −0.5) at the fixture's pixelLength 0.5 | settled | GV:184; E3 CV04; CM S31; T1 |

The button-shape branch of the highlights is 2.1.22 in [05-adaptation.md](05-adaptation.md).

## Approximations in force

D-highlight-normal in [02-refraction.md](02-refraction.md): the highlight keeps main's constants and follows the gradient of the shape. The rows above give the parameters of the recorded highlight, but how the renderer turns them into light (2.0.7, G15) is not recorded, so main's reflection stays until it is.

## Open here

Whether the highlights of an ordinary surface survive the late tail (2.1.12, G18); the live highlight white (G12); the shading law itself (G15).
