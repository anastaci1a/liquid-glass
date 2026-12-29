# Buttons and bars at rest

How a glass button is put together, from bottom to top, and how a bar groups its buttons. A page of its own, because it is neither a step of the material (01 to 07) nor a recipe of another family (11): it says which of those recipes a button takes, how large it is and what stands on it. Under a finger: 2.11.1 to 2.11.22 in [08-press.md](08-press.md). The buttons of an alert are another kind, 2.9.1 to 2.9.10 in [11-families.md](11-families.md). Buttons without glass under a finger: 2.19.1 to 2.19.11 in 08.

The app was not compared with this page yet, so there is no "On main" table. All sizes are points. Text styles are those of [14-text.md](14-text.md); "short" is its 2.14.2. With the glass switch of the system off there is no glass button: 2.7.2; the gray and the filled button that stand in for it: 2.19.11, G71. The page under a bar fades, and gives the glass of the bar its brightness: [16-scroll-edge.md](16-scroll-edge.md).

## A button, from bottom to top

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.12.1 | **Order.** One piece of glass in the button's shape, nothing filled below it (one exception in 2.12.8); its words and icon, inside the same view; the lights of a touch (2.11.9) | settled | GB, bottom to top; §1 |
| 2.12.2 | **Kinds.** Four, in the table below. Prominent changes the tint, the rule for the colour of the words, how they are drawn (not vibrant) and the tint when switched off. Height, insets, corner, font and icon stay | settled; the tint of a prominent clear button without a colour open (G44) | GB §1 |
| 2.12.3 | **Tint.** The button hands over the plain colour and applies nothing else. What is drawn is 2.5.7a and 2.5.7b | settled | GB §3 |
| 2.12.4 | **Height.** No fixed and no least height: one line of text, or the icon, plus the insets of the size table | settled; the heights in the table: settled law, input open | GB §2 |
| 2.12.5 | **Weight of the words.** Regular. For the primary action semibold in UIKit; for the default action bold in SwiftUI. The role decides it, not the tint: a prominent button without that role is regular. Bars have their own (2.13.4) | settled | GB §2; TY §4 |
| 2.12.6 | **Icon.** In the text's style, at the symbol scale "large", before the words. Between icon and words 0, unless the app sets a gap, which then grows with the text size. Between title and subtitle 1 | settled; the height of an icon open (G46) | GB §2 |
| 2.12.7 | **Shape.** A capsule at every size. Only if the app asks for a rounded rectangle: SwiftUI ceil(0.35 · height/2), UIKit 14 for mini and small, 17 for medium, 25 for large. A button with an icon and no words, menu mark or subtitle is a circle: diameter = icon height + 2 · top inset | settled; the circle for images that are not symbols open (G46) | GB §2 |
| 2.12.8 | **Selected**, plain glass. The tint is a fill behind the glass. Words white if 1.05/(Y + 0.05) is above 2, with Y the tint's luminance, else black | settled; how Y is weighed open (G45) | GB §1, §3 |
| 2.12.9 | **Switched off, the glass.** It stays the same: the state is passed on, but the regular and clear recipes do not read it | settled | GB §4 |
| 2.12.10 | **Switched off, the tint.** UIKit and bars: the gray with the tint's own white level, its alpha · 0.45 in light and · 0.35 in dark. SwiftUI: the secondary system fill at opacity 0.75 | settled; in force the first (G45, G50) | GB §4 |
| 2.12.11 | **Switched off, the finger.** In UIKit nothing: a disabled button takes no touch, so it neither grows nor lights up | settled; SwiftUI open (G50) | GB §4 |

| Kind | Glass (all flexible) | Tint | Words and icon |
| --- | --- | --- | --- |
| Glass | Regular, variant 0 | None | Label colour, vibrant treatment asked for (G43) |
| Prominent | Regular, variant 0 | The button's background colour, else the app tint | Black or white, from the tint |
| Clear | Clear, variant 1 | None | Label colour, vibrant treatment asked for (G43) |
| Prominent clear | Clear, variant 1 | The background the plain gray button would have for the given colour | Label colour, not black or white |

(settled; GB §1. Mixing regular and clear, and when clear is allowed: 1.1.6, 1.4.6)

| Size | Inset left and right | Inset top and bottom | Words | Subtitle | Height, one line |
| --- | --- | --- | --- | --- | --- |
| Mini, small | 10 | 5 | Short Subheadline | Short Caption 1 | 28 |
| Medium | 12 | 7 | Short Body | Short Footnote | 34 |
| Large; extra large (SwiftUI only) | 20 | 15 | Short Body | Short Footnote | 50 |

(settled; the heights: settled law, input open, because this reading did not read the line heights; those of 14-text give the same numbers. GB §2; TY §4)

At the accessibility text sizes AX1 to AX5 the insets left and right grow by 2, 4, 6, 8, 10. (settled, GB §2)

| Words and icon | Light | Dark |
| --- | --- | --- |
| Glass and clear | Label | Label |
| The same, pressed | Alpha · 0.75 | White mixed in at 0.1 |
| The same, with a pointer over it | Alpha · 0.5 | White mixed in at 0.2 |
| Prominent, UIKit | Black if the tint's luminance is above 195/255, with Increase Contrast above 120/255; else white | The same rule |
| Prominent, SwiftUI | White | White |
| Prominent, pressed | No change | No change |
| Switched off, every kind | Tertiary label (G70) | Tertiary label (G70) |

(settled; how the luminance is weighed open, G45; the switched-off words with Increase Contrast open, G70; GB §3. The label colours are 2.14.8.) "Pressed" is for words on glass; a button without glass has other values (2.19.11). No glass kind has a colour for a destructive action; the role decides only the weight. (settled for UIKit, SwiftUI open: G50; GB §3)

## Bars and their groups

In a bar a button has no glass of its own. The bar lays one piece under a whole section, and each button in it is a box with words or an icon. Where the title of a navigation bar stands between them, and who gives way: 2.14.9a to 2.14.9i.

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.13.1 | **Glass of a bar button.** Regular variant 0, flexible, no size set by the button. A tint only for a section of one button, and only if that button is prominent; a shared glass is never tinted | settled; subvariant and live size open (G16) | GB §5, §7 |
| 2.13.2 | **The bottom toolbar of a phone has a pill of its own**, 48 high where the navigation bar has 44. It is 44, with the numbers of the navigation bar, when it stands alone as a plain toolbar, and on a tablet | settled; a test of the scene that can give 44 on a phone too: settled law, input open (G51) | GB §2 |
| 2.13.3 | **Width of a glass over n boxes.** Navigation bar: sum of the boxes + 8 + 16 (n − 1). Toolbar: sum + 10 + 14 (n − 1). Two least boxes: 96 and 100 | settled | GB §2 |
| 2.13.4 | **Words and icon.** Body, medium; "done" and prominent semibold. Icon Body, medium, scale large | settled; in the toolbar: settled law, input open (G51) | GB §2; TY §4 |
| 2.13.5 | **Colour.** As in the table "Words and icon" above. The vibrant treatment is asked for only on a button that is enabled, not selected, not prominent and has no tint of its own; one with a tint shows it plainly | settled; a preference can extend it to tinted ones, its default read as off | GB §3 |
| 2.13.6 | **Sections.** One glass covers a whole section at full height, with no separators. Icon buttons next to each other form one section; a group the app defines with several buttons is one of its own. A fixed space of width 0 ends a section, and so does any space without a shared background; a fixed space with a width does not | settled | GB §5, §8 |
| 2.13.7 | **A button has a glass of its own** if it is "done" or prominent, if it is the system's close button, if it has words and no icon, or if it says it does not share. One that hides the shared background has no glass and 4 more padding | settled | GB §5, §8 |
| 2.13.8 | **Back button.** A place of its own in the layout, apart from the leading buttons | settled; its glass open (G47) | GB §5 |
| 2.13.9 | **Spare width** goes in equal parts to the flexible items | settled | GB §5 |
| 2.13.10 | **Touch areas** in the toolbar reach to the edge of the glass and to the middle of the gap between neighbours | settled | GB §2 |
| 2.13.11 | **Margins of the toolbar**, phone: 28 at the sides and the bottom, 10 at the top, 12 above the keyboard; in compact height 38 at the sides and 24 at the bottom | settled; how they combine with the safe area: settled law, input open (G51) | GB §2, addresses |
| 2.13.12 | **Merging.** Each piece in the toolbar is an ordinary glass effect with an identity and a group. The buttons set no merging distance, so that of the container holds (2.6.11) | settled; the merging itself open (G48) | GB §5 |

| Measure | Navigation bar | Bottom toolbar, phone |
| --- | --- | --- |
| Height of the glass; round icon button | 44 | 48 |
| Edge of the glass to the box | 4 | 5 |
| Box, least size | 36 | 38 |
| Padding in the box: an icon alone in its glass | 2 | 1 |
| Words alone in their glass | 12 | 11 |
| An icon and words, alone in their glass | open (G73) | open (G73) |
| A view of the app alone in its glass | 6 | 5 |
| Each button in a group | 7 | 8 |
| Between two boxes in one glass | 16 (4 + 8 + 4) | 14 (5 + 4 + 5) |
| Between two pieces of glass | 12 | 12 |

(settled; GB §2) Words alone are so 16 from the edge of the glass in both bars.

### Coming, going and changing

| # | Law and value | Tag | Source |
| --- | --- | --- | --- |
| 2.13.13 | **In the toolbar** a button that comes, goes or moves takes its glass along by matched geometry (frame, centre): it changes shape from one place to the other. The words have a transition only if the button carries a name for one. Without a partner to come from or go to it materializes (2.6.2) | settled; without a partner: settled law, input open; the look of the named one open (G49) | GB §6; GA §4 |
| 2.13.14 | **In the navigation bar** a piece has three phases. Identity: content sharp and opaque, with glass. Morphed: content at blur 10 and opacity 0, **with** glass. Dematerialized: the same content **without** glass, which mixes away by 2.6.12. Between them a spring of .416 s, bounce 0. With Reduce Motion no blur | settled | GB §6; GA §4 |
| 2.13.14a | **Which phase, and when.** A new piece without a partner starts dematerialized and goes to identity after .04 s. One with a partner starts morphed, at the partner's place, and goes to identity after .04 + .4 · distance/own width seconds. A piece that leaves goes to morphed if it has a partner, to dematerialized if it has none or cross-fade is preferred | settled | GA §4 |
| 2.13.14b | **A piece whose frame changes in place** goes out after .01 s and comes back after .14 s | settled law, input open (G49) | GA §4 |
| 2.13.14c | **The bar's own numbers** for a matched change, duration / bounce. For 2.6.5: .416/.25. For 2.6.7: up .292/.5; height back .416/.416 after .113 s; width back .416/.5 after .142 s; blur .416/.25. For 2.6.8: out .25/0 after .05 s; back .5/.166 after .15 s. For 2.6.9: .083 to .166 s, factor .33 | settled as set; whether the bar uses the last ones open (G49) | GA §4 |
| 2.13.15 | **New words or a new icon** in a UIKit button: a cross-dissolve of 0.25 s, only if the button is marked to animate its content and animations are on. Icon to icon: the app's own symbol transition, else none | settled; who sets the mark open (G49) | GB §6 |

## Open here

G43 to G51, G70, G71 and G73 in [12-open.md](12-open.md), each with what is built until then; which row holds where UIKit and SwiftUI differ (G72); whether the toolbar's group answers a finger (G36).
