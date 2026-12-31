# Press response

What happens while a finger is on the glass: the body swells, follows the finger a little and is lit. Rows of lists and menus, the pills of an alert, and buttons that are not glass do none of it. When each kind of thing that can be tapped shows the finger, for how long, and whether a finger slides on to the next one is in one table for all of them, "Every kind of thing that can be tapped"; the whole part is 2.19.1 to 2.19.27. A row that lies on glass, or holds a switch or a slider, is under "A row of a list on glass". A sheet, an alert, a menu or a popover, which hold rows and buttons, are in short under "Glass that holds rows and buttons". The rows 2.11.1 to 2.11.22 are the button, whole; the sections after them hold the numbers they point to and what the app chose. The mark of a tab bar's chosen tab has its own rows, 2.10.1 to 2.10.10, and so have the thumbs of a switch and a slider, 2.16.1 to 2.16.17.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Spring solver (P1) | Yes, analytic: `ui/GlassMomentum.kt:41-78`, finish test `:89-91` | nothing |
| Small preset .375/.4 free and .625/.262 tracking (S08, S09) | Yes: `ui/spec/FlexSpec.kt:8` | nothing |
| Preset by size, boundary 120 dp (table "By size" below) | Yes: `ui/spec/FlexSpec.kt:9-14` | nothing |
| Lift on the body (2.11.3) | Yes where a body override is passed, always 16: `ui/GlassActionButton.kt:41`, `ui/LiquidGlass.kt:277` | The smaller lift of large glass |
| Finger pull and movement (2.11.5, 2.11.6) | No, another strain: `ui/GlassMomentum.kt:135-156` | All of it |
| Glow size .75 of the short side, at most 80 dp radius (2.11.7) | Yes: `ui/spec/FlexSpec.kt:19-27` | The coverage by distance of 2.11.7 |
| Glow show .1 and hide .5 (S57) | Yes: `ui/spec/FlexSpec.kt:19-27`, targets `ui/GlassMomentum.kt:106-114` | nothing |
| Spot halves and widens after 50 of travel, grows on release (2.11.14, 2.11.16) | No: `ui/GlassMomentum.kt:106-114` | All of it |
| Glow follows the finger at .0015 (2.11.13) | No, a fixed .15: `ui/spec/FlexSpec.kt:19-27` | The smoothed follow |
| Glow colour (2.11.10, 2.11.11) | No, a white tone at gain .12: `ui/GlassRimCache.kt:60-70` | All of it |

## A button under a finger

W and H are the button's size, L its longer and s its shorter side, all unscaled. Springs are ζ/r in seconds, solved as below. What changes with size is in the table after the rows.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.11.1 | **Which glass.** Glass, prominent, clear and prominent clear buttons and every `UIGlassEffect` with `isInteractive` take the same interaction, with contact, movement, lift and flex on. Prominent adds only the tint. None of them takes the lens of 1.4.9 | settled | IG §1 |
| 2.11.2 | **Start.** At touch down, with no hang time | settled | IG §1 |
| 2.11.3 | **Lift.** Held scale (L + lift)/L on both axes, 1 at rest: a round button of 48 goes to 1.33. The whole button grows, words and icon too. The lift is part of the body scale; it has no spring of its own | settled | IG §1; CM:78 |
| 2.11.4 | **Springs.** Lift, pull and movement add up to one target of scale and shift. It is followed on the tracking spring while the finger is down and on the free spring after, impulse 0. The shift is drawn inside the scale: what shows is the shift of 2.11.5, 2.11.6 and 2.10.6 times the whole scale of its axis | settled | IG §1; E2 F06; SR; CONFLICTS.md, item 62 |
| 2.11.5 | **Pull of the finger.** T is the finger's travel from its first point, U the same with the finger clamped to the bounds. On each axis e = abs(U)/(4 D) + (abs(T) − abs(U))/D. Sideways: scaleX + e, scaleY − e, shift e W towards the finger. Up or down: scaleY + e, scaleX − e, shift e H | settled | IG §1; E2 F02 |
| 2.11.6 | **Movement of the button itself**, when it is scrolled or carried. n = acceleration/10000, filtered as in 2.10.6. m is the movement limit (table "By size"): from L = 120 on it is 0, so lo = hi = 1, and **large glass does not stretch by its own movement**. For a side X: lo = max(.9, 1 − m/X), hi = min(1.1, 1 + m/X). Sideways: a = soft(1 + n (hi − 1)) with W, b = soft(1 + n (lo − 1)) with H, soft as in 2.10.6, with its own m = (hi − lo)/3; add a − 1 to scaleX, b − 1 to scaleY and .2 W (1 − a) to the shift. Up or down: axes swapped | settled | IG §1; E2 F03 to F05, I01 to I06; SR; CONFLICTS.md, item 19 |
| 2.11.7 | **Two lights**, both white. The broad light fills the shape evenly. The local light is a soft spot without an edge: a disc of radius R = min(.75 s, 80), blurred by a Gaussian of σ = R. It covers 1 − e^(−½) = .393 at the finger and reaches to about 3 R: the table "Coverage of the local light". R grows with its scale (2.11.14, 2.11.16) | settled | IG §2; FL §3; S56; CONFLICTS.md, item 45 |
| 2.11.8 | **Mask.** Both are cut to the button's own shape, with its corner radii and curve (2.21.10 in [02-refraction.md](02-refraction.md)). A layer does it that copies them from the view, not the distance that the rest of the glass uses (2.21.13) | settled | IG §2; SH §4 |
| 2.11.9 | **Order.** Glass with its edge light, all that the glass holds (words, icons, rows, buttons, their fills too), broad light, local light on top. The lights belong to the view that carries the glass and are the last layer around it, so nothing in it is spared | settled | IG §2; SL 1 |
| 2.11.10 | **Colour.** out = (1 − a) D + a · M D, a = strength · mask, D what is already drawn, encoded and unpremultiplied: everything below, through every surface and not only the group of the glass. An opaque fill is brightened like any colour. **M D is not limited before the mix**, neither to −.75 to 1 nor to white; without headroom the result is cut to 0 to 1 only when it is stored. M is a YCC triple (2.5.5), hue 0: broad (.05, 1.05, 1.2), local (0, 1, 1.5) after a dodge of level q (2.5.6), which multiplies the finished matrix by 1/(1 − q), q at most 255/256. The light has no gain of its own: a layer with a `gain` g above 1 would have the matrix, its constant included, multiplied by g^(1/2.22), but here g = 1. So the light passes white only as far as the headroom H of the display goes, encoded H^(1/2.22) (2.1.13b). No texture; the edge of the light is scattered by one step of rounding (2.0.9) | settled; what the target stores between the two lights: settled law, input open (G87); that D reaches down through every surface: settled law, input open (G94) | IG §2; FL §2; SL 3; ML 6; DT; S58, CM:126, 207; CONFLICTS.md, items 42, 53 and 68 |
| 2.11.11 | **Dodge level q.** By the surface: the table "Level of the local light". The first line that fits wins | settled; bars: settled law, input open (G34) | IG §2; FL §1; SL 9 |
| 2.11.12 | **The lights come up** at touch down, the local one at the finger, clamped to the bounds: strength 0 → full, scale 1, on 1/.1 | settled | IG §3; GR; S57, CM:206 |
| 2.11.13 | **Following.** The centre goes to the clamped finger point on 1/.15 tracking, whose displayed response is .0015: practically at once. Once it has caught up it sticks to the finger | settled | IG §3; GR; S57, CM:206, 315 |
| 2.11.14 | **After more than 50 of travel** the local light goes to half its strength and scale 2, on 1/.5, in one step. The travel is the straight distance between the finger and its first point, neither of them clamped, asked at every move. The change stays for the rest of the touch, also when the finger comes back; a new press starts a new light. The broad light does not change. After .1 / .2 / .3 / .5 s the scale is 1.36 / 1.72 / 1.89 / 1.99 (computed) | settled; that the 50 are points of the piece as it is at rest, not as it is grown: settled law, input open | IG §3; GR; S57, CM:206 |
| 2.11.15 | **Leaving the shape** ends nothing: the local light waits at the nearest edge, the button stays grown, the pull goes on | settled | IG §3; GR |
| 2.11.16 | **Release, cancel and failure** are one path. The body goes to rest on the free spring. On 1/.5 the broad light goes to 0, the local one to 0 and scale 4, then it is removed. A new press starts a new local light while the old one still fades | settled; the body's speed on a new press open (G40) | IG §3; GR; S57, CM:206 |
| 2.11.17 | **Scrolling.** The press neither blocks other gestures nor is blocked by them | settled | IG §3 |
| 2.11.18 | **Neighbours** get nothing: each piece has its own light, cut to itself, and takes only touches inside itself. In a container of several glasses the pieces have the lights, the container has none. No falloff is built. Why it cannot spread: the one maker of the light puts it inside the clipped layer of the pressed piece; a function to hand it to a container exists, but is empty and never called; and the pressed state changes no value of the glass (2.11.20) and is not shared in a group (2.11.18a). So this version does less than the talk "Meet Liquid Glass" (WWDC25, session 219) promises, where the glow spreads to glass nearby (CONFLICTS.md, item 69). Glass that lies on glass is no neighbour: 2.19.15. Neighbours change only where the grown body touches or merges with them: 2.11.18b | settled; in a SwiftUI container: settled law, input open | IG §4; SL 8; GR; PS |
| 2.11.18a | **A press in a group.** SwiftUI: all members share one picture of what lies below, taken before any of them is drawn, and one outline; the press gives scale and shift to its own piece only, and the outlines flow together by 2.6.11a. UIKit: a pressed member that has others beside it leaves the shared layer at once, gets a layer of its own, and goes back on release; the rest keeps its glass. The group sets a capture name of its own there. The lights lie above all glass of the group | settled; the split in UIKit read in the code, not seen running: settled law, input open (G101) | PS |
| 2.11.18b | **What a neighbour shows**: the table "Beside a held piece" | see the table | PS |
| 2.11.19 | **Several icons in one pill.** The pill swells as one, with one local light under the finger and the broad light, both over the icons. An icon has no scale or light of its own. The touched icon is a control of its own and dims as a UIKit system button without glass does (2.19.4 to 2.19.8a, 2.19.11); slid off, the icon alone lets go, no other one lights, and the pill stays lit and grown | settled; that it dims as the system button: settled law, input open (G35) | IG §5; PR §3; PK 2; CONFLICTS.md, item 48 |
| 2.11.20 | **Optics.** A press changes no value of the regular or clear recipe: 256 pairs, at rest and pressed, came out the same. Only the recipe of the focus ring reads the pressed state, and a finger on a phone does not select it. The button of UIKit sets the pressed state, that of SwiftUI never does. An app can still change its own tint or colours. The words of a plain or clear glass button do change: "The same, pressed" in [13-buttons.md](13-buttons.md) | settled; run outside a device | IG §7; GB §3; PS |
| 2.11.21 | **Switched off.** No lights with Reduce Highlighting Effects. With Reduce Motion no lift (2.11.3), no pull and no stretch, on any glass; the lights do not depend on it. No interaction at all where flexible glass is not allowed. A button that is itself switched off: 2.12.11 | settled | IG §1; SR |
| 2.11.22 | **SwiftUI's interactive glass** has the same interaction, defaults and lights, with the glass's own variant and tint. They lie over all that the glass holds, as in 2.11.9 | settled | IG §1; SL 2 |

| By size | L below 120 | L from 120 |
| --- | --- | --- |
| Lift | 16 | 16 → 4 by s |
| Broad light, full strength | 1 | 1 → 0 by s |
| Local light, full strength | 1 | .3 → .2 by s |
| Pull, D | 2000 | 6000 → 24000 by s |
| Movement, m | 10 | 0, not blended |
| Free spring | S08 | S08 → .6/.36 by L |
| Tracking spring | S09 | S09 → .625/.314 by L |

"By s" and "by L" blend with t = clamp((s − 44)/(160 − 44), 0, 1), or the same with L. (settled; IG §1; S55, CM:204) So a pill 48 high and 120 or longer has a local light of about .30 and a broad light of about .97. The size is that of the whole glass, not of a button that lies on it. (settled; SL 10)

**A tab bar of 360 × 62 while a finger drags on it**, computed from these rows. It keeps its lift, its pull and both lights all through the drag: the gesture that chooses a tab does not touch them, and no other gesture can prevent or cancel the press. (settled; the numbers: settled law, computed; SR)

| Part | Value |
| --- | --- |
| Lift | 14.14, scale 1.039 on both axes: 14.1 wider, 2.4 higher |
| Pull, D = 8793, finger 100 / 300 sideways | 1.0 / 3.1 wider, .2 / .5 lower, 1.0 / 3.1 towards the finger |
| Stretch by its own movement | None |
| Lights | Broad .845, local .284, half of that after 50 of travel |

So the bar hardly answers the drag. What visibly stretches is only the lens on it (2.10.6).

**Coverage of the local light** at the distance r from its centre, before strength and shape (settled, FL §3):

| r/R | 0 | .1 | .2 | .3 | .4 | .5 | .6 | .7 | .8 | .9 | 1 | 1.5 | 2 | 2.5 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mask | .39 | .39 | .39 | .38 | .37 | .36 | .34 | .33 | .31 | .29 | .27 | .16 | .08 | .03 | .01 |

**Beside a held piece** (2.11.18b; PS). A round button of 48 is held and grows by 8 on every side; the gap is that at rest. Distances computed from 2.6.11a.

| Neighbour | Gap 0 | 8 | 20 | 60 | Tag |
| --- | --- | --- | --- | --- | --- |
| Same SwiftUI container, spacing 8 | joined already, overlaps more | the outlines join (below 12; they bulge below 16) | nothing | nothing | settled law, input open |
| Same UIKit container, spacing 0 | the shared outline splits at once | nothing | nothing | nothing | settled law, input open (G101) |
| Not grouped, drawn later | overlap: it shows the held piece and its light through its blur | a faint line, at most .3 of the strength on the outermost 1 | nothing | nothing | settled law, input open. A neighbour with a short side of 120 or more takes its picture from further out, so a very weak light can reach it (G101) |
| Not grouped, drawn earlier | is covered | keeps its look; the shadow of the held piece may lie on it | the same, weaker | nothing | settled law, input open |

**Level of the local light** (2.11.11; FL §1; SL 9):

| Glass | Input | q | Tag |
| --- | --- | --- | --- |
| Clear, video, Control Center, dock | none | .75 (2.2.15); video also adds .5 to each channel | settled |
| Prominent button, in a bar too; an app's own glass with a tint | its tint alone: Y = luminance (.2126, .7152, .0722) of the encoded colour, times its alpha | .7 (1 − p) + .25 p, p = Y^1.25 | settled |
| Plain bar button, platter of the tab bar | the brightness z that the scroll edge effect gives the bar, the result of 2.18.22, encoded | .9 (1 − p) + .25 p, p = z^1.25: light .25 to .45, dark .69 to .90 | settled law, input open (G34) |
| The same without that effect | light or dark style | dark .85, light .45 | settled law, input open (G34) |
| Plain button in the content of a page | light or dark style; no brightness reaches it | dark .85, light .45 | settled |
| Sheet, alert, menu, popover with its own glass | light or dark style; none of them sets a tint | dark .85, light .45 | settled |

Two checks, computed: tint (.82, .74, 1) gives Y = .776, q = .37 and a gain of 1.59. A plain dark button over mid gray, .24 at rest, shows .94 at the finger, .88 half way to R and .73 at R; a limit before the mix would make that .57, .55 and .48. That is with headroom 1.2; without any, .23 at rest and .91, .86 and .71 (2.1.13a). So the coverage and the missing limit belong together: one without the other is wrong.

## Which surfaces answer a finger

"Yes" is the interaction above, on the whole surface as one.

| Surface | Answers | Tag |
| --- | --- | --- |
| Button, every glass style | Yes | settled |
| Group in the navigation bar | Yes (2.11.19) | settled |
| Group in a bottom toolbar, a pill of its own (2.13.2) | As in the navigation bar | open (G36) |
| Platter of the tab bar | Yes; its mark has its own rows (2.10.1) | settled |
| Floating tab bar and floating sidebar | Yes | settled; from IG's list of places where the interaction is switched on |
| Accessory of the tab bar | Yes | settled |
| Background of a segmented control | Yes | settled |
| Button of a search bar | Yes | settled |
| Search field | No | settled |
| Thumb of a switch or a slider, mark of the tab bar while lifted | Their own kind: the lens (2.16.1, 2.10.1), without the two lights (2.16.4) | settled |
| Menu | Its own kind: no lift, local light .5, no broad light, a pulse on the menu springs below. The same in light and dark and over any content | settled; opened under a finger that never lifts: open (G94) |
| Rows of a menu | No glass of their own: one shape behind them, a tint of what lies below, follows the finger (2.19.1) | settled |
| Popover | Yes, with its own glass. With glass that the app gives it, only if the app made that interactive. The older presentation, without the zoom, puts no glass here | settled |
| Sheet | Yes, while it is glass; on a solid ground there is no light (2.17.9) | settled |
| Alert | Yes, unless it is shown as a popover or its style rules glass out | settled |
| Action sheet | Yes, by the glass it is shown on, the popover's or the alert's; it has none of its own (2.17.21) | settled; which of the two on a phone: CONFLICTS.md, item 50 |
| An app's own glass | Only if set interactive; a `UIGlassEffect` is not by default. Of several in a container each by itself (2.11.18) | settled |
| Banners | No | open (G38) |

(IG §6; the thumbs and the mark: SW §5; popover, sheet and action sheet: IG §6 with OP §2, §3 and SL 4 to 7; an app's own glass: SL 8; rows of a menu: PR §2; the menu also ML 1 to 4)

## Glass that holds rows and buttons

What a finger does to large glass and to the things on it, in short. The laws are in the rows named.

| | | Row |
| --- | --- | --- |
| **Which glass** | Sheet while it is glass, alert, menu, popover, action sheet; an app's own only if interactive | the table above |
| **Where the lights lie** | Over all that the glass holds: rows, words, pills, filled buttons. Each is brightened by the same law as the glass beside it | 2.11.9, 2.11.10 |
| **How strong** | By the size of the whole glass. From 160 on the shorter side: no broad light, local light .2, lift 4. At the finger that is .2 · .39 = .08, on a small button .39; after 50 of travel half. A menu: only the local light, .5, no lift | "By size", 2.11.14 |
| **Level q** | Dark .85, light .45; an app's own glass with a tint by that tint | 2.11.11 |
| **Finger on a button or row there** | Both answer. The glass lights up from touch down. Below its light, a glass button shows its own lights, as strong as its own size makes them; a button without glass and a pill do what 2.19 says, a row what 2.19.17 to 2.19.22 say | 2.19.15 |
| **Finger on a switch or a slider there** | The glass lights up; the thumb becomes its lens, above that light | 2.19.15, 2.16.3a |
| **Held row of a menu, light, white page** | Its tint is lost near the finger in iOS. The app keeps it, by a limit of its own | 2.19.12; "Held row of a menu in light" below |

**Which filled buttons turn white at the finger**, computed for the local light at .2 and no headroom (SL). The numbers are for an opaque colour as it lies below the light. Dark: a gray from .69 on and a light tint such as .82 .74 1 do. Not a gray of .5 (→ .72), a blue 0 .48 1 (→ 0 .71 1) or a dark violet .40 .31 .64 (→ .59 .44 1). Light: only a gray above .94; .5 → .53, .82 .74 1 → .88 .79 1. Black stays black. A pressed filled button without glass is first changed by 2.19.11, and that colour goes in: in dark a fill of .5 at rest is .6 below the light and shows .87, a black one shows .29, and a gray fill turns white from .62 at rest. If every fill turns white, look first at the strength: in dark, with the 1 and 1 of a small button, a gray of .5 is white.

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
- Body storage d = −.24 (b − 1)/(B − 1), optical depth .24 · tanh(d/.24), thickness exp(depth). (settled as main's storage, not a recovered law: a press changes no optics, 2.11.20; CM:78, S18, S19)

## Values of the ordinary control

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| S06 | **Lift increment.** 16 logical units; for large glass less (2.11.3) | settled | CM:155; C-A3; IG §1 |
| S07 | **Body targets.** Rest 1; held 1.25, the case of L = 64 (2.11.3) | settled | CM:156; E2 F01/F06; IG |
| S08 | **Free body ζ / r.** .375 / .4 seconds | settled | CM:157; E2 P04; IG §1 |
| S09 | **Tracking body ζ / r.** .625 / .262 seconds | settled | CM:158; E2 P04; IG §1 |
| S10 | **Retarget impulses.** Ordinary and tracking 0 | settled | CM:159; P01/P04 inheritance |
| S11 | **Smoothing / projection.** Four parameter-smoothing fields 0; smoothing/projection disabled | settled | CM:160; P01/P04; no extra filter |
| S12 | **Tracking selection.** Finger down uses tracking; release uses free | settled | CM:161; F06/P02/S01; C-A1; IG §1 |
| S13 | **Mass / coefficients.** Unit mass; k=(2π/r)²; c=2ζ√k | settled | CM:162; S02 |
| S17 | **Body stop.** Scale metric ≤10⁻⁶; exact target/zero v when eligible | settled | CM:166; metric / A clock eligibility; S05 and R4 |

S04 and S14 to S16 are choices of the comparison, not laws: enabled centred press, start at rest, monotonic clock, advance the old interval before installing a new target. (CM:153, 163-165)

## Other bodies

| Element | Free ζ/r/J | Tracking ζ/r/J | Boundary | Line |
| --- | --- | --- | --- | --- |
| Large flexible body | .6/.36 s/0 | .625/.314 s/0 | E2 P04; the far end of the blend from 120 on (2.11.4) | CM:290 |
| Loupe body | 1/.5 s/0 | .9/.5 s/0 | E2 P04; not ordinary button | CM:291 |
| Explicit small loupe | .56/.444 s/.032 s | .56/.444 s/.032 s | E2 P04; dynamic low endpoint does not inherit this impulse | CM:292 |
| Menu pulse body | .5/.6 s/.016 s | .5/.15 s/.016 s | E2 P04/F07/P08; pulse target and live ownership separate | CM:293 |

The lift of the lens alone: the thumbs of a switch and a slider use the base row (2.16.3), the tab bar's mark the large one (2.10.2). A button has neither this spring nor a hang time (2.11.3; CONFLICTS.md, item 16).

| Parameter | Value | Boundary | Line |
| --- | --- | --- | --- |
| Base lift ζ/r/J; release ζ/r/J | .625/.27 s/.032 s; .7/.5 s/.016 s | E2 P05; both traced calls nontracking | CM:301 |
| Large lift/release | 1/.25 s/0 | E2 P05; the tab bar's mark uses it (2.10.2) | CM:302 |
| Targets | Lift 1; release 0 | E2 L01 | CM:303 |
| Hang | max positive remainder of .22 s×drag−Date elapsed | E2 L01; equal-state return precedes timer invalidation | CM:304 |
| Opacity | Presentation sat(4p); model p; punchout conditional | S1B-L01; not refraction or ordinary-button binding | CM:305 |
| Re-press/optical map | open; the start of a thumb is 2.16.1 | E2/E1 lifecycle gaps and SB04 if ever selected | CM:306 |

The menu pulse root: normalization 8000, points 50 and 32, drift ratio .7, contact distance 6000, lift 0. (settled law, input open; CM:295)

## The mark of the chosen tab under a finger

The mark of 2.8.7 lifts into the lens of 1.4.9, follows the finger, and lands as the mark again. Springs are ζ/r in seconds. W is the platter's width, f the width and x the left edge of a tab's frame (2.8.8: f = w + 40, with w the item's own width), p the shown progress of the lift.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.10.1 | **Start.** At touch down, with no time or distance threshold, on any enabled tab; only the finger's x counts, and where two tabs overlap (by 8 with 1 to 3 tabs) the chosen one wins, else the first from the left. Which one is chosen does not change during a drag, and there is no hysteresis. On another tab, or a plain tap, the mark lifts and travels there at once. With Reduce Motion it moves and never lifts. Not while the bar is being customized. On the minimized bar only a touch on the collapsed platter begins | settled; the minimized bar: settled law, input open (G33) | TL §1; TG |
| 2.10.2 | **Lift and release.** All on one spring 1/.25, impulse 0, all starting together: the table below | settled | TL §2 |
| 2.10.3 | **Landing.** When no tab is highlighted, the shown centre is less than 8 from its target and .22 s have passed since the lift began | settled | TL §2 |
| 2.10.4 | **Following.** 1:1 from the first point, without a threshold. a = (finger x − tab x)/f at touch down; it becomes .5 at once when the finger first crosses to another tab, and stays .5 for the rest of the touch. Mark x = clamp(finger x, a f, W − (1 − a) f) − a f, with f of the tab under the finger; y stays the tab's. So at the first crossing the target steps by (a − .5) f, f of the old tab, to the right if positive; only the spring softens it. There is no step on the way back or at a later crossing between tabs of one width. The table "Gripped off its middle" | settled | TL §3; TG |
| 2.10.5 | **Springs of the following.** Finger moving: centre .85/.2, size .85/.3. Touch down, release or set by code: centre .85/.4, size .85/.6. Cancel: centre .85/.4. Reduce Motion: both .9/.2 | settled; the size while lift and following both write it open (G29) | TL §3, Open; TG |
| 2.10.6 | **Stretch**, from the acceleration of the shown centre, not from its speed; the touch alone gives none. e(new, old) = .3 new + .7 old is applied to position, then velocity, then acceleration, each a plain difference, new minus old; the state resets after a gap above .05 s. q = acceleration x/2500, signed, + to the right, with no absolute value and no turn into the direction of the movement; x and y act apart. scaleX = soft(1 + .15 q), scaleY = soft(1 − .25 q), shift x = .2 · width · (1 − scaleX), drawn inside the scale (2.11.4). soft(s) = s from lo = .75 to hi = 1.15; above, hi + m tanh(.55 (s − hi)/m); below, lo + m tanh(.55 (s − lo)/m); m = (hi − lo)/3, so .617 and 1.283 are never passed. The result is sprung 1/.5 at rest, .9/.5 while tracking. Values for the lifted height 70 | settled; read, not confirmed on a device: left and right differ (G28) | TL §3; SR |
| 2.10.6a | **What is sampled, and on which clock.** The centre as it is shown in the window, with the lens's own shift and the bar's in it; not its target and not the finger. Once per update of the screen, not per touch. The time step is the difference between the model times of two updates. In force for a lens that travels by itself too: our conclusion, since it is the shown centre that is sampled; the reading does not speak of that case, nor of how this time runs when animations are set to another speed | settled for a finger's drag; a travel by itself and another speed of animations open (G28) | SR |
| 2.10.6b | **Frame rate.** The .3 and .7 hold per sample, so the look depends on the rate: each of the three filters has a time constant of 2.8 updates, 47 ms at 60 Hz and 23 ms at 120. To look at time steps dt as iOS does at a given rate, take 1 − .7^(dt · rate) in place of .3 | settled; the rate during a drag open (G28) | SR |
| 2.10.6c | **When.** From the lift to the landing, held or let go. None at rest, at even speed, in the first samples after the gap above, and with Reduce Motion (2.11.21). While braking it turns into its opposite | settled | SR |
| 2.10.6d | **How much**, for a lens 110 wide that a finger takes 200 along in .4 s, at 120 Hz, width / height. To the right 1.16 / .74 at .32 s, then .84 / 1.16 while braking. To the left .81 / 1.20, then 1.13 / .78. At 60 Hz it is weaker, 1.14 and .84 wide to the right, and up to .05 s later. In .8 s instead of .4 about 1.08 and .92 both ways | computed, for a finger that starts and stops smoothly | SR |
| 2.10.7 | **Stretch at another height.** t = clamp((min(width, height) − 37)/33, 0, 1) blends lo .9 → .75, hi 1.1 → 1.15, 2000 → 2500, rest spring .56/.444 → 1/.5, tracking .56/.444 → .9/.5. It runs only where the flexible-glass check allows it, which includes phones | settled; where it runs: settled law, input open (G33) | TL §3 |
| 2.10.8 | **Between tabs and at the ends.** No snapping while held. Hard stop at 0 and W, 4 beyond an end tab's own place, no rubber band; only the spring overshoots. The clamp works on the size before the growth of 8 | settled | TL §4; TG |
| 2.10.9 | **Two sets of words and icons.** The bar's set ignores selection, except while the bar is being customized, and is cut out under the mark, also at rest; the mark shows a second set, always in the selected colours. No colour fades in time: the edge of the mark passes over the glyph | settled | TL §4 |
| 2.10.10 | **Choosing.** On lift only: the highlighted tab. On the tab already chosen it is a second tap if x never moved 4 or more, else nothing. Off the bar x still picks; if it hits none, the last tab stays. Within 8 of the window's edge or outside, without having moved 8 sideways or 8 up, or on cancel: nothing is chosen. The bar's own code sends no haptics | settled; haptics from elsewhere open (G33) | TL §5 |

| Property (2.10.2) | At rest → lifted |
| --- | --- |
| Size | +8 on every side; 94 × 54 becomes 110 × 70 |
| Mark of 2.8.7, opacity | 1 → 0 |
| Glass and second set, opacity | min(1, 4p): full .038 s after the lift begins; on release it starts to fade after .107 s (computed) |
| Scale of the words and icons | 1 → 1.16 |
| Bending of what lies below | 0 → 9, besides the bend of the lens itself (2.3.29) |
| Bending of the lens's own content, inner shadow | From 0 to the values of 2.3.27 and 2.3.28 |
| Split of the colours at the edge | 2.3.22 to 2.3.25 |

**Gripped off its middle** (2.10.4; settled, TG). Finger's way from touch down on the chosen tab to the crossing, and the step of the target there, for f = 110:

| a at touch down | To the left: way, step | To the right: way, step |
| --- | --- | --- |
| .3 | 33, 22 ahead | 77, 22 back |
| .5 | 55, none | 55, none |
| .7 | 77, 22 back | 33, 22 ahead |

## The thumb of a switch and a slider under a finger

At rest: 2.15.1 to 2.15.10 in [11-families.md](11-families.md). Both thumbs are the lens of the tab bar's mark in its small form. The switch is the one that apps get (2.15.1a); its whole tap stands in one place, "A quick tap on a switch" below the rows. W is the length of the slider's track, p the shown progress of the lift.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.16.1 | **Start.** Switch: .01 s after the finger lands, without any movement. There is no tap by itself and no time that parts a tap from a hold: the press lifts the thumb, letting go flips it. In a scroll view or a list the press waits .15 s. Slider: at touch down, only on the thumb, whose touch area is at least 48 × 48; a touch elsewhere on the track does nothing | settled | QT; SW §4 |
| 2.16.2 | **Growth**, on the spring of the lift, about the thumb's own middle. Switch: its bounds go from 37 × 24 to 58 × 38.33; held, it reaches 5.17 beyond the track above and below and 8.5 past its end, after an overshoot to 59.7 × 39.5. Slider: by 1.55 on both axes, 37 × 24 → 57.35 × 37.2, so 10.175 more on each side; track and fill stay as they are, and the fill is still reckoned with 37 (2.15.6) | settled; the overshoot computed | QT; SW §4; SD |
| 2.16.3 | **White pill to clear glass.** Lift, landing, the shortest time of .22 s and the opacity min(1, 4p) are those of the lens ("The lift of the lens alone", base row). The glass of the switch does not fade itself: its material goes from nothing to the slider's with the lift, and only the copy above the page (2.15.10a) has that opacity (2.3.29d). Under it the switch's pill fades out with the lift, on the same spring; the slider's white backing and its shadow (2.15.5) fade out together with the lift, and while it is lifted no outer shadow is set, only the inner one of the glass (2.3.28). What the edge shows, with its ring of blur: 2.3.21 to 2.3.31. Landing is the way back | settled | QT; SW §4, §5; GP §3; LE §3 |
| 2.16.3a | **Where and when.** On any ground: neither control asks what it lies on, nor does the lens. On a sheet, an alert, a popover, a menu, a bar or other glass the thumb becomes its lens as on a page; what is seen through it there: 2.15.10a. What stops it, for the slider: Reduce Motion (2.16.15), a thumb image of the app's own (2.15.8); with Reduce Motion the switch's thumb does not grow, and whether it still becomes glass is open (G98). For both: the control or a view above it is hidden, or it is in no window; the old design; CarPlay without the new one. Reduce Transparency keeps the lens and sets the bending by its own content to 0 (2.3.27). SwiftUI's `Slider` and the switch style of its `Toggle` make these same two controls and hand over nothing about glass; to its switch `Toggle` gives only style, tints and value | settled; whether the new design is on for an app: G103 | LG 1 to 3, 5; QT |
| 2.16.4 | **No touch light.** Neither the broad nor the local light of 2.11.7 is drawn on a thumb, nor on the lens of the tab bar | settled; CONFLICTS.md, item 26 | SW §5 |
| 2.16.5 | **Stretch.** 2.10.6 at the small end of 2.10.7: .9 to 1.1, divisor 2000, .56/.444. Only from the thumb's own acceleration, and only the glass thumb. Sign, sampling and shift as for the tab bar's lens (2.10.6 to 2.10.6c). The switch is 38.33 high when held, a little above that end, so there .894 to 1.102 and divisor 2020 | settled; the switch's numbers: settled law, input open | SW §4; SR; QT |
| 2.16.6 | **Switch, moving.** The middle of the thumb follows the finger, held between its two ends (2.15.1) with a soft limit of 12. Changed by code, the switch only slides: no lens | settled; the form of the soft limit open (G98) | QT |
| 2.16.7 | **Switch, end of a touch.** Letting go of a tap flips it. Which side a drag ends on, and what a cancel or a finger that leaves does, was read only from the other switch (CONFLICTS.md, item 65) | the tap settled; the rest open (G98) | QT |
| 2.16.8 | **Switch, tap.** The same path as a hold, only shorter: the thumb crosses as glass, and the way back starts no sooner than .22 s after the lift. All of it on springs, without a timeline: "A quick tap on a switch" | settled | QT |
| 2.16.9 | **Switch, haptic.** Not read for the switch that apps get; the other one gives a light impact at full strength at each flip by hand | open (G98) | SW §2 |
| 2.16.10 | **Slider, following.** The value changes by finger travel/W, at once and without a spring. So the thumb's centre moves (W − 37)/W of the travel. It keeps the place where it was taken and never jumps to the finger; the fill still ends under its centre (2.15.6) | settled | SW §4 |
| 2.16.11 | **Slider, steps.** t is the tick, x the raw value: shown = t + p ((x − t)/p)^5. Here p is the reach: half way to the neighbour if only ticks are allowed, and then the nearest tick counts; else .05 of the range. The value given to the app is the tick | settled | SW §4 |
| 2.16.12 | **Slider, past an end.** s = 12/W, c the end, x the raw value: shown = c + s (1 − 1/(1 + .55 (x − c)/s)). With e the shown overshoot in points, 0 to 12: length of the track W + .73 e, its shift outwards .77 e, its height less by up to 2, by e/12. The thumb stays at the end of the lengthened track; colour and lens go along | settled; where length and shift act from: settled law, input open (G58) | SW §4; SD |
| 2.16.13 | **Slider, letting go or cancel.** target = value + speed · .099, the addition dropped if it is below 10 points; then to the tick if there is one; then inside the ends; on 1/.4. Set by code with animation: .8/.4. The app's last "touch up" comes when the thumb has arrived | settled | SW §4 |
| 2.16.14 | **Slider, haptics.** At an end, and at each new tick between the ends, at most every .04 s; none at touch down. Strengths: lower end .3, upper end .6, tick .4 | settled; the kinds open (G59) | SW §4 |
| 2.16.15 | **Reduce Motion.** No thumb stretches (2.11.21), and neither thumb grows. The slider's does not lift either | settled; whether the switch's still turns to glass: open (G98) | SW §4; QT; SR; CONFLICTS.md, item 64 |
| 2.16.16 | **Not available** (its look: 2.15.9). The control is passed over: the touch goes to its row, which turns gray and takes the tap if it can be selected, and else does nothing. A list scrolls from there; from a control that is available it does not | settled; SwiftUI's rows not read (G112) | NA 4 |
| 2.16.17 | **Made unavailable while a finger holds it.** The look of 2.15.9 comes at once. **Slider:** the hold ends at once and the lens lands, animated; the value stays where the finger had it, with the run-on of 2.16.13; the app gets "touch up", then "value changed". **Switch:** the hold goes on, the lens stays up until the finger lifts, and then the switch flips as if it were available; the app gets "value changed", then "touch up". A value set by the app still moves, animated or not, in both | settled; run outside a device, but that nothing cancels the hold of the switch was read (G112) | NA 5, 6 |

**A quick tap on a switch** (2.16.8; QT). What starts when, springs as ζ/r in seconds:

| Start | What | Goes to | Spring | Tag |
| --- | --- | --- | --- | --- |
| The press, .01 s after the finger lands | size; lift; white pill; bend of what lies below and its blur (2.3.29) | 58 × 38.33; 1; 0; 9 and 0 | .625/.27 | settled |
| Letting go | middle of the thumb, tint of the thumb | the other end | 1/.3 | settled |
| Letting go | track colour, a strip with a gradient that is pushed across | on; off | 1/.68; 1/.40 | settled |
| Letting go, but no sooner than .22 s after the press | size; lift; pill; bend and blur | 37 × 24; 0; 1; 50 and 6 | .7/.5 | settled |

The way back meets a spring that still runs, so it gets that spring's impulse ("The lift of the lens alone"); a first lift does not. Whether its glass splits the colours: G99.

The same over time, all of it computed from these springs: from off to on, let go .07 s after the press, without the stretch, t from the press. "Beyond the track" is how far the lens reaches past it; a minus is inside.

| t, s | Size | Way of the middle | Beyond the track: above and below / near end / far end | Bend at the rim | Its blur | Pill | Way in a list |
| --- | --- | --- | --- | --- | --- | --- | --- |
| .06 | 47.7 × 31.3 | 0 % | 1.7 / 3.4 / −18.6 | 29 | 2.9 | .49 | 36 % |
| .12 | 57.7 × 38.1 | 28 % | 5.1 / 2.1 / −7.4 | 9.6 | .1 | .01 | 72 % |
| .17 | 59.7 × 39.5 | 62 % | 5.7 / −4.3 / 1.0 | 5.7 | 0 | 0 | 87 % |
| .25 | 56.1 × 37.0 | 89 % | 4.5 / −12.0 / 5.1 | 12.7 | .5 | .09 | 97 % |
| .35 | 43.7 × 28.6 | 98 % | .3 / −20.2 / .9 | 37 | 4.1 | .68 | 99 % |
| .47 | 36.7 × 23.8 | 100 % | −2.1 / −24.1 / −2.2 | 50 | 6 | 1 | 100 % |

- **In a list** a tap shorter than the .15 s of 2.16.1 starts lift and slide together, when the finger lifts: sizes, bend and pill as above, the way as in the last column. (settled law, input open: the order of the recognizers was read, not run)
- **With the stretch** (2.16.5) the largest is, turning on, 62.5 × 37.5 at .18 s with 120 updates a second or 61.1 × 38.2 with 60; turning off about 57.3 × 40.1 at .14 s, or 58.8 × 39.9. (computed; settled law, input open)
- **A second tap** while the lens still moves, within about .5 s, gives the lift an impulse too: 60.6 × 40.1 at .13 s. (computed)

## Rows, pills and buttons

Rows of lists and menus, the pills of an alert, and buttons are not glass, or answer beside their glass; the model holds them because they lie on glass and beside it. Nothing spreads from the finger. "a / b" is light / dark, springs are ζ/r in seconds. The app was not compared with this section yet.

**What a finger makes of them:**

| # | | Row of a list, plain or inset | Row of a menu | Button without glass | Pill of an alert or an action sheet | Tag |
| --- | --- | --- | --- | --- | --- | --- |
| 2.19.1 | **What changes** | The row's background becomes systemGray4, opaque: 209, 209, 214 / 58, 58, 60. On glass a see-through fill instead: 2.19.17. The lines above and below the row go | One shape lies behind the rows. It is no gray of its own but a tint of what lies below it, 1.008 D − .084 / .968 D + .12 for a gray D there (2.19.12); "gray" below means that tint too | Its words, icon and fill, by kind: 2.19.11 | The pill's opacity: .4. In the inline style of an action sheet nothing | settled; how the menu's gray is drawn: as in 2.9.1 (G8) |
| 2.19.2 | **What stays** | Picture, title, second line | Words and icon | Size | Words, red ones too | settled |
| 2.19.3 | **Shape** | The whole row, edge to edge, corner 0; an inset group cuts it with its own corner (2.14.16); the same on glass. The sidebar style: 2.19.19 | 10 in from the left and right, full height of the row, corner 22 (the menu's 32 − 10). The first row starts 10 below the edge of the menu, the last ends 10 above it. Medium and small items: 10 in from above and below, 2 from the left and right, corner 24 (32 − 8). The curve: 2.21.10 | The button's | The pill's (2.9.7) | settled |

(PR §1 to §4; MH, RW)

### Every kind of thing that can be tapped

Each column is one law, for all kinds. **Rest**: how long a finger lies there before anything shows. **Quick tap**: what one shows that is shorter than that, or than the way in. A **tick** is one of the selection haptic, at least .04 s after the last. A switch and a slider: 2.16.1 to 2.16.17; the mark of a tab bar: 2.10.1 to 2.10.10; the swelling and the lights of glass, which have no rest: 2.11.1 to 2.11.22.

| Kind | Rest (2.19.4) | Comes (2.19.5) | Goes (2.19.6) | Quick tap (2.19.6a) | Slides on (2.19.8) | How far it may leave (2.19.8a) | A scroll (2.19.7) | Tick (2.19.10) | Tag |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Pill** of an alert or an action sheet | None, also if the pills scroll | In .1 s (2.19.23) | In .1 s (2.19.23) | Full gray at the lift, which then fades | Yes, to every pill. Where the finger may start: 2.19.25 | No limit. Off all pills none is lit | 2.19.26; one that fits does not scroll | Volume .4 at each new pill; none at the one the finger starts on, none on leaving | settled |
| **Row of a menu** | .15 s, or the lift if that is sooner | In its place at once, fading in on 1/.3 | Fades out on 1/.3 | The gray from the lift on | Yes, to every row: place, size and corner glide there on 1/.18 | No limit. Off all rows none is lit | During the rest a menu that scrolls scrolls. After it, if the rows overflow or the menu has a preview, a movement of 10 ends the choice, counted from the moment the choice begins. In one that fits, no limit | Volume .4 at each new row; none at the first, none on leaving | settled; the 10: from the code, not run |
| **Palette, medium and small items** in a menu | As the row | As the row | As the row | As the row | Yes, from item to row and back | As the row | As the row; 10 ends the choice also if their own strip overflows | As the row | settled |
| **Row of the menu of Control Center** (2.17.47) | None, also on the header and the footer; on a row of a list that scrolls .15 s | In one step | In one step. After a lift on it, it stays lit while the menu closes | Not read | Yes, to every row, the footer too | No limit. Off all rows none is lit | During the rest the list scrolls. After it: open (G111) | Volume .3 at each new row, also at the first and on leaving all | settled; the open cell apart; for the version: 2.17.47 |
| **Row of a list**, on a page or on glass | .15 s, also if the list is short; none if the app switches scrolling or this delay off. A finger that moves in a direction that cannot scroll shortens it only if the touch began on a control, which a row is not | In one step. What comes before it on glass is the light of the glass (2.19.15) | In one step; after a lift: 2.19.9, 2.19.9a | The gray at the lift | No | To the edge of the row; back on the same row it is lit again | During the rest: no gray at all. After it: the gray goes as the scroll starts | None | settled |
| **Button without glass, UIKit** | None; in a scroll view .15 s, also if the content fits, or until the finger moves where nothing can scroll | At once | System button .47 s. Plain, gray, tinted and filled .25 s, default ease: the fill blends, words and icon cross-fade | The full change for .12 s | No | 70 outside its edge, 25 on a tablet. There it lets go, and inside that line it is lit again, both in the time of "Goes" | During the rest as a row. After it none: the button holds the scroll back | None | settled; the curve of the .47 s open (G93) |
| **Button without glass, SwiftUI** | None; in a scroll view .15 s; whether also if the content fits: open (G93) | At once | At once | Not read | No | As in UIKit, but at once | Open (G93) | None | settled; the time it goes: settled law, input open (G93); the open cells apart |
| **Glass button**, its words | The two rows above, by toolkit | The same | The same | The same | No | The same | The same | None | settled |
| **Button of a bar**: in a glass group, in a bottom toolbar, the X, the check mark | As the system button of UIKit | The same | The same | The same | No: a finger outside only lets its own button go (2.11.19) | The same | The same | None | settled; the time it goes, and SwiftUI's own bar buttons: settled law, input open (G35) |
| **Segmented control** | None | The words of a segment that is not chosen go to .2 / .4, in .47 s | In .47 s | Not read | Yes, and the lift chooses. A finger that starts on the chosen one drags the mark | Off all segments none is lit; back on one it is | None starts while the control holds the finger; before that only a drag up or down gets through | No tick: the feedback of a press down and of a press up | settled |
| **Edit menu**, the bar with Copy and Paste | None | In one step | In one step | Not read | Yes, to its arrows too, and the lift does it | No limit | Nothing is lit while its strip is dragged; if the strip bounces, a movement of 10 ends the choice | None found | settled |

(PK, table and 1 to 5; SO 1 to 5, 9, 11; PR §1 to §4; MH; RW. Where PK and SO differ, PK holds, and what neither explains is open. RW and MH were made without knowledge of the model; they confirm the rows of lists and menus but for what CONFLICTS.md, items 72 to 75, names. What an older source or the model had otherwise: items 82 and 87.)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.19.9 | **Lifting.** Where a finger slides on (2.19.8), the thing under it at the lift is done, wherever the finger started; with none under it nothing is done, and an alert or a menu stays. Where it does not, as on a row of a list or a button, only the one it started on can be done, inside the limit of 2.19.8a. A UIKit row that opens a page keeps its gray, now as "chosen", while the page opens; on the way back it fades with the time and curve of that transition, also under a finger that swipes back. Every other list row: 2.19.9a. A menu row that keeps the menu open loses the gray after .1 s | settled; the curve of the way back: settled law, input open (G89) | PR §1, §2; SO; PK 1 |
| 2.19.9b | **Switched off, and red.** In an alert, an action sheet and a menu one that is switched off is not lit, gives no tick and does nothing; the last one goes out. The menu of Control Center does not ask. A red one is as any other | settled; Control Center: settled law, input open (G111) | SO 1 to 5 |
| 2.19.23 | **The fade of a pill** runs on the curve (.42, 0, .58, 1), .1 s both ways, so two pills cross as the finger moves on. **It does not turn round where it stands**: a new fade starts from the value set last, not from the one shown. So a pill that is let go on its way in jumps to its full gray and fades from there | settled; run outside a device | PK 1 |
| 2.19.24 | **The action of a pill** runs in the same pass in which its fade out begins: first the pill is let go, then the action is called. The alert begins to go (2.17.3) there too, while the pill is still gray | settled; the alert's part read, not run | PK 1 |
| 2.19.25 | **One gesture for the whole popup.** An alert, an action sheet, a menu and the menu of Control Center each have one, which asks at every movement what lies under the finger. So a finger may start on the words or on empty glass and slide on to a pill or a row. It may not start beside the popup. Two exceptions: the press that opened a menu goes on into it, in Control Center once it is over another item; and an app can hand a gesture of its own to an alert. A finger that starts on a control inside a menu does not choose. None of them scrolls by itself at its edge. At accessibility text sizes a moving finger in an alert takes a new pill only if one is lit already. The edit menu and the floating tab bar of a tablet work the same way. The buttons at the bottom of a sheet do not: such a button hears only a finger that starts on it | settled; a finger that starts in the text field of an alert: settled law, input open (G110) | SO 1 to 6 |
| 2.19.26 | **An alert that scrolls** (2.17.6c). On a pill or between two the pill is lit at once, and a drag can still scroll the pills; then all go out in .1 s, and nothing can be chosen until the scroll ends. On words that scroll the drag comes first: the choice begins only once it has failed. Empty glass goes with the scrolling part it lies in; outside both the choice begins at once. Words that fit: open (G110) | settled; read, not run | PK 3; SO 1 to 5 |
| 2.19.27 | **In 24B156** the pill, the wait of rows and menus and the rules of the finger are the same. The shape behind menu rows glides on 1/.12, a submenu can also open after .05 s, and the ticks come from a library of haptics. The edit menu, segments and bars were not compared | settled | PK 6; SO 8 |

**2.19.9a A list row after the lift**, page and glass alike; on glass the fade is one of the effect, in the same time:

| Row | Its gray | Tag |
| --- | --- | --- |
| UIKit, opens a page | Stays, and fades on the way back (2.19.9) | settled; the curve open (G89) |
| SwiftUI, holds a button | Fades in .3 s from the lift, 1/.3 | settled |
| SwiftUI, opens a page | Fades as with a button, or stays as in UIKit | open (G109) |
| UIKit, collection list, with a primary action | The highlight fades in .3 s from the lift, 1/.3 | settled |
| Any that the app clears with animation | Table: fades in .5 s, default ease. Collection list: .3 s, 1/.3 | settled |
| Any that the app clears without | Goes at once; in a table it has been gray for .1 s at least | settled |

(PR §1; RW 3)

**2.19.11 What a press makes of a button without glass.** "x .75" is alpha times .75, "white .1" is white mixed in at .1. The colours at rest: 2.20.1 in [13-buttons.md](13-buttons.md).

| Kind | Words and icon, light / dark | Fill, light / dark |
| --- | --- | --- |
| UIKit system button; SwiftUI borderless | opacity .2 / .4 | none |
| UIKit plain | x .75 / white .2 | none |
| SwiftUI plain | opacity .75 / .75 | none |
| Gray: UIKit gray, SwiftUI bordered | x .75 / white .1 | x .75 / white .05 |
| Tinted: UIKit tinted, SwiftUI bordered with a tint | x .75 / white .1 | the tint at .117 / .175, in SwiftUI .117 / .35. In UIKit yellow in light .13, red and pink in dark .14 |
| Filled: UIKit filled, SwiftUI prominent | x .75 / x .75 | x .75 / white .2 |

(settled; PR §3 and addresses)

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.19.12 | **The tint of a held menu row** is a colour matrix on the encoded rgb below it, alpha 1. Light, rows for r, g, b: (1.177642, −.142601, −.027040), (−.072188, 1.107983, −.027796), (−.072943, −.141469, 1.222412), each − .084. Dark: (1.060532, −.077966, −.014566), (−.039318, 1.022549, −.015231), (−.039983, −.076969, 1.084952), each + .12. It is the lowest thing in the list, on the finished glass; the light (2.11.10) lies over it. **In light over a white page that light hides it near the finger**, since both are cut at the headroom. How far, the two readings give differently (G108): ML without headroom within 92 of a resting finger, with 1.2 within 30; MH within about 60, and with 1.2 almost, but not wholly, at the finger itself. The rest of this row is ML. Without headroom it is 6 of 255 darker than the glass at 117 and 20 at 220. After 50 of travel, when the light is halved, it is 4 to 14 darker up to 220 from the finger, the farthest point computed; beyond that the difference goes on to 20. Over mid gray it can always be seen, 247 / 224 at the finger. In dark it is clear to see, except at the finger over a ground of mid gray or brighter (MH). What the app does instead: "Held row of a menu in light" under Approximations in force | settled; how it is drawn: as in 2.9.1 (G8). The distances and differences: computed for R = 80, with 2.1.13a, so settled law, input open (G20); how far the light hides it: open (G108) | PR §2 and addresses; ML 5, Colours; MH, Corrections; CONFLICTS.md, item 73 |
| 2.19.13 | **A menu row with a submenu** opens by itself when the finger rests on it, after .5 s or .1 s by the style of the menu | settled; which style a phone uses open (G91) | PR Open and addresses |
| 2.19.14 | **On a glass sheet.** A row: 2.19.17 to 2.19.22. A button does the same as on a page. A gray button has a vibrant fill at rest (2.9.1); pressed, a finished colour is handed over, which would be the flat gray of 2.19.11 | settled; the gray button: settled law, input open (G90) | PR §4 |
| 2.19.15 | **The light of the glass** (2.11.7) shows as well, at any point of a glass that answers, whatever lies there, and from the touch itself (2.11.2). So in a sheet that scrolls it is there .15 s before the gray of the row. **A button on the glass and the glass both answer**; neither can stop the other, and nothing asks whether glass lies on glass. A glass button shows its own lights, by its own size, and those of the glass over them; a filled button without glass its dimming (2.19.11) and the lights of the glass over it. In SwiftUI the glass asks only whether the finger is inside its bounds. **A switch and a slider do not hold the light back**: the switch has no tap by itself (2.16.1; the other one says no only to its own), the slider only once it tracks, and at touch-down it does not yet. The light lies on the sheet and the lens of the thumb in the window above it (2.15.10a), so the light shows round the lens and is not drawn over it | settled; traced, not executed; the switch open (G98); the slider: settled law, the order of gestures and views read, not executed; whether a segmented control holds the light back: open (G94) | PR §4; SL 11, 12; LG 9 to 11 |
| 2.19.16 | **SwiftUI's lists** run on the same lists and states, but a row lights only if it holds a button or a link, has a selection value, or has a primary action or a menu | settled law, input open: the selection value of a row in a list without a selection (G93) | PR §1; RG |

### A row of a list on glass

What a row does on glass, and when a finger on or beside a switch or a slider lights its row. "On glass" is inside a view with a glass ground: a sheet, a popover, a glass panel of the app's own. D is the encoded colour of the glass below the row, 0 to 1. The shape is that of 2.19.3, the times are those of 2.19.4 to 2.19.10, and the light of the glass comes on as well, whatever the row does (2.19.15). The cell's choice of its colour was also run, outside a device; everything else here was read in the code.

The colours of 2.19.17 and 2.19.18 need an app built with the iOS 26.1 SDK or later (2.9.1a). In an app built with an older one a touched row is the opaque gray of 2.19.1 on glass too. The fill of a sidebar's row (2.19.19) is one of the four of 2.9.1, which have no such condition.

| # | On glass | At rest | Touched or selected | Tag | Source |
| --- | --- | --- | --- | --- | --- |
| 2.19.17 | **Row of a plain list** | Clear | The fill of the gray pill (2.9.2): light D − .12 for D of at least .25, dark .89 D + .11. A glass of 240 gives about 209 in light, one of 40 about 64 in dark | settled law; the blend with the glass open (G8) | RG; at rest also PR §4 |
| 2.19.18 | **Row of a grouped list**, inset or not | Light D − .06, dark .94 D + .06 | As 2.19.17. That fill replaces the one at rest; the two do not add up | settled law; the blend with the glass open (G8) | RG |
| 2.19.19 | **Row in the sidebar style** | Not read | Touched: nothing. Selected: the fill of 2.19.17 with corner 26; on a page the flat tertiary fill (2.9.10), same corner | settled; its inset at the sides not read (G93); the blend as above | RG |

On a page and on glass alike:

| # | Finger | UIKit | SwiftUI, in a `List` or `Form` | Tag | Source |
| --- | --- | --- | --- | --- | --- |
| 2.19.20 | **On the switch** | The row does not light: a control that tracks the finger blocks its row | The same; it is the same switch (2.16.3a) | settled for UIKit; SwiftUI follows from the switch it hosts | RG |
| 2.19.21 | **On the slider** | The row does not light | The same | settled law; the slider's own tracking not read (G93) | RG |
| 2.19.22 | **Beside the switch or the slider, or on a row of text alone** | The row lights like any other, unless the app turns selection off, as the cells for controls in Apple's Settings do | Nothing: such a row has none of what 2.19.16 asks for | settled; SwiftUI: settled law, input open (G93) | RG |

## Touch glow

The laws are 2.11.7 to 2.11.16. Here is what the older sources add.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.2.15 | **Touch glow white parameter.** 0.75 for clear, avplayer, Control Center and dock; a separate avplayer equality selects 0.5 | settled | GV:240; E3 P01, P02 |
| 2.6.19 | Interaction: an interactive effect "scales and bounces" and is lit from within (their words; the order is 2.11.9). These belong to the press and glow slices of the canonical model, not to the variant; only the per-variant glow parameter is recorded here (2.2.15). | settled | GV:365; W13 q5; W12 q4; CM S1b-FluidPress, S1b-TouchGlow |

- Local mask blur, as the reference computes it after halving the picture until sigma is small enough (within .010 of the table of 2.11.7; FL §3): sigma over .6 up to 8, support ceil(2.5 sigma), coefficients normalized to 16384 with 8192 added per pass; storage alignment 32/32. (settled law, input open; S56, CM:205)
- The broad glow's alpha is reset only when the container has no window. The starting velocity of a new local glow is not known. (settled law, input open; S39, CM:188, 312, 314)
- **Main differs on the follow.** It shows the requested .15 s of 2.11.13, not the displayed response. (CM:315)

## Approximations in force

**Body (S1b-FluidPress).** Approved, not on main. Its separate lift with a hang time, its strain and its drift do not hold for a button: 2.11.3 and 2.11.5 replace FP-FingerStrain and FP-FingerDrift, and the boundary of FP-BodySelection is now read (CONFLICTS.md, items 16 and 17). What is left:

| Name | Choice | Tag | Source |
| --- | --- | --- | --- |
| FP-Start | For the lens only: a fresh press starts at zero with a first interval of 0 | approximation | CM:469 |
| FP-HangClock | For the lens only: motion-scaled monotonic time, drag = 1/speed | approximation | CM:469 |
| FP-OpticalMap | For the lens only, where its size is not read: liftScale = exp(.12 · lift); optical depth, strain and gain unchanged. The mark of the tab bar and the thumbs have read sizes (2.10.2, 2.16.2) and do not use it | approximation | CM:469 |
| FP-Repress | Keep the body's position and speed (G40), apply only the impulse of the changed target; for the lens also cancel the pending wait | approximation | CM:469 |
| FP-BodyAdoption | When bodies merge, raw spring states are weighted, with the age of the governing body | approximation | CM:469 |
| FP-BackdropRegistration | The backdrop keeps its sampling registration under the drawn transform | approximation | CM:469 |

One transform F(u) = o + A (u − o) + d is applied once around surface and shadow, A = diag(opticalScaleX · liftScale, opticalScaleY · liftScale). For a button liftScale is 1, and A and d are the scale and shift of 2.11.4. (approximation, CM:471)

**Glow (S1b-TouchGlow).** Approved, not on main. "Residual" is what remains unknown against the reference. GG-DefaultAdmission and GG-BroadHide are no longer choices: 2.11.7, 2.11.12, 2.11.16.

| Name | Selected candidate | Residual | Line |
| --- | --- | --- | --- |
| GG-SmoothedPoint | Parameter smoothing with response 1, updated before the point. Raw contact preserved; existing solver and frame admission. Fresh Begin resets point velocity and smoother. | Native tick/callback admission not bound. | CM:499 |
| GG-LocalLifetime | Keep every record until both current alpha and future critical envelope round to Float zero. No fixed local count cap. | Native removal scheduling remains unbound. | CM:501 |
| GG-DiskBlur | Replaced by the coverage of 2.11.7, whose radius, σ and shape are read. It was: R=min(.75 short,80) dp as source radius; fixed reduction thresholds2/4/8, analytic Euclidean disk/pixel area, F32 coverage quantization; truncated normalized integer Gaussian, two byte passes, bilinear transport. | Radius→sigma transport, twelve-cubic shape, native raster/padding/sampling not bound. Native spatial residual unknown. | CM:502 |
| GG-TinyMask | Sigma≤.6 uses direct analytic coverage without convolution. | Outside retained native kernel domain; native residual unknown. | CM:503 |
| GG-BackdropLuma | Not in force: a button in a page takes no brightness, and glass in a bar takes the encoded one of the scroll edge effect (2.11.11; CONFLICTS.md, items 18 and 46). It was: Mean linear-sRGB luminance of the actual application background always selects the .9 branch of 2.11.11; no .45 fallback. | Native membership, cadence and traits unbound. | CM:504 |
| GG-HostMeanGrid | Not in force, with GG-BackdropLuma. It was: Modern backend records the actual optical host, reduces to8×8, computes linear luminance on GPU, carries one mean texel through the ordered paint chain. | Fixed grid approximates full clipped-area mean and rounded-boundary membership. Adversarial/native residual unknown; only global SDR range≤255 codes is guaranteed. | CM:505 |
| GG-LegacyBackdropMean | Not in force, with GG-BackdropLuma. It was: API26 uses its existing optical average sample composited over actual background; unavailable source uses actual background. | Averaging precedes nonlinear decode and may precede optical detail. Native residual unknown; global SDR range≤255 codes. | CM:506 |
| GG-SDRMatrix | Recovered coefficients; separate F32 grayscale decode/encode, q cap255/256, cleaned gain and coefficients. Float32 SDR, no LUT/noise/dither/HDR. Each matrix reads incoming D: broad, oldest retirees, current. No clamp before the blend (2.11.10; CONFLICTS.md, item 42); it was: signed component clamp[-.75,1] on modern backend. | Native provider/program/Half/aware helper/capture/display topology unbound. Native colour residual unknown. | CM:507 |
| GG-LegacySDRClamp | API26 Canvas matrix clamps to[0,1] before blend, with no software readback. Explicit LEAD decision glow-legacy-clamp. | Without the limit of 2.11.10 the gap is larger than reckoned here: .57 for .94 in the check under "By size". It was: difference from chosen signed helper≤.75×effective alpha/channel before final clamp; SDR range≤255 codes. Native residual unknown. | CM:508 |
| GG-BodyAdoption | Same-source adoption deep-copies every channel/epoch. Mixed-source adoption weights alpha/alpha velocity/target and keeps distinct local centres; older records retire. Axis changes affect body strain only. | Native split/rejoin lifetime and weighting joins unbound. | CM:509 |
| GG-FluidTransport | Glow inherits exactly one shared body affine transform, independently expands mask q and inverse-places the centre. Fluid owns A and drift d; no new oscillator. | Frozen shared fluid helper integrated; native affine inheritance/optical map unbound. | CM:510 |
| GG-NoExtraWave | Extra non-affine wave amplitude0 dp; use the shared body transform only. | No recovered producer for an additional wave. | CM:511 |
| GG-ControlGeometryTransport | Not in force: the thumb of a slider or a switch has no touch light (2.16.4; CONFLICTS.md, item 26). It was: they retain their existing expanded lens bounds and inverse body-centre placement for the light. | None: nothing of it is drawn. | CM:512 |
| GG-ExternalPoint | Selectors forward raw point/travel/Begin identity, for the light of their platter. Not in force for a slider, a switch and the lens of a selector, which have no touch light (2.16.4). | Native coordinate residual unknown. | CM:513 |
| GG-OverflowCoordinates | Retain existing SlidingTabs overflow contact mapping in its one selector owner; verification is deferred by the final review contract. | Frame versus viewport coordinate transport at nonzero contentOffset is unverified. Review finding3 is conditional, not a demonstrated shipped defect. | CM:514 |

- GG-ActiveSettlement: the .0003 and .003 finish thresholds of active glows stay. (approximation, CM:519)
- GG-LegacyMatrix8: API 26 stores 8-bit luminance before the mask; one local test cap is exceeded there and that was accepted as #1072. (approximation, CM:519)

**Held row of a menu in light.** The app's own choice and no law of iOS, which loses the gray near the finger (2.19.12). On every glass in light, the light at the finger takes a colour at most the share max(its strength, that of the light over all) of the way to white. So the held row stays visible. (approximation, LEAD decision of 2026-12-29; G95)

## Open here

For a button: G34, G35, G40, G87. For other surfaces: G36, G38. For glass that holds things: G94. For the mark of the chosen tab: G28, G29, G33. For the thumbs: G58, G59, G97, G98, G103. For the edge of the lenses: G86, G99, G100. For neighbours: G101. For controls that are not available: G112. For rows, pills and buttons: G89 to G93, G108 to G111. Hold-to-open continuity.
