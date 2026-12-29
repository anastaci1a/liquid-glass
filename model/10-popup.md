# The popup that grows from its button

The motion and the glass of a menu that opens out of its trigger and closes back into it. Section numbers §1 to §16 are kept from the approved motion spec, because notes and code reviews cite them. A bare number such as 5.4 in this file means §5.4 here, and a gap id (G2, G24, AP, …) means a row of §16 here, not a row of [12-open.md](12-open.md).

Symbols: A is the trigger's rect, Q the menu's rect, R the pivot, Ds the trigger's short side, s = 0.7 the speed, g the progress of Open, c the progress of Close, W and H width and height, p the progress of one content. `[FS:n]` is the source line. "Twin n" is output section n of the executable reference in [twin/](twin/).

This motion was read from build 24B156 and the glass in the other parts from 23G90. No number is carried from one to the other. Where [09-appear-disappear.md](09-appear-disappear.md) also speaks about a popup's motion, this file wins.

## On main at c28744cf

| Law | On main | What is missing |
| --- | --- | --- |
| Springs, queue, geometry, kick, melt, content, zoom (§3 to §6, §8) | In the code, chosen by no setting: `ui/spec/UiSpec.kt:69-76, 209-226`, `ui/engine/ExpandCollapse.kt:49-56, 197-198, 219-244`, `ui/engine/PopupWindowMotion.kt:29-54, 85-119`; the constants cite the revision before this one and are equal | A setting that selects it |
| The motion's own lens (§7) | No: neither its constants (75, 250, the two lens-off springs, the finish of 0.05²) nor a channel | All of it |
| One mixed material (§11.1) | Frost and panel follow the phase, `ui/GlassMorph.kt:1071` | The mix of the other values |
| Backdrop and content blur (§11.2, §11.3) | Yes, `ui/LiquidGlass.kt:42-45, 312-313`, `ui/LensRenderer.kt:261-266` | nothing |
| What runs today | A stock popup law: open 28 / .78, close 20 / 1, `ui/spec/UiSpec.kt:62-64` | |

## §1. Invariants

Stated once here; every other section must be read so that these hold. The twin asserts them on the flights it runs (428 PASS lines, none failing; §13): I1 and I2 value for value at both ends of every flight, and I3 as four checks per flight on the twin's own draw list (the content clip on every frame, the end frames, the zoomed aperture, the one lens record). One further check per flight names the kick branch taken (5.4), two per reversal run hold the admission rule (4.2, 10.2), one per Open and Close from rest holds the end and settle figures of 9.4, and one holds the text of that row. These check the model against itself, not the reference's pixels. [FS:31]

**I1. The first and last animated frames equal the static frames.** Frame 0 of Open is the static closed control: slot 1 is the trigger body exactly; slot 0's start circle lies wholly inside it (twin: by 11.0 pt on a 44 pt circle, by 8 to 12.8 pt in the other cases), so the outline is the trigger alone; melt 0; displacement amount -0.001 (no refraction); zoom 1; blur 0; kick 0; trigger content p = 1; material frost 0. The last frame of Open is the static open menu (I2). Close mirrors both. A flight ends on the first frame at which every channel has finished by the rule of 3.4; the finish snap moves geometry by at most 7.1e-5 pt, melt by at most 0.106 pt (1/9 pt bound) and lens terms by at most 8.7e-4, so there is no outline, rim or brightness step at either end. The material follows the same rule (section 11): frost 0 on frame 0, frost 1 on the last Open frame, and the rim is stroked on the same outline path as the fill. [FS:33]

**I2. The union at Open rest is the menu alone.** Slot 0 is the menu body exactly. Slot 1 rests as a droplet of diameter Ds/4 whose centre is clamped into Q inset by its own drawn radius (5.2), so it lies wholly inside the menu body (twin: by 28.0 to 47.5 pt in the stock cases). Trigger content p = 0. No residual trigger body, no droplet outside the menu. [FS:35]

**I3. Contents are clipped by the glass shape and see the same lens as the glass.** Each slot's content is clipped twice. First by that slot's aperture: its drawn body (the same rect, published corner radius and transform as its glass, every frame), scaled together with the content by the zoom Ze (8.5). Then by the melted outline of section 6, which is not zoomed (8.2). At Ze = 1, so on the first and last frames, the aperture is the drawn body exactly. One lens (section 7) is applied to the union and to everything inside it; contents are never drawn outside the glass, and never bypass the lens. [FS:37]

## §2. What a stock app gets without specifying anything

Each row is the reference platform's default. Rows tagged open carry the best-sourced default and name their gap. [FS:41]

| # | Item | Default | Tag | Source |
| --- | --- | --- | --- | --- |
| 2.1 | Route | A compact menu morphs out of its source preview when `(idiom & ~4) != 2`, the preference ContextMenuMagicMorphEnabled holds, and `isCompactMenu && menuStyle.shouldMenuOverlapSourcePreview`. Through form `morph(from:to:through:alongsideAnimations:completion:)`. Stock values of the last two conditions, which the binary leaves to the caller: overlap is true, settled by operator decision menu-overlaps-trigger-1222 (stock menus normally cover their originating button); that a stock control's menu is compact is assumed (open default, gap CM). | settled (predicate) + open (the compact value) | FS:45 |
| 2.2 | Placement | **The menu covers its trigger.** Q contains A. The menu's edges nearest the trigger sit just outside it: 1.3 pt beyond the trigger's near vertical edge (top for a button in the top half, bottom for one in the bottom half) and 6.6 pt beyond its near horizontal edge (trailing for a trailing button); the menu then extends toward the middle of the screen. A wide trigger (pill, picker field) is centred on or inset in the menu's width the same way. The menu is never placed beside or below its trigger. | settled (the route requires the overlap flag; 2.1; its stock value is the operator decision cited there) + approximation, measured (containment and insets; footage P1) | FS:46 |
| 2.3 | Trigger and pivot | The trigger view is taken to be its own source preview (open default, gap TI): for a stock control's menu opened by touch, `resolvedSourcePreview.view` is assumed to be the control itself, in a window, with the control's bounds. The pivot R is that preview, so R = A holds only under the same assumption. Everything in this spec that calls slot 1 the trigger, hides the trigger or sets R = A reads through it (I1, 2.4, 5.2, 9.1, 9.3). No synthetic attachment view: `menuStyle._preferredMenuAttachmentPoint` is taken to be the null point when a control's menu opens (open default, gap AP). Law (settled): the attachment view is built whenever that point is not null, on any route; with a null point it is built only for a compact menu whose source preview does not morph to the menu, which the route of 2.1 excludes. If the point is set, slot 1 is not the trigger: it is a fresh 10 x 10 pt clear view of corner radius 5 at that point (Ds = 10 in every law), the zero-opacity modifier of 2.4 acts on that view, and the morph neither draws nor hides the real trigger. | settled (law) + open (the identity; the null value) | FS:47 |
| 2.4 | Trigger hiding | The source preview's view gets a zero-opacity presentation modifier on its outermost layer at target time zero; slot 1 draws it from then on. Under the identity of 2.3 (open default, gap TI) that view is the live trigger, so the real control is hidden while slot 1 draws it. If the identity does not hold, the modifier acts on the other view and the real trigger stays drawn at full size under the shrinking slot 1 for the whole Open. No portal retarget (that arm runs only when the source view is not in a window). | settled (law) + open (that the hidden view is the trigger) | FS:48 |
| 2.5 | First frame | Clean: the first presented frame of Open is frame 0 (I1), then the flight. | settled (law) + open (which arm runs) | FS:49 |
| 2.6 | Cross-blur flags | Menu content (slot 0): flag true. Trigger content (slot 1): true when the trigger has a glass background, false when it is a plain icon or label. | settled (law) + open (values) | FS:50 |
| 2.7 | Insets, corner curve | Morph insets zero. Each body uses the corner curve of its own static shape (2.21.10 in [02-refraction.md](02-refraction.md)); it is set in one step, only the radii move. | settled | FS:51; SH §6 |
| 2.8 | Content axis | Auto: rows keep natural size, anchored top-centre (0.5, 0); nothing is written per flight. | settled | FS:52 |
| 2.9 | Zoom origin | The zoom scales each slot's content and that slot's aperture together, about the aperture's top-centre. The outline is not zoomed and masks both (I3, 8.5). | settled (what is zoomed) + open (the origin) | FS:53 |
| 2.10 | Root transform, scales | Root transform identity: sy(M) = 1 (open default, gap RT). contentScale 1 on every endpoint. An endpoint the bridge builds from a view is given scale 1 (settled). The source preview and the pivot are targeted previews and keep their own target's scale; a target starts at 1 (settled) and is taken to be still 1 (open default, gap RT). | settled (the bridge's 1; a target starts at 1) + open (identity; no later scale write) | FS:54 |
| 2.11 | Settings | speed 0.7, amplifyDelays false, lensingEnabled true, genieEnabled false, morphV2Enabled true, usesMatchMoveForPositionTracking false. | settled | FS:55 |
| 2.12 | Hand-back | At the finish frame (I1) the flight's layers are removed and the static surface shows. Order at completion: the caller's completion, then cleanup and reset, removal of the outline elements, dropping of pending actions. | settled (order) + settled, derived (frame) | FS:56 |
| 2.13 | Animations off, Reduce Motion | Animations disabled: no morph, the menu appears. Reduce Motion: the crossfade route (two direct groupings, forceCrossfade), not this flight. | settled | FS:57 |
| 2.14 | Intermediate shape | None. The useIntermediateShape arm is off on this route. | settled | FS:58 |

## §3. Constants and springs

### §3.1 Constants

| Name | Value | Tag | Source |
| --- | --- | --- | --- |
| speed s | 0.7 | settled | FS:66 |
| stored delays | 0, 0.1, 0.12, 0.15000000000000002, 0.3 s | settled | FS:67 |
| timer | 16 ms Dispatch timer, leeway 0 | settled | FS:68 |
| melt radius | 20 pt on, 0 off | settled | FS:69 |
| lens | height 75 x factor, amount min(-75 x factor, -0.001), factor = gain x min(D/250, 1); fresh effect height 20, amount -0.001 | settled | FS:70 |
| kick amounts | slot 0: -80; slot 1 (Close only): +40 | settled | FS:71 |
| cross-blur | radius 4 (1 - p); opacity knee 0.65 | settled | FS:72 |
| zoom | Z = (1 - t) x 1.65 + t x 1.2, t = clamp((H(Q) - 215)/305, 0, 1); lens-layer blur radius 4 | settled | FS:73 |
| droplet ratio | 0.25 | settled | FS:74 |

### §3.2 Springs

Each is (damping ratio, response in s). Step springs are multiplied by s; the effective column is what runs. [FS:78]

| Spring | Stored | Effective at s = 0.7 | omega rad/s | Used by | Tag | Line |
| --- | --- | --- | --- | --- | --- | --- |
| mainEject | (0.75, 0.5) | (0.75, 0.35) | 17.952 | Open geometry, content, lens on, Unkick (Open) | settled | FS:82 |
| mainAbsorb | (0.8, 0.7) | (0.8, 0.49) | 12.823 | Close geometry, content, lens on, slot 1 kick, both Unkicks (Close) | settled | FS:83 |
| kick | (1, 0.2) | (1, 0.14) | 44.880 | slot 0 Kick | settled; kick record of 5.4 | FS:84 |
| smooth on | (1, 0.1) | (1, 0.07) | 89.760 | melt radius up | settled; queue record of 4.5 | FS:85 |
| smooth off | (1, 0.6) | (1, 0.42) | 14.960 | melt radius down | settled; queue record of 4.5 | FS:86 |
| lens off, growing | (1, 0.6) | (1, 0.42) | 14.960 | Open lens off | settled | FS:87 |
| lens off, shrinking | (1, 0.4) | (1, 0.28) | 22.440 | Close lens off | settled | FS:88 |
| Blur out step | (1, 0.3) | (1, 0.21) | 29.920 | zoom and lens-layer blur up | settled | FS:89 |
| Blur in step | (0.8, 0.45) | (0.8, 0.315) | 19.947 | zoom and lens-layer blur down | settled | FS:90 |

The settings names of the last two are crossed in the binary (the Blur out step runs `blurInSpring` and the reverse); the table gives what runs. Overshoot and peak time follow from the table by the closed form of 3.3: an underdamped spring overshoots by exp(-zeta pi / sqrt(1 - zeta^2)) at t = pi / (omega sqrt(1 - zeta^2)). So mainEject overshoots 2.84 % and peaks at 264.6 ms; mainAbsorb 1.52 % at 408.3 ms; the Blur in step 1.52 % at 262.5 ms (settled, derived; twin 0 prints zeta and omega, not these three results). [FS:92]

### §3.3 Spring law (settled)

Mass 1, omega = 2 pi / response, stiffness omega^2, damping 2 zeta omega. Every channel is evaluated in closed form, not stepped. A retarget keeps the channel's value and velocity and changes only target and spring. Every step spring has impulse 0. Smoothing and projection lanes are zero. Springs tick on the display link, not on the timeline timer. [FS:96]

### §3.4 Finish rule (settled)

At each frame a scalar channel is finished when |(target - value) + velocity x 2 zeta / omega| <= 0.001^2; it then snaps to the target with zero velocity. There is no separate velocity test. The melt radius finishes when |target - value| <= (1/screenScale)^2 pt (1/9 pt at scale 3). The two lens keys finish when the same expression is <= 0.05^2. A flight is finished on the first frame at which all its channels are finished and no action is pending (twin, case circle: Open frame 95, 1583 ms; Close frame 104, 1733 ms; melt already at 717 and 583 ms, lens at 1050 and 600 ms; every case is in §9.4). [FS:100]

## §4. Timeline

### §4.1 Queue (settled)

One flight owner holds two persistent slots (`owner.morphAnimations[0]`, `[1]`), one action queue and one lens layer. Slot 0 carries pivot to menu; slot 1 carries trigger to droplet. Actions are inserted before the first strictly greater delay; starting the timeline drains everything due synchronously, in order, so several actions at delay 0 act as one retarget per channel (the last one wins). A held start runs only the first action. [FS:106]

### §4.2 Clock and admission

Binary rule (settled): an action is due when CACurrentMediaTime() - startTime >= stored delay x s (amplifier and drag are 1), tested on a 16 ms timer, so the thresholds are 70, 84, 105 and 210 ms and the nominal admissions are the next timer ticks. [FS:110]

Model rule (settled, derived, canonical): admission is a data time, not a wall-clock event. T = 16 ms x ceil(stored delay x 0.7 / 16 ms): **80 ms** (stored 0.1), **96 ms** (0.12), **112 ms** (0.15), **224 ms** (0.3). At T the old spring is evaluated in closed form, the new one takes over value and velocity, and a frame at time t evaluates the new spring at t - T. Frame times never round an admission. One clock, one origin (the press frame, t = 0) and one stamp per frame serve every channel of a flight. [FS:112]

### §4.3 Fresh install (settled)

On a fresh owner every slot channel is installed directly, unanimated, at its Source value (the presentation runs inside an animation block). Collapsed Source is superseded in the same drain. So a fresh Open is one visible law per channel starting from Source. [FS:116]

### §4.4 Open queue

| At | Action | Effect | Spring | Line |
| --- | --- | --- | --- | --- |
| 0 | Source; Add SDF Elements; Collapsed Source; Expanded, Overrounded | slot 0 to Overrounded menu, slot 1 to droplet J (5.3); contents retarget (8.1) | mainEject | FS:122 |
| 0 | Kick | slot 0 kick amount to K0 (5.4) | kick | FS:123 |
| 0 | Smooth on | melt radius to 20 | smooth on | FS:124 |
| 0 | Lens on; Change lensing dimension | lens to the menu's factor (7) | mainEject | FS:125 |
| 0 | Blur out | zoom to Z, lens-layer blur to 4 | Blur out step | FS:126 |
| 80 ms | Fully expanded | slot 0 radius lane to the menu's radius; other targets unchanged | mainEject | FS:127 |
| 80 ms | Unkick | slot 0 kick amount to 0 | mainEject | FS:128 |
| 96 ms | Lens off; Blur in | lens to height 0, amount -0.001; zoom to 1, blur to 0 | lens off growing; Blur in step | FS:129 |
| 224 ms | Smooth off | melt radius to 0 | smooth off | FS:130 |

### §4.5 Close queue

| At | Action | Effect | Spring | Line |
| --- | --- | --- | --- | --- |
| 0 | Fully expanded; Add SDF Elements; Source | slot 0 to the Source circle P', slot 1 to the trigger; contents retarget | mainAbsorb | FS:136 |
| 0 | Kick ejectee | slot 0 kick amount to K0 | kick | FS:137 |
| 0 | Kick source | slot 1 kick amount to K1 | mainAbsorb | FS:138 |
| 0 | Smooth on; Lens on; Change lensing dimension; Blur out | as Open, lens to the trigger's factor | smooth on; mainAbsorb; Blur out step | FS:139 |
| 80 ms | Unkick ejectee; Smooth off; Lens off; Blur in | slot 0 kick to 0; melt to 0; lens off; zoom and blur back | mainAbsorb; smooth off; lens off shrinking; Blur in step | FS:140 |
| 112 ms | Unkick source | slot 1 kick amount to 0 | mainAbsorb | FS:141 |

 Close has the droplet, two kicks, melt and lens like Open; it is not Open played backwards. [FS:143]

## §5. Geometry

### §5.1 Inputs

A (trigger rect and corner radius, measured on the press frame) and Q (menu rect and corner radius, measured from the menu's final layout before it is shown). Everything below derives from these two. Each rect built from a centre has its origin rounded to the nearest integer, ties away from zero (toNearestOrAwayFromZero, the frinta instruction). In case listitem the droplet's origin y of 434.5 becomes 435. [FS:149]

### §5.2 Derived rects (settled)

| Name | Definition | Line |
| --- | --- | --- |
| P' (slot 0 Source) | a W(Q) x W(Q) square centred on mid(R) (clamped into A inset by half of R; with R = A this is mid(A)); radius lane W(Q)/2; slot scale k = 0.5 H(R) / max(W(Q), H(Q)). Drawn: a circle of diameter k W(Q) on the trigger's centre (22 pt on a 44 pt trigger under a 252 x 238 menu). | FS:155 |
| Overrounded | the menu rect Q at scale 1 with W(Q) in every radius lane. | FS:156 |
| J (slot 1 droplet) | a Ds x Ds square at slot scale 0.25, radius lane Ds/2; centre 0.75 mid(R) + 0.25 mid(Q), each axis clamped into Q inset by r = Ds/8. Drawn: a circle of diameter Ds/4. The inset equals the drawn radius; this is what makes I2 hold. | FS:157 |

R = A in these rows rests on the trigger identity of 2.3 (open default, gap TI). The laws are exact in R, the source preview's rect; that rect is the trigger's rect A only if the preview's view is the control itself with the control's bounds. If it is not, the preview's rect takes the place of A in P', k and J and in slot 1's Source rect (5.3). [FS:159]

### §5.3 Channels and the drawn body

Per slot: width W, height H, centre x and y, slot scale, one radius lane (all eight lanes carry the same value on this route), kick amount, kick scale. Per content item: progress p. Per flight: melt radius, lens height, lens amount, zoom, lens-layer blur. [FS:163]

Drawn body of a slot on a frame: centre (cx, cy + kick amount x kick scale); size (W x scale, H x scale); corner radius clamp(lane, 0, min(W, H)/2) x scale. The glass and the outline element of a slot both use this one body, and the slot's content aperture is this body scaled by Ze (8.5). [FS:165]

| Slot | Closed rest (Source) | Open rest | Line |
| --- | --- | --- | --- |
| 0 | P' at scale k | Q at scale 1, lane = menu radius | FS:169 |
| 1 | A at scale 1, lane = trigger radius | J at scale 0.25 | FS:170 |

Open moves every channel of both slots from the left column to the right on mainEject, so each equals start + (end - start) x g, except the slot 0 radius lane: it runs W(Q)/2 toward W(Q) from 0, and at 80 ms retargets to the menu radius with its velocity kept. While the lane exceeds half the short side the corner is capped and the body is a capsule (2.21.3 in [02-refraction.md](02-refraction.md)); for a 252 pt wide menu with radius 26 it leaves the cap between 167 and 183 ms and undershoots to 21.5 pt at 367 ms before settling at 26 (twin 3, circle). Close moves every channel back on mainAbsorb from its live value; the radius lane goes straight to W(Q)/2. [FS:172]

What this looks like (settled, derived): slot 0 starts as a small circle on the trigger and stretches into the menu while its height overshoots by 2.84 %; slot 1 shrinks from the trigger to a quarter-size droplet a quarter of the way toward the menu's centre; the two are joined only by the melt (section 6). [FS:174]

### §5.4 Kick

c = (midY(R) - minY(Q)) / H(Q), set to 0 when negative, capped at 1 (not-a-number gives 1). sH = clamp((H(Q) - 60)/140, 0.5, 1). K0 = (2c - 1) x (-80) x sH; K1 = (2c - 1) x 40 x sH. (settled for the law and its constants) A trigger at the menu's top gives K0 = +80 sH (the body lunges downward, away from the trigger, and returns); at the bottom -80 sH; mid-height 0. [FS:178]

Which branch gives c. The record orders three branches: with genieEnabled, c is genieScale; otherwise, if the anchor point y of the larger item's view is not 0.5, c is that anchor value as is, with no clamp; only when it equals 0.5 is c the ratio above. genieEnabled is false (settled, 2.11). The anchor point y of the menu-side view is taken to be 0.5, the default of a view, so the ratio branch runs (open default, gap MA). The record gives the rule and no value for the menu. The value is a live view property: the geometry builder reads `preview.view.anchorPoint`, and the platform does write an anchor on the menu view from its computed layout. The menu's item appears to wrap a different view, the content platter or the root list; which one is the first link of gap G6, and no record gives that view's anchor. If the value is not 0.5, c no longer depends on where the trigger sits. With an anchor y of 0, c = 0 on every flight: case circle gets K0 = 80 pt instead of 64.5 pt and a drawn kick peak of 50.3 pt instead of 40.6 pt; every other law is unchanged. [FS:180]

The drawn offset is kick amount x kick scale, on y only. Kick scale is its own sprung scalar: it receives the same targets on the same springs as the slot scale, and is set directly to the Source scale on a fresh slot. It equals the slot scale on a fresh unheld flight and can part from it after a reversal; never substitute one for the other. Its targets carry the root transform's y scale sy(M), taken as 1 (open default, gap RT, 2.10). [FS:182]

Golden (twin 3, circle, ratio branch, K0 = 64.5): drawn kick peaks at 40.6 pt at 117 ms, crosses zero near 297 ms and undershoots by 1.65 pt at 350 ms. Footage P1 agrees in kind (top edge 44 to 54 pt off the trigger at 67 to 101 ms, back by about 167 ms). [FS:184]

## §6. Outline

### §6.1 Elements (settled)

Each slot contributes one rounded-rect element: its drawn body (5.3). The elements are combined by a hard union (minimum of distances). Not a smooth-minimum, not a per-slot blur, not an interpolated path. [FS:190]

### §6.2 Melt (settled)

The union's coverage is blurred by one Gaussian of sigma = melt radius (in points; x screen scale in pixels) and the outline is where the blurred coverage is >= 1/2 (resolve: discard alpha < 0.5, distance / alpha, normal renormalised, alpha 1; no correction term). With melt 0 the outline is the hard union exactly. The melt joins bodies that are near each other and rounds the crease where they cross; it also pulls every convex edge inward (6.4). [FS:194]

### §6.3 Melt radius (settled, derived)

Open: 0 to 20 on smooth on (8.82 pt at frame 1, 15.99 at frame 2, 18.77 at frame 3, 20.0 from 83 ms), then to 0 on smooth off from 224 ms (5.22 pt at 400 ms, 0.48 at 600 ms), finished at 717 ms from 0.131 pt. Close: the same rise, smooth off from 80 ms (peak 19.88 pt at 83 ms, 6.76 at 233 ms, 2.21 at 333 ms), finished at 583 ms from 0.117 pt. [FS:198]

### §6.4 What the melted outline does (settled, derived, twin 3 and 5)

These follow from 6.1 to 6.3 with no further rule; an implementation that differs here is not implementing 6.2. [FS:202]

- Pull-in. A lone round body of radius r under sigma loses about sigma^2 / (2r) of radius, and vanishes when r < 1.177 sigma. On Open the outline of a 44 pt trigger is 1.95 pt inside the hard union on every side at frame 1, 4.9 to 7.3 pt at frame 2 and 3.6 to 8.5 pt at frame 3 (first-order estimate 1.82, 6.45, 9.88 pt). Whether the reference shows this is gap M1; the decomp has no correction. [FS:204]
- Erasure. While melt is near 20 pt the shrinking slot 1 body is too small to survive alone: its centre is outside the melted outline for frames 5 to 10 of Open and 4 to 7 of Close (circle case). It reads as the trigger dissolving into the growing body and re-forming, not as a separate droplet. [FS:205]
- One part. In every stock (covering) placement the melted outline is a single connected shape at every millisecond of Open, Close and every reversal tested (twin: 1 ms scan, 0 to 450 ms, 20 flights). There is no neck pinch-off. A placement where the menu does not cover its trigger does pinch off (twin fixture, Close: two parts from 154 to 177 ms); see gap Q3. [FS:206]
- Creases. A concave crease exists only while the two hard bodies cross without one containing the other. The smallest melt at which that happens is 3.25 to 3.93 pt on Close (frames 17 to 18) and 2.63 pt on an Open reversed at 50 ms, that is at least 7.9 px of sigma at scale 3. After that one body contains the other and the outline is a single convex shape whose pull-in is under 0.36 pt and falls to 0.0003 pt at the finish snap. So the model has no seam at any melt: a seam seen late in Close comes from switching to the hard union, or to a coarser field, while a crease still exists. [FS:207]

## §7. Lens

### §7.1 Structure (settled)

One lensing layer per flight (zPosition 10) holds the portal container (the contents of both slots) and the SDF layer (the outline field of section 6). Its filters are a Gaussian blur (8.5) and then a displacement map whose source is the SDF layer; the glass displacement effect has gradient ovalization 0.5. So one lens record per frame covers the whole union and everything inside it; there is no per-slot lens and no seam where two lenses meet. Inside the outline but outside both apertures there is only the lensed backdrop. [FS:213]

### §7.2 Channels and actions

Two sprung keys: **height** (effect.height, pt) and **amount** (the displacement filter's inputAmount). Factor f = min(D/250, 1), D = the short side of the body the flight goes to: Open min(W(Q), H(Q)); Close Ds (0.176 for a 44 pt trigger). So the motion lens is scaled by the size of the destination body; one fixed strength for all body sizes is not the model. [FS:217]

| At | Action | Height target | Amount target | Spring | Tag | Line |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | Lens on, then Change lensing dimension in the same drain | 75 f | min(-75 f, -0.001) | mainEject (Open), mainAbsorb (Close) | settled | FS:221 |
| Open 96 ms / Close 80 ms | Lens off | 0 | -0.001 | lens off growing / shrinking (3.2) | settled | FS:222 |

Lens on's own literal spring (1, 0.2) x s is replaced in the same drain by Change lensing dimension and never shows. A fresh effect (fresh Open) starts at height 20 and amount -0.001; a reused one (Close, any reversal) continues from its value and velocity. Rest is height 0, amount -0.001. Finish: 3.4, tolerance 0.05^2. [FS:224]

Golden (settled, derived, twin 3). Toolbar Open (f = 1): 20 / -0.001 at frame 0; 22.12 / -2.89, 27.25 / -9.89, 33.95 / -19.02 at frames 1 to 3; peak height 56.71 at 117 ms with amount -51.13; finished at 1050 ms. Circle Open (f = 0.952): peak 54.26 / -48.67. Circle Close (f = 0.176): 0 / -0.001 at frame 0, peak 4.60 / -4.60 at 100 ms, finished at 600 ms. [FS:226]

### §7.3 What the two numbers do to pixels

Exact: the displacement field is encoded from the outline field (kernel case 66) and sampled per pixel (case 44): where the map's blue channel is below float32 0x3b808081 the pixel is not displaced; elsewhere an offset is subtracted from the map's red and green, the result is multiplied by two matrix rows and added to the sampling coordinate under a recorded upper clamp. So amount is a signed scale on a displacement along the outline's normal, and height is the depth inward from the outline over which the displacement falls to nothing. With amount -0.001 the displacement is under a thousandth of a unit: no refraction (I1). [FS:230]

Not known: the closed-form profile across that depth, the unit of amount in points, and the edge antialiasing kernel. That is gap G24. [FS:232]

Default until G24 closes (open default, gap G24): the transient lens is one strength input on the material's own static lens (section 11), identity at rest. [FS:234]
- strength lambda = (|amount| - 0.001) / 75. It is exactly 0 on the first and last frames and peaks at about 0.68 f (0.65 for the circle case). [FS:235]
- bevel span = height, in points, capped at half the union's short side. [FS:236]
- the profile across the span is the material's own; lambda scales its displacement on top of the static term. [FS:237]

The strength input above is allowed under hard rule 7, because it moves the glass toward this model. Any other change of the optics is not covered by it. [FS:239]

## §8. Content

### §8.1 Lists and progress (settled)

Each slot keeps a list of content items; the newest target has progress target 1 and the others 0, on the step's spring; nothing is removed during a flight. Slot 1 holds the trigger's content, slot 0 the menu's rows. The pivot item of each slot is empty and draws nothing (settled for slot 1, where the record names it empty; open default for slot 0, gap PG). [FS:245]

| Flight | Menu content p (slot 0) | Trigger content p (slot 1) | Spring | Line |
| --- | --- | --- | --- | --- |
| Open | 0 to 1 = g | 1 to 0 = 1 - g | mainEject | FS:249 |
| Close | to 0 from its live value | to 1 from its live value | mainAbsorb | FS:250 |

p overshoots: 1.028 at 267 ms on Open, 1.015 near 408 ms on Close. [FS:252]

### §8.2 Clip

Each slot's content is clipped by that slot's aperture: a hard rounded rect with edge antialiasing, equal to the slot's drawn body (5.3) and carried by the slot scale and kick, and scaled together with the content by the zoom Ze (origin 2.9). [FS:256]

The clip is conditional in the binary (settled). Each item update writes masksToBounds on the slot's clipping layer as (item options & 4) == 0, and option 4 is prefersUnclippedContents. So a slot is cut by its aperture exactly when the item it last requested lacks that option. The pivot items lack it (their options are 8). For the two real items, the menu's (slot 0 on Open) and the source preview's (slot 1 on Close), the stock value is taken to be not set, so both slots clip on every frame (open default, gap UC). No record gives it. The options adapter sets the option for a preview whose previewMode is 4 or 5. The aperture record's note says the source preview is given mode 5. The one listing of that write puts it inside the dismiss-to-drag arm of the presentation, which a tap does not take, and no record reads either preview's mode on the stock route. If a real item has the option, that slot's content is not cut by its aperture and only the outline mask below limits it. [FS:258]

By I3 the content is also clipped by the melted outline, which is not zoomed. Content therefore shows only where the zoomed aperture and the outline overlap: never in the band the melt pulls in (6.4), and never in the part of the zoomed aperture that overhangs the glass while Ze is above 1 (8.5). Consequence (settled, derived): while slot 1's centre is outside the melted outline (frames 5 to 10 of Open in the circle case) most of the trigger's content is clipped away; it is then at opacity 0.49 or less, blurred and zoomed. Whether the reference masks contents by the outline or only by the zoomed aperture is not recorded (part of G24). The two differ inside the pull-in band and, while Ze is above 1, in the overhang of 8.5, where the aperture-only reading would draw content outside the glass. [FS:260]

### §8.3 Opacity and cross-blur (settled law)

Per slot, by the flag of 2.6: [FS:264]
- flag true: opacity = clamp(p, 0, 1); Gaussian blur of radius max(0, 4 (1 - p)) pt in the slot's own units; [FS:265]
- flag false: opacity = clamp(p / 0.65, 0, 1); no blur. [FS:266]

The clamps on the flag-true arm are the default (open default, gap G23): the model writes p and 4 (1 - p) unclamped, and an opacity of 1.028 or a radius of -0.11 has one physical reading. Blur radii are taken as Gaussian sigma in points of the blurred layer (open default, part of gap G24). [FS:268]

### §8.4 Layout (settled)

Rows are laid out once at natural size for the final menu and anchored at the aperture's top-centre. The aperture's bottom edge uncovers them as slot 0 grows in height; the slot scale carries rows and aperture together. There is no content-scale channel on either axis. Close uses the same layout and writes nothing: the bottom edge covers the rows again. [FS:272]

### §8.5 Zoom and lens-layer blur

Channels: zoom Ze from 1 to Z and lens-layer blur from 0 to 4 pt on the Blur out step at 0; both back to 1 and 0 on the Blur in step (Open 96 ms, Close 80 ms). Z by 3.1: 1.65 for menus up to 215 pt tall, 1.2 from 520 pt. [FS:276]

Golden (settled, derived, twin 3, circle, Z = 1.616): Ze 1.055 at frame 1, peak 1.492 at 117 ms (0.80 of Z - 1), 1.008 at 300 ms, dips to 0.9925 at 367 ms, then 1. Lens-layer blur 0.36 pt at frame 1, peak 3.20 at 117 ms, 0.05 at 300 ms; its overshoot below zero (-0.05) is drawn as 0. [FS:278]

What is zoomed (2.9): each slot's content and that slot's aperture, together, about the aperture's top-centre (the origin is an open default, gap Z1). The glass and the outline are not zoomed (settled: the outline field is a sibling outside the zoom transform), and the outline masks the zoomed aperture (8.2), so I3 holds at every Ze. While Ze is above 1 the zoomed aperture contains its drawn body (twin check) and overhangs the glass: on an Open from rest it reaches up to 92.6 pt beyond the hard union in the stock cases (toolbar, at 133 ms); after a reversal it reaches up to 119.3 pt in the circle case and 123.3 pt in the fixture, both on Close reversed at 50 ms (twin 3 and 5 notes; twin 5 prints this figure for these two cases only); the outline mask removes that part. While Ze is below 1 the zoomed aperture is inside its body, by up to 1.93 pt at the sides and bottom on an Open from rest in the stock cases; after a reversal by up to 2.10 pt in the circle case and 2.253 pt in the fixture, both on Close reversed at 100 ms (twin 3 and 5 notes); in that band only the glass shows. The decompiled fixed point is the morph container layer's local origin; if that origin were the window's, content and aperture would sit 117 to 127 pt off the glass at the peak in the circle case (twin 3 note). Footage K1 does not show that: its text stays inside the body, cut by its edge. K1 is a Control Centre control, not a menu, and matches the model relative to the body only, so it makes the window reading unlikely and does not decide the menu. [FS:280]

On-screen blur of a slot's content (settled, derived): the cross-blur is in slot units and the lens-layer blur in screen points, and Gaussians add by variance, so sigma = sqrt((cross-blur x slot scale x Ze)^2 + lens-layer blur^2). Circle Open, menu content: 0.61 pt at frame 1, 2.14 at frame 3, peak 3.51 at 100 ms, 1.23 at 200 ms, 0.05 at 300 ms. The lens-layer blur also softens the apertures' edges by the same amount; it does not blur the outline. [FS:282]

## §9. Endpoints

| # | State | Values | Tag | Line |
| --- | --- | --- | --- | --- |
| 9.1 | Closed rest (frame 0 of Open, last frame of Close) | slot 1 = the trigger body A at scale 1; slot 0 = the circle P' at scale k inside it; melt 0; lens amount -0.001 (height 20 on a fresh Open, 0 after a Close); zoom 1; blur 0; kicks 0; trigger content p 1, menu p 0; material frost 0 | settled, derived from 4.3; 5.2 | FS:288 |
| 9.2 | Open rest (last frame of Open, frame 0 of Close) | slot 0 = the menu body Q at scale 1 with the menu's radius; slot 1 = the droplet J inside it; melt 0; lens height 0, amount -0.001; zoom 1; blur 0; kicks 0 (exception: 10.3); menu p 1, trigger p 0; material frost 1 | settled, derived | FS:289 |
| 9.3 | Trigger hiding | The source preview's view is hidden at t = 0 of Open (2.4) and slot 1 draws it. It is shown again on the finish frame of Close, in the same frame the flight's layers go. That view is the live trigger only under the identity of 2.3 (open default, gap TI); if it is another view, the real trigger is never hidden and stays drawn under slot 1 | settled + settled, derived + open (that the view is the trigger) | FS:290 |
| 9.4 | Finish and hand-back | The flight ends on the first frame where every channel has finished (3.4) and no action is pending. That frame is drawn as the static frame; the flight's layers are removed with it (2.12). From rest at 60 Hz, in the six cases of twin 3: Open ends on frame 84 (1400 ms) in picker and frame 95 (1583 ms) in fixture, circle, pill, toolbar, listitem; Close ends on frame 104 (1733 ms) in circle, pill, picker, toolbar, listitem and frame 105 (1750 ms) in fixture. A flight has settled on the first frame from which, to its end, the melt is 0 and one body lies inside the other, so that the outline is the outer body alone; its bound is the largest distance between that outline and the static shape's over those frames, rounded up. Open has settled from frame 43 (717 ms) in all 6 cases, and its outline then stays within 0.044 pt of the static shape's (largest in fixture; the smallest case bound is 0.035 pt, listitem); Close has settled from frame 35 (583 ms) in all 6 cases, and its outline then stays within 0.647 pt of the static shape's (largest in picker; the smallest case bound is 0.191 pt, listitem). The twin prints both sentences of figures and checks that this row carries them and no other time or length (13). The fixture is not a stock placement | D | FS:291 |
| 9.5 | Lifecycle | One owner serves Open and Close of one menu: the same two slots, channels and lens. After completion the owner is cleaned and reset; the next Open is fresh (4.3). No cancel reaches the menu's morph on any path, so there is no cancel-driven removal, stop or reset | settled | FS:292 |

No press residue: slot 1 starts from the trigger's rest rect, and a press-scale or press-travel on the trigger is released at t = 0 (settled, derived; the model has no row for a residue). [FS:294]

## §10. Reversal and overlapping flights

### §10.1 Reversal (settled)

A reversal starts the opposite queue (4.4 or 4.5) at its own t = 0 on the live values and velocities of every channel. The same owner, slots, channels and lens; no re-creation, no snap, no rewind. The new morph resets the timeline's pending actions and timer; springs already running are not reset. It is not a time-reversed playback: the kicks fire again, the melt rises toward 20 again, the lens and zoom restart, each from where its channel is. The Source request of a re-Open carries the field spring's impulse 0.016, but its target equals the interrupted Close's target, so it adds no velocity (settled, derived). [FS:300]

### §10.2 Dropped actions (settled, derived)

An action is admitted when its admission time (4.2) is at or before the reversal's time. It has then run at its own time, whatever the frame times, and the new queue starts after it; an action due exactly at the reversal's time runs first. So the reversal's first frame equals the unreversed flight at that time (twin 5 and 6 check it on every reversal run). Example (circle, Open reversed at 100 ms): Fully expanded and Unkick (80 ms) and Lens off and Blur in (96 ms) have run, and only Smooth off (224 ms) is dropped. [FS:304]

Actions of the interrupted queue that were not yet admitted never run; the new queue's own replace them. For Smooth off, Lens off, Blur in and slot 0's Unkick the new queue has its own, so nothing is left behind. [FS:306]

### §10.3 The stranded slot 1 kick (settled behaviour; derived size)

Slot 1 is kicked only by Close (K1 at 0, Unkick source at 112 ms). If Close is reversed before 112 ms, Unkick source is dropped and the Open queue does not touch slot 1's kick amount: it runs on to K1 and stays there until the next Close. The drawn offset is amount x kick scale, and slot 1's kick scale goes to 0.25 on Open, so at Open rest the droplet sits 0.25 K1 off its place: at most 10 pt, 8.07 pt in the circle case (transient peak 12.42 pt at 167 ms). On every stock placement the droplet is still inside the menu (by 23.0 to 39.1 pt; twin 5), so I2 holds and nothing shows at rest. The next Close starts from that offset and clears it at its own 112 ms. This is the reference's own behaviour and is kept; device confirmation is gap SK. [FS:310]

Golden (twin 5, circle): Open reversed at 50, 100, 150, 250 and 400 ms ends on the static closed frame after 108 to 129 frames; Close reversed at the same times ends on the static open frame after 97 to 120 frames, with the stranded offset for the 50 and 100 ms cases and none for the others. [FS:312]

Input: during an Open flight a press outside the menu is the reversal; during a Close flight a press on the trigger's bounds is the reversal. Neither waits for the flight to settle. [FS:314]

### §10.4 Overlapping flights (settled, derived from 4.1 and I1)

Each menu's flight owns its slots, queue, clock origin, outline field and lens. Flights of different triggers do not share or gate each other: a second trigger responds on its press frame whatever the first flight is doing, and each flight is the solo flight from its own t = 0 (twin 6: flight B pressed 150 ms into flight A equals a solo Open shifted by 150 ms to 1e-13; 34 frames have both flights melting). The two unions are separate outlines and are not melted together; the later flight draws above, as its menu does at rest (I1). [FS:318]

## §11. Material per frame

The motion model fixes geometry, outline, lens strength and content. The look of the glass is Localica's existing grading, taken as given from main: tone curve, tint, frost coat, rim, blur levels and ink polarity. This section says only how the flight feeds it. [FS:322]

### §11.1 One material over the union

One material instance is drawn on the melted outline. Its record is the mix of the trigger's static record and the menu's static record by m = clamp(menu p, 0, 1): frost = panel = m (`ui/GlassMorph.kt:1071` sets frost and panel to the popup phase; in this motion the phase is menu p), and the other record scalars (refraction power, depth scale, white tint, tone inputs) are mixed linearly by m. Frame 0 therefore has the trigger's exact static record and the last Open frame the menu's (I1). Fill, frost coat, lens and rim all use the one outline path; the rim finish is weighted by the same m, so it does not switch at the hand-back. Ink polarity, tone and tint follow the existing rules on the mixed record. So each slot's platter follows the progress, as one mixed record over the union and not as two records that meet at a seam. [FS:326]

### §11.2 Backdrop blur: radius to strength (settled, derived; twin 1)

This is main's own blur law (`ui/LiquidGlass.kt:42-45, 312-313, 319-320`, `navigation/NavigationModels.kt:113` for the 0.2, `ui/LensRenderer.kt:261-266`). The last line is the platform's own rule, from its public source (release tags `android-13.0.0_r1` and `android-16.0.0_r1`): [FS:330]
- blurRadius(density) = T(k) / 0.1 px, k = clamp(density, 2, 3), T = 5.165593576 at 2, 5.755008754 at 2.625, 6.062170952 at 3, linear between; [FS:331]
- blur = blurRadius x (0.2 + 0.8 x frost) px; [FS:332]
- the backdrop is recorded at resolution 0.5 whenever blur is 6 px or more, which is always the case here, and the effect radius is blur x 0.5 in recording pixels; [FS:333]
- a Compose BlurEffect (RenderEffect.createBlurEffect) of radius R px is a Gaussian of **sigma = 0.57735 R + 0.5 px** for R > 0, in the pixels of the layer it is on. [FS:334]

So the Gaussian sigma on screen is 0.57735 x blur + 1 px: [FS:336]

| State | frost | sigma, density 3 | density 2.625 | density 2 | Line |
| --- | --- | --- | --- | --- | --- |
| Rest (closed control) | 0 | 8.00 px = 2.667 dp | 7.65 px = 2.912 dp | 6.96 px = 3.482 dp | FS:340 |
| Half way | 0.5 | 22.00 px = 7.333 dp | 7.976 dp | 9.447 dp | FS:341 |
| Fully open | 1 | 36.00 px = 12.000 dp | 34.23 px = 13.039 dp | 30.82 px = 15.412 dp | FS:342 |

Per frame the strength is linear in frost: circle Open 2.667, 3.026, 3.897, 5.034 dp at frames 0 to 3, 9.48 dp at 117 ms, 12.0 dp from frame 13 (twin 3, column bd-sigma). [FS:344]

### §11.3 Content blur: sigma to radius (settled, derived)

A model blur of sigma points (8.5) is drawn as a BlurEffect of radius R = (sigma x density - 0.5) / 0.57735 px on a full-resolution layer; at sigma x density <= 0.5 px no effect is installed. At density 3: 0.5 pt gives 1.73 px, 1 pt 4.33 px, 2 pt 9.53 px, 3.2 pt 15.76 px, 4 pt 19.92 px (twin 1). Passing the model's number as the radius is wrong: 4 pt at density 3 would give a sigma of 7.4 px where 12 px is meant. [FS:348]

## §12. What a checker asserts

The twin is the oracle. An implementation is compared with it as follows. [FS:352]

1. **Clock.** Evaluate every channel in closed form at the implementation's own frame stamps (3.3), with admissions at the data times of 4.2. A late or dropped frame changes which stamps are sampled and nothing else. The values are closed-form, so a double-precision implementation agrees with the twin to the printed digits; a checker's own float tolerance belongs to that checker's design note. [FS:354]
2. **Frames 0 and last** equal the static frames value for value (I1, I2; 9.1, 9.2) and pixel for pixel against the same surface drawn at rest. [FS:355]
3. **Open and Close channels**: every column of twin 3 for the case's category; in particular the slot 0 radius lane (cap, 80 ms retarget), the kick offset as amount x kick scale, the melt radius, Ze, both blurs, both p. [FS:356]
4. **Outline**: hard union, one Gaussian of sigma = melt, threshold 1/2 (6.2). Compare the outline's extent on each side with the twin's pull-in notes and the number of connected parts with the twin's (always 1 on stock placement). A smooth-minimum, a per-slot blur or an interpolated path fails this. [FS:357]
5. **Reversal**: twin 5 at 50, 100, 150, 250 and 400 ms both ways, including the stranded slot 1 kick (10.3). [FS:358]
6. **Overlap**: twin 6; flight B unaffected by flight A. [FS:359]
7. **Content**: each content is drawn only inside its slot's aperture scaled by Ze and inside the melted outline (8.2, 8.5), so never outside the glass; the aperture equals the drawn body on the first and last frames; one lens per frame covers the glass and both contents (7.1); opacity, blur and zoom by 8.3 and 8.5; rows at natural size (8.4). [FS:360]
8. **Material**: frost and backdrop sigma by 11.2; one outline path for fill, coat, lens and rim. [FS:361]

Not assertable against the reference until its gap closes: the lens's pixels and the outline mask on contents (G24); the first-frame trigger diameter (M1); which first image is presented (G2); whether slot 1 is the trigger or the 10 pt attachment circle (AP); whether the source preview, and so the view the morph hides, is the control itself (TI); whether a stock control's menu is compact, so that this route runs (CM); which kick branch runs, that is whether the menu-side view's anchor point y is 0.5 (MA); whether the root transform is the identity and the source preview's content scale is 1 (RT); whether the two real content items are clipped by their apertures (UC). These are asserted against the defaults of 7.3, 8.2, 6.2, 2.5, 2.3, 2.1, 5.4 and 2.10. [FS:363]

## §13. The reference twin

[twin/reference-twin.js](twin/reference-twin.js) computes §3 to §11 and nothing else. It has no dependencies and gives the same output on every run. Its only input is row 9.4, which one check reads from the `FLUID-SPEC.md` beside it. Run `node reference-twin.js > out.txt` inside `twin/`; the output must equal [twin/reference-twin.out](twin/reference-twin.out) byte for byte. The result is 428 PASS, 0 FAIL, 4 NOTE; all four notes are on the case "fixture", which is not a stock placement. It exits non-zero when a check fails. [FS:367, 385]

Cases (twin 2), all at 60 Hz and screen scale 3. "Covers" says whether the menu covers its trigger. [FS:369]

| Case | Trigger A (x, y, w, h) r | Menu Q (x, y, w, h) r | Covers | What it stands for | Line |
| --- | --- | --- | --- | --- | --- |
| circle | (234, 47, 44, 44) 22 | (33, 46, 252, 238) 26 | yes | circle button to menu; footage P1's geometry | FS:373 |
| pill | (137, 600, 120, 44) 22 | (72, 407, 250, 238) 26 | yes | pill button; menu grows upward over it | FS:374 |
| picker | (24, 300, 200, 36) 10 | (17, 299, 214, 196) 22 | yes | dropdown picker field | FS:375 |
| toolbar | (331, 790, 44, 44) 22 | (130, 547, 252, 288) 26 | yes | bottom toolbar item; f = 1 | FS:376 |
| listitem | (341, 420, 32, 32) 16 | (128, 419, 252, 150) 26 | yes | plain (no glass) trailing button of a list row; trigger flag false | FS:377 |
| toolbar2 | (275, 790, 44, 44) 22 | (74, 547, 252, 288) 26 | yes | second trigger for the overlap | FS:378 |
| fixture | (328, 58, 44, 44) 22 | (130, 110, 250, 300) 25 | no | a worked fixture; regression only, not a stock placement | FS:379 |

Output sections: 0 constants and springs; 1 material table (§11.2, §11.3); 2 geometry of the cases; 3 Open and Close from rest for every case, one row per frame, then the finish and settle table (§9.4); 4 regression values; 5 reversals of the case circle at 50, 100, 150, 250 and 400 ms both ways, and the stranded kick for every case; 6 two overlapping flights; 7 summary. [FS:381]

Columns of a frame row: frame and time; for each slot centre, size, corner radius, scale and kick offset as drawn; melt radius; lens height and amount; for each content p, opacity, cross-blur and blur on screen; Ze and lens-layer blur; frost and backdrop sigma in dp; the gap between the two bodies (negative when they overlap), which body contains the other, and the number of connected parts of the outline. [FS:383]

What these checks do not show. The kick-branch line shows which branch the twin ran, not which one the reference runs; that is gap MA. The first half of the content-clip check holds by the rule itself, because each item's mask is the outline's field; it guards the twin's draw list, and it is not evidence that the reference masks contents by the outline (G24). A per-slot lens, a mask built from other bodies, an aperture that cuts into its own body while Ze >= 1, or an aperture left unzoomed fails a check; the unzoomed aperture fails the zoomed-aperture check on all 29 flights. That check compares the twin's draw list with the rule of 8.5. The rule itself rests on the record cited there, and its origin on gap Z1. The settle lines measure the twin's outline against the twin's static shape; they do not show when the reference's pixels settle. Case toolbar2 is covered only as flight B of twin 6. [FS:412]

A new popup category is added as one line in the twin's case table (open, Q, radii, flags); the checks then run on it unchanged. [FS:414]

## §14. What Localica decided for this motion

- The scrim is 0.16 × g. The motion has none of its own; this is Localica's rule. (settled by decision, FS:424)
- It runs from API 33. Below that the stock popup law runs and the setting is not offered. (settled by decision, FS:433)
- The motion lens may act on the material's static lens as one strength input. (settled by decision, FS:438)
- Objects made on every frame are allowed as long as a frame stays within 8.3 ms on the A35. (settled by decision, FS:439)
- No cheaper form of the melt is accepted, because its error bound fails where a neck pinches off. (settled by decision, FS:440)
- The lens on the union's bounding rectangle is not built. (deferred, FS:446)
- With motion set to None or reduced there is no content blur. (settled by decision, FS:429)

Readiness: rows take input when g >= 0.85 and the panel counts ready when g >= 0.9 (`ui/GlassMorph.kt:825`); both also need the window to have presented. On a 60 Hz Open that is frame 9 (150 ms, g = 0.881) and frame 10 (167 ms, g = 0.932). [FS:450]

## §16. Real gaps

Each row is something no source fixes. The default is what the spec and twin use until the gap closes. Ranked by what a user would see. [FS:491]

| Id | Exact question | Default in force | Cheapest source that settles it | Line |
| --- | --- | --- | --- | --- |
| G2 | At an Open, do the start drain and the first display-link tick reach the render server as one commit or as two? With two, the first image that contains the morph layers shows, for one frame, the full-size Overrounded body at the menu's place with rows at opacity 1 and trigger content at 0. The same answer fixes the first presented lens height and amount. | Clean: the first presented frame is frame 0 (2.5). Footage P1 does not settle it: it is a 26.2 recording at about 30 frames per second effective, so it can miss a single frame, and it is not the reference build | One device trace of an Open of a stock menu on the reference build, taken for the first Open after launch and for a later one, noting whether another display link was live. One commit that carries the morph layers together with their modifiers is Clean; a first commit without modifiers followed by a second is the one-frame flash | FS:495 |
| AP | When a control's menu is opened by touch in a stock app, is `menuStyle._preferredMenuAttachmentPoint` the null point? In detail: what does `menuAppearance` return on that path, and does any other code write the point? | Null: slot 1 is the source preview, which is the trigger under gap TI (2.3). If the point is set, slot 1 is a 10 x 10 pt clear circle of radius 5 at that point, Ds = 10 in every law, and the real trigger is neither drawn nor hidden by the morph | One binary read: the cross-references of `set_preferredMenuAttachmentPoint:`, the body of `menuAppearance` and the style's initial value. Or one view-hierarchy dump on a device while a stock menu opens: a 10 x 10 view in the platter container means the point was set | FS:496 |
| TI | For a stock control's menu opened by touch, is `resolvedSourcePreview.view` the control itself, with the control's bounds? In detail: which view, parameters and target does the control's highlight-preview method return, and does the configuration store that preview unchanged? | Yes: the trigger is its own source preview, so slot 1 is drawn from the trigger's rect A, R = A, and the zero-opacity modifier of 2.4 hides the real trigger (2.3). If not, the preview's rect takes the place of A in every law, and the real trigger is not hidden: it stays drawn at full size under the shrinking slot 1 for the whole Open and shows through wherever slot 1's copy has faded | One binary read: the control's highlight-preview method (its implementation of the interaction delegate's highlight preview; no record locates it yet) and the writer of the ivar behind `-[_UIFulfilledContextMenuConfiguration resolvedSourcePreview]`. Or the view-hierarchy dump that gap AP asks for, taken while a stock menu opens: the view whose outermost layer carries the zero-opacity modifier is the control, with the control's bounds, or it is not | FS:497 |
| CM | For a stock control's menu opened by touch on a phone, does `isCompactMenu` return true? | True. With overlap true (operator decision menu-overlaps-trigger-1222) the route predicate of 2.1 then holds. Footage P1 shows the menu growing out of its button and covering it, as this route gives, but it is a 26.2 recording, not the reference build. If false, the predicate fails and the menu does not take this route | One binary read: the body of `-[_UIContextMenuLiquidMorphPresentationAnimation isCompactMenu]` and the values it reads for a control's menu. Or one device trace of a stock menu opening on the reference build: the return value of the route predicate `sourcePreviewMorphsToMenu` | FS:498 |
| G24 | For lens height h and amount a, what displacement does a pixel at distance d inside the outline receive, in points and along which direction; what is the edge antialiasing kernel; are contents masked by the outline or only by their zoomed aperture; are filter radii Gaussian sigma in points? Three render-side questions stay under this gap: the possible key-path setter and other indirect or cross-image writers of the raster flag, its modifier and transaction, the Gaussian backend and the source-sample timing; the prepared affine and corner override, the realised match and ROI inputs at a sample, and the compositor's clip antialiasing coverage; the active shader binding, sampling and attachment storage. | 7.3 (strength lambda on the material's own profile), 8.2, 8.3 | No new binary read for the first part: decode the three recorded kernels (7.3) into a closed form. Then one still at 117 ms of a stock menu opening over a striped backdrop, compared with that form. The three render-side questions need live render-side reads | FS:499 |
| M1 | On the first frames of Open, does the trigger's visible outline shrink as 6.2 says (1.95 pt at 16.7 ms and 4.9 to 7.3 pt at 33 ms on a 44 pt trigger), or does the reference hold it? | Ported uncorrected: the resolve pass has no correction term and the melt spring starts at 0. At the reference's 120 Hz this is a fast continuous shrink, not a step | One 120 fps screen recording of a stock toolbar menu opening; measure the trigger's diameter on frames 0 to 4 | FS:500 |
| Z1 | Which view hosts the morph container on the stock menu route, and where is its layer origin relative to the menu? | Content and aperture zoom about each aperture's top-centre (2.9) | One binary read of the container's installer on the menu path, or one view-hierarchy dump on a device while a menu is open | FS:501 |
| MA | Which view does the menu's morphable item wrap on this route (the first link of gap G6), and what is that view's anchorPoint.y when the flight starts? | 0.5, the default of a view, so the kick's c is the ratio of 5.4. If it is not 0.5, c is the anchor's y as is, unclamped, and no longer depends on where the trigger sits. With an anchor y of 0, c = 0: case circle gets K0 = 80 pt instead of 64.5 pt and a drawn kick peak of 50.3 pt instead of 40.6 pt (K1 -40 instead of -32.3) | One binary read of the anchor point writes on that view (whether the wrapped view is that one is the open link). Or the view-hierarchy dump that gaps AP, TI and Z1 ask for, reading the anchor point of the menu-side view | FS:502 |
| UC | On the stock route, what is `_previewMode` of the source preview and of the menu's preview when their items are built? Mode 4 or 5 sets prefersUnclippedContents on the item. | Not set: both slots clip their content by the zoomed aperture on every frame (8.2). If an item has the option, its slot's content is not cut by its aperture (the aperture record's note says this of the source preview, slot 1, during Close) and is limited only by the outline mask, which is itself part of G24 | One binary read: the senders of `_setPreviewMode:` and the initial `_previewMode` (the one listed write of 5 is on the dismiss-to-drag arm, 8.2). Or a view-hierarchy dump during a Close reading masksToBounds on both slots' clipping layers | FS:503 |
| Q3 | Does any Localica placement leave the trigger outside the menu body, so that the melted neck pinches off (two parts) during a flight? | None does on a covering placement (twin: one part at every millisecond). A checker that meets a pinch-off classifies by field value, \|F - 0.5\| >= epsilon, not by outline distance | Run the twin's part-count scan over the app's real table of trigger and menu rects (one line per case) | FS:504 |
| P1 | For a trigger in the bottom half of the screen and for a wide trigger (pill, picker field), how far does the menu extend beyond the trigger's near edges, and is a wide trigger centred or edge-aligned in the menu? | The top-trailing measurement mirrored: 1.3 pt beyond the near vertical edge, 6.6 pt beyond the near horizontal edge; wide triggers inset in the menu's width | Three stills of stock apps (a bottom toolbar menu, a pop-up button row, a pill button), measured as footage P1 was | FS:505 |
| G6 | Four links: which view the menu's morphable item wraps on this route; the class `_UIContextMenuListViewResolvedMaterial` returns; the phone value of `_platformMetrics.prefersGlassAppearance`; the `Material.isGlass` witness for the bridged glass | Menu flag true; trigger flag true for a glass trigger, false for a plain one (2.6) | Four binary reads; or one slowed recording of a stock menu: rows fading linearly with a blur (true) against opaque by 105 ms with none (false) | FS:506 |
| RT | On a stock menu Open, is the transform from each endpoint to the root layer the identity (no scaled or rotated ancestor), and is the source preview target's content scale still 1 (does anything send `_setContentScale:` to a control's preview target)? | Identity and 1 (2.10). If not: the kick scale's targets, and so the drawn kick, are multiplied by sy(M) (5.4); every frame size is multiplied by its content scale, so A, Ds, k and the lens factor f change with it | The view-hierarchy dump of gaps AP and TI (ancestor transforms of trigger and menu, the target's scale); or one binary read of the senders of `_setContentScale:` | FS:507 |
| SK | After a Close reversed within 112 ms, does the droplet rest 0.25 K1 off its place until the next Close (10.3)? | Yes; invisible on stock placement | The M1 recording extended by one quick close-and-reopen; or accept as invisible | FS:508 |
| PG | Does slot 0's pivot item draw anything (a second copy of the trigger's content, fading out inside the small circle)? | Nothing drawn | The M1 recording, frames 1 to 3 | FS:509 |
| G10 | On which rendered frame after cleanup does the real trigger reappear on the dismiss side (owner of the final hide and the first display)? | The finish frame (2.12); by I1 the choice changes no pixel | One binary read on the dismiss side | FS:510 |
| G23 | How does the renderer treat an opacity of 1.028 and a blur radius of -0.11? | Clamped (8.3) | One binary read; not visible | FS:511 |
| G25 | Springs, items and timing of the Reduce Motion crossfade | Not this flight: with motion reduced Localica runs its stock reduced path | Three binary reads | FS:512 |
| G19r | Which Parameters does the through builder pass, and which test selects that arm? | Intermediate shape off (2.14) | One binary read | FS:513 |
| G26 | Inverted insets and not-a-number bounds in the outline reader | Not reachable with zero insets and real rects | A re-read of the outline-r5 spans | FS:514 |
