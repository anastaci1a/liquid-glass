# Press response

What happens while a finger is on the glass: the body swells, follows the finger a little and is lit from within. The mark of a tab bar's chosen tab has its own rows, 2.10.1 to 2.10.10.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Spring solver (P1) | Yes, analytic: `ui/GlassMomentum.kt:41-78`, finish test `:89-91` | nothing |
| Small preset .375/.4 free and .625/.262 tracking (S08, S09) | Yes: `ui/spec/FlexSpec.kt:8` | nothing |
| Preset by size, boundary 120 dp (FP-BodySelection) | Yes: `ui/spec/FlexSpec.kt:9-14` | nothing |
| Lift 16 on the body (S06, S07) | Yes where a body override is passed: `ui/GlassActionButton.kt:41` | nothing |
| Glow size .75 of the short side, at most 80 dp radius (GG-DiskBlur) | Yes: `ui/spec/FlexSpec.kt:19-27` | The disk mask and its blur |
| Glow show .1 and hide .5 (S57) | Yes: `ui/spec/FlexSpec.kt:19-27`, targets `ui/GlassMomentum.kt:106-114` | nothing |
| Glow follows the finger at .0015 (GG-SmoothedPoint) | No, a fixed .15: `ui/spec/FlexSpec.kt:19-27` | The smoothed follow |
| Glow colour from what is behind (GG-BackdropLuma, GG-SDRMatrix) | No, a white tone at gain .12: `ui/GlassRimCache.kt:60-70` | All of it |
| Separate lift coordinate and drift (S1b-FluidPress) | No | All of it |

## Spring law (P1)

For response r in seconds, damping ratio ζ and unit mass: ω = 2π/r, k = ω², c = 2ζω. Solve x″ + c x′ + k (x − T) = 0 exactly over the interval h. (settled, CM:64)

With y = x − T and a = c/2, return x = T + A y + B v and v = C y + D v. (settled, CM:66)

| Domain | Matrix coefficients | Line |
| --- | --- | --- |
| a < ω | `q = sqrt(abs(a−ω)(a+ω)); E = exp(−a h); B = E h sinc(qh); H = E cos(qh); A = H+aB; C = −kB; D = H−aB` | CM:70 |
| a = ω | `E = exp(−a h); B = hE; A = E+aB; C = −kB; D = E−aB` | CM:71 |
| a > ω | `q = sqrt(abs(a−ω)(a+ω)); rs = −k/(a+q); rf = −(a+q); Es = exp(rs h); Ef = exp(rf h); B = Es (−expm1(−2qh))/(2q); A = Es−rs B; C = −kB; D = Ef+rs B` | CM:72 |

- sinc(0) = 1. No near-critical band, no substeps, no cap on elapsed time. (settled, CM:74)
- Retarget: keep x; add (2π/r_new)² · J · (T_new − T_previous) to v, with J the impulse in seconds. (settled, CM:76)
- Finished when (T − x)² + (v c/k)² ≤ 10⁻⁶; then output the exact target and zero velocity. (settled, CM:76)
- Body: with L the longer side and l the lift, the held scale is (L + l)/L and the rest scale 1. (settled, CM:78)
- Body storage d = −.24 (b − 1)/(B − 1), optical depth .24 · tanh(d/.24), thickness exp(depth). (settled as main's storage, not a recovered law; CM:78, S18, S19)

## Values of the ordinary control

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| S06 | **Lift increment.** 16 logical units, explicitly supplied | approximation (chosen lift) | CM:155; C-A3; not an inferred universal preset |
| S07 | **Body targets.** Rest 1; held 1.25 | settled | CM:156; conditional on S05/S06; E2 F01/F06 |
| S08 | **Free body ζ / r.** .375 / .4 seconds | settled | CM:157; E2 P04; explicit Small selection is A |
| S09 | **Tracking body ζ / r.** .625 / .262 seconds | settled | CM:158; E2 P04; Ultra-small inherits Small |
| S10 | **Retarget impulses.** Ordinary and tracking 0 | settled | CM:159; P01/P04 inheritance |
| S11 | **Smoothing / projection.** Four parameter-smoothing fields 0; smoothing/projection disabled | settled | CM:160; P01/P04; no extra filter |
| S12 | **Tracking selection.** Active fixture uses tracking; ordinary release uses free | settled | CM:161; conditional; F06/P02/S01; C-A1 |
| S13 | **Mass / coefficients.** Unit mass; k=(2π/r)²; c=2ζ√k | settled | CM:162; S02 |
| S17 | **Body stop.** Scale metric ≤10⁻⁶; exact target/zero v when eligible | settled | CM:166; metric / A clock eligibility; S05 and R4 |

S04 and S14 to S16 are choices of the comparison, not laws: enabled centred press, start at rest, monotonic clock, advance the old interval before installing a new target. (CM:153, 163-165)

## Other bodies

| Element | Free ζ/r/J | Tracking ζ/r/J | Boundary | Line |
| --- | --- | --- | --- | --- |
| Large flexible body | .6/.36 s/0 | .625/.314 s/0 | E2 P04; live selection open; P06 interpolates selected fields only | CM:290 |
| Loupe body | 1/.5 s/0 | .9/.5 s/0 | E2 P04; not ordinary button | CM:291 |
| Explicit small loupe | .56/.444 s/.032 s | .56/.444 s/.032 s | E2 P04; dynamic low endpoint does not inherit this impulse | CM:292 |
| Menu pulse body | .5/.6 s/.016 s | .5/.15 s/.016 s | E2 P04/F07/P08; pulse target and live ownership separate | CM:293 |

| Parameter | Value | Boundary | Line |
| --- | --- | --- | --- |
| Base lift ζ/r/J; release ζ/r/J | .625/.27 s/.032 s; .7/.5 s/.016 s | E2 P05; both traced calls nontracking | CM:301 |
| Large lift/release | 1/.25 s/0 | E2 P05; the tab bar's mark uses it (2.10.2) | CM:302 |
| Targets | Lift 1; release 0 | E2 L01 | CM:303 |
| Hang | max positive remainder of .22 s×drag−Date elapsed | E2 L01; equal-state return precedes timer invalidation | CM:304 |
| Opacity | Presentation sat(4p); model p; punchout conditional | S1B-L01; not refraction or ordinary-button binding | CM:305 |
| Re-press/start/optical map | open | E2/E1 lifecycle gaps and SB04 if ever selected | CM:306 |

The menu pulse root: normalization 8000, points 50 and 32, drift ratio .7, contact distance 6000, lift 0. (settled law, input open; CM:295)

## The mark of the chosen tab under a finger

The mark of 2.8.7 lifts into the lens of 1.4.9, follows the finger, and lands as the mark again. Springs are ζ/r in seconds. W is the platter's width, w the width and x the left edge of a tab's frame (2.8.8), p the shown progress of the lift.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.10.1 | **Start.** At touch down, with no time or distance threshold, on any enabled tab; only the finger's x counts, and where two tabs overlap the chosen one wins. On another tab, or a plain tap, the mark lifts and travels there at once. With Reduce Motion it moves and never lifts. Not while the bar is being customized. On the minimized bar only a touch on the collapsed platter begins | settled; the minimized bar: settled law, input open (G33) | TL §1 |
| 2.10.2 | **Lift and release.** All on one spring 1/.25, impulse 0, all starting together: the table below | settled | TL §2 |
| 2.10.3 | **Landing.** When no tab is highlighted, the shown centre is less than 8 from its target and .22 s have passed since the lift began | settled | TL §2 |
| 2.10.4 | **Following.** a = (finger x − tab x)/w at touch down, .5 once the finger has crossed to another tab. Mark x = clamp(finger x, a w, W − (1 − a) w) − a w, with w of the tab under the finger; y stays the tab's | settled | TL §3 |
| 2.10.5 | **Springs of the following.** Finger moving: centre .85/.2, size .85/.3. Touch down, release or set by code: centre .85/.4, size .85/.6. Cancel: centre .85/.4. Reduce Motion: both .9/.2 | settled; the size while lift and following both write it open (G29) | TL §3, Open |
| 2.10.6 | **Stretch**, from the acceleration of the shown centre, not from its speed; the touch alone gives none. e(new, old) = .3 new + .7 old is applied to position, then velocity, then acceleration; the state resets after a gap above .05 s. q = acceleration x/2500, signed, + to the right. scaleX = soft(1 + .15 q), scaleY = soft(1 − .25 q), shift x = .2 · width · (1 − scaleX). soft(s) = s from lo = .75 to hi = 1.15; above, hi + m tanh(.55 (s − hi)/m); below, lo + m tanh(.55 (s − lo)/m); m = (hi − lo)/3, so .617 and 1.283 are never passed. The result is sprung 1/.5 at rest, .9/.5 while tracking. Values for the lifted height 70 | settled; read, not confirmed on a device: left and right differ (G28) | TL §3 |
| 2.10.7 | **Stretch at another height.** t = clamp((min(width, height) − 37)/33, 0, 1) blends lo .9 → .75, hi 1.1 → 1.15, 2000 → 2500, rest spring .56/.444 → 1/.5, tracking .56/.444 → .9/.5. It runs only where the flexible-glass check allows it, which includes phones | settled; where it runs: settled law, input open (G33) | TL §3 |
| 2.10.8 | **Between tabs and at the ends.** No snapping while held. Hard stop at 0 and W, 4 beyond an end tab's own place, no rubber band; only the spring overshoots | settled | TL §4 |
| 2.10.9 | **Two sets of words and icons.** The bar's set ignores selection and is cut out under the mark, also at rest; the mark shows a second set, always in the selected colours. No colour fades in time: the edge of the mark passes over the glyph | settled | TL §4 |
| 2.10.10 | **Choosing.** On lift only: the highlighted tab. On the tab already chosen it is a second tap if x never moved 4 or more, else nothing. Off the bar x still picks; if it hits none, the last tab stays. Within 8 of the window's edge or outside, without having moved 8 sideways or 8 up, or on cancel: nothing is chosen. The bar's own code sends no haptics | settled; haptics from elsewhere open (G33) | TL §5 |

| Property (2.10.2) | At rest → lifted |
| --- | --- |
| Size | +8 on every side; 94 × 54 becomes 110 × 70 |
| Mark of 2.8.7, opacity | 1 → 0 |
| Glass and second set, opacity | min(1, 4p): full .038 s after the lift begins; on release it starts to fade after .107 s (computed) |
| Scale of the words and icons | 1 → 1.16 |
| Bending of what lies below | 0 → 9, blur 0; its relation to 2.3.3 was not read (G33) |
| Bending of the lens's own content | 0 → −17.5, which is the −0.25 m of 2.3.12 at m = 70; 0 with Reduce Transparency |
| Inner shadow | radius 0 → 3, opacity 0 → .12, offset y 0 → 7 |

## Touch glow

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.2.15 | **Touch glow white parameter.** 0.75 for clear, avplayer, Control Center and dock; a separate avplayer equality selects 0.5 | settled | GV:240; E3 P01, P02 |
| 2.6.19 | Interaction: an interactive effect "scales and bounces" and is lit from within. These belong to the press and glow slices of the canonical model, not to the variant; only the per-variant glow parameter is recorded here (2.2.15). | settled | GV:365; W13 q5; W12 q4; CM S1b-FluidPress, S1b-TouchGlow |

- Long side under 120: local 1, broad 1, travel 50. Otherwise t = clamp((short − 44)/(160 − 44), 0, 1), blending broad and local from 1 and .3 (small) to 0 and .2 (large); travel 50. (settled law, input open; S55, CM:204)
- Local diameter D = min(1.5 · min(W, H), 160). (settled law, input open; S56, CM:205)
- Local mask blur: sigma over .6 up to 8, support ceil(2.5 sigma), coefficients normalized to 16384 with 8192 added per pass; storage alignment 32/32. (settled law, input open; S56, CM:205)
- Show 1/.1; hide and dissipate 1/.5; centre 1/.15 with tracking response .0015. Dissipating goes to half opacity at scale 2, hiding to 0 at scale 4. (settled law, input open; S57, CM:206)
- Colour triples: broad (.05, 1.05, 1.2, 0), local (0, 1, 1.5, 0). (settled law, input open; S58, CM:207)
- Composition: unpremultiply, colour matrix, clamp straight colour to [−.75, L], premultiply, then source over. (settled, CM:126)

- A new local glow starts at alpha 0 at the supplied centre; the broad glow's alpha is reset only when the container has no window. Its starting velocity is not known. (settled law, input open; S39, CM:188, 312, 314)
- **Main differs on the follow.** It uses a fixed .15 s for the centre. The .15 is only the requested response; the displayed one is the tracking response .0015. (CM:315)

## Approximations in force

**Lift (S1b-FluidPress).** Approved, not on main. The lift is its own spring, with the base, large, target and hang values of the lens table above. (settled values, CM:467) The choices around them:

| Name | Choice | Tag | Source |
| --- | --- | --- | --- |
| FP-BodySelection | The 120 dp long-side boundary and main's normalization | approximation | CM:469 |
| FP-Start | A fresh press starts at zero with a first interval of 0 | approximation | CM:469 |
| FP-Repress | Keep position and speed, cancel the pending wait, apply only the impulse of the changed target | approximation | CM:469 |
| FP-HangClock | Motion-scaled monotonic time, drag = 1/speed | approximation | CM:469 |
| FP-FingerStrain | While held, .05 · (dx² − dy²) through the pressure spring, total clamped to −.22 … .12 | approximation | CM:469 |
| FP-FingerDrift | (sat(point) − .5) · size · max(0, liftScale − 1), from the lift only | approximation | CM:469 |
| FP-OpticalMap | liftScale = exp(.12 · lift); optical depth, strain and gain unchanged | approximation | CM:469 |
| FP-BodyAdoption | When bodies merge, raw spring states are weighted, with the age of the governing body | approximation | CM:469 |
| FP-BackdropRegistration | The backdrop keeps its sampling registration under the drawn transform | approximation | CM:469 |

One transform F(u) = o + A (u − o) + d is applied once around surface and shadow, A = diag(opticalScaleX · liftScale, opticalScaleY · liftScale). (approximation, CM:471)

**Glow (S1b-TouchGlow).** Approved, not on main. "Residual" is what remains unknown against the reference.

| Name | Selected candidate | Residual | Line |
| --- | --- | --- | --- |
| GG-DefaultAdmission | Existing size factory: Small below 120 dp long; otherwise independent binary64 FMA broad/local targets. Shared touch-light setting and density. | Native ordinary caller/trait selection remains unbound. | CM:498 |
| GG-SmoothedPoint | Critical response smoother .15→.0015, response 1; update it before the point. Clamped visual point, raw contact preserved; existing solver and frame admission. Fresh Begin resets point velocity and smoother. | Native initializer/solver/tick/callback admission not bound. | CM:499 |
| GG-BroadHide | Retained broad identity with its own Show .1 / Hide .5. | Native broad hide selection/timing remains open. | CM:500 |
| GG-LocalLifetime | Every Begin creates alpha 0/q1, older records retire. Changed raw travel strictly above 50 dp sets absolute half-alpha/q2; terminal alpha0/q4, response .5. Keep every record until both current alpha and future critical envelope round to Float zero. | Native mode-2 admission and removal scheduling remain unbound. No fixed local count cap. | CM:501 |
| GG-DiskBlur | R=min(.75 short,80) dp as source radius; fixed reduction thresholds2/4/8, analytic Euclidean disk/pixel area, F32 coverage quantization; truncated normalized integer Gaussian, two byte passes, bilinear transport. | Radius→sigma transport, twelve-cubic shape, native raster/padding/sampling not bound. Native spatial residual unknown. | CM:502 |
| GG-TinyMask | Sigma≤.6 uses direct analytic coverage without convolution. | Outside retained native kernel domain; native residual unknown. | CM:503 |
| GG-BackdropLuma | Mean linear-sRGB luminance selects w=FMA(1−L^1.25,.9,L^1.25*.25). Actual application background under transparency; no .45 fallback. | Native membership, cadence and traits unbound. | CM:504 |
| GG-HostMeanGrid | Modern backend records the actual optical host, reduces to8×8, computes linear luminance on GPU, carries one mean texel through the ordered paint chain. | Fixed grid approximates full clipped-area mean and rounded-boundary membership. Adversarial/native residual unknown; only global SDR range≤255 codes is guaranteed. | CM:505 |
| GG-LegacyBackdropMean | API26 uses its existing optical average sample composited over actual background; unavailable source uses actual background. | Averaging precedes nonlinear decode and may precede optical detail. Native residual unknown; global SDR range≤255 codes. | CM:506 |
| GG-SDRMatrix | Recovered coefficients; separate F32 grayscale decode/encode, q cap255/256, cleaned gain and coefficients. Float32 SDR, no LUT/noise/dither/HDR. Each matrix reads incoming D: broad, oldest retirees, current. Signed component clamp[-.75,1] on modern backend. | Native provider/program/Half/aware helper/capture/display topology unbound. Native colour residual unknown. | CM:507 |
| GG-LegacySDRClamp | API26 Canvas matrix clamps to[0,1] before blend, with no software readback. Explicit LEAD decision glow-legacy-clamp. | Difference from chosen signed helper≤.75×effective alpha/channel before final clamp; SDR range≤255 codes. Native residual unknown. | CM:508 |
| GG-BodyAdoption | Same-source adoption deep-copies every channel/epoch. Mixed-source adoption weights alpha/alpha velocity/target and keeps distinct local centres; older records retire. Axis changes affect body strain only. | Native split/rejoin lifetime and weighting joins unbound. | CM:509 |
| GG-FluidTransport | Glow inherits exactly one shared body affine transform, independently expands mask q and inverse-places the centre. Fluid owns A and drift d; no new oscillator. | Frozen shared fluid helper integrated; native affine inheritance/optical map unbound. | CM:510 |
| GG-NoExtraWave | Extra non-affine wave amplitude0 dp; use the shared body transform only. | No recovered producer for an additional wave. | CM:511 |
| GG-ControlGeometryTransport | Slider/switch retain their existing expanded lens bounds and inverse body-centre placement; source radius uses those bounded host dimensions. Shared q/mask/matrix owner remains the same. | The constrained geometry path does not inherit a full A/d optical transform; anisotropic mask and raw-coordinate residuals are unknown. No extra screen law. | CM:512 |
| GG-ExternalPoint | Selectors, slider and switch forward raw point/travel/Begin identity. Row-owned callbackless decorative switch thumbs have no child physical input; parent Surface lighting remains shared. | Row-origin switch changes lack finger-exact location; native coordinate residual unknown. | CM:513 |
| GG-OverflowCoordinates | Retain existing SlidingTabs overflow contact mapping in its one selector owner; verification is deferred by the final review contract. | Frame versus viewport coordinate transport at nonzero contentOffset is unverified. Review finding3 is conditional, not a demonstrated shipped defect. | CM:514 |

- GG-ActiveSettlement: the .0003 and .003 finish thresholds of active glows stay. (approximation, CM:519)
- GG-LegacyMatrix8: API 26 stores 8-bit luminance before the mask; one local test cap is exceeded there and that was accepted as #1072. (approximation, CM:519)

## Open here

The live glow mask, start values and draw order (S55 to S60); the arbitrary-control joins of the lift; hold-to-open continuity. For the mark of the chosen tab: G28, G29, G33.
