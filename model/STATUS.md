# Where the glass stands

2026-12-28. "Settled" means we know the exact rule. "On main" means the app has it today.

| Piece, in building order | Do we know it? | Is it in the app? |
| --- | --- | --- |
| **1. Color filter** (what the glass does to the colours behind it) | Yes for the normal button. The blur is a deliberate simplification. | Only the blur. The colours are still our old look. **This is the next thing you will see change.** |
| **2. Refraction** (how the edge bends the picture) | Yes | No. The app bends it in its own, older way. |
| **3. Edge highlights** (the bright line) | Yes, since 2026-12-28. It is not a white line: it shows what is below it in changed colours, strongest at the top left and bottom right. How it looks on a screen without extra brightness is not known. | No, an older line |
| **4. Shadow** | Yes for the normal button. One darkness value differed between two documents; LEAD chose the newer one, .12. The shadow that is waiting to be merged changes to it first. | No, an older and fainter shadow |
| **5. Light and dark** (glass reacting to what is behind it) | The rules, yes. Not known: how the brightness behind a real button is measured. | No |
| **6. Size** (bigger glass looks thicker) | Yes | No, one look for nearly all sizes |
| **7. Clear glass and tint** | The recipes, yes. Two official numbers disagree on how much to darken behind clear glass; LEAD chose 0.35, the design guideline, over 0.30. | No clear glass. Tint is a plain colour. |
| **8. Press** (swelling and light under the finger) | Yes, since 2026-12-28 for the whole press: how a button grows, follows the finger, lights up and lets go, the mark of a tab bar when a finger drags it, and the thumbs of a switch and a slider. Not known: how strong the spot of light is on a normal button. | Partly. The button grows, but does not follow the finger as iOS does. The light has the right size and timing, but not the right colour; it follows the finger too slowly and does not spread as it fades. |
| **9. Appearing and disappearing** | Partly. Fading, blur and scale are known; whether anything else changes is not. How an alert, a sheet, an action sheet and a popover come and go is known. | No, a simpler effect |
| **10. Menu growing out of its button** | Yes, down to each frame, with a program that proves the numbers | Written, but not switched on, and without its own lens effect |

## What is open

- **Decided by LEAD on 2026-12-25** (one-model-questions-1225; choices, not facts we found): controls, sliders and menus keep the normal button's recipe until each gets its own glass step. Clear glass will be offered, at its own step. The two numbers in rows 4 and 7 above are part of the same decision.
- **Needs a look at a real device:** how brightness is measured, a few hidden switches, and the exact size unit. Until then the app keeps the normal case.
- **No value is made up.** Where we do not know, the model says so and says what the app does meanwhile. One assumption is in use everywhere: one size unit of the model is one unit of our screen layout.
- **Read on 2026-12-28:** the bright line, the tab bar, the buttons of an alert, and glass under a finger. The mark of the chosen tab is not glass until you touch it. A button in an alert is a colour on the glass, not a second glass. A pressed button grows by the same 16 points whatever its size, up to 120; two lights lie over its words and icon, and the glass beside it gets none.
- **Also read on 2026-12-28: buttons at rest, bars and text.** A glass button is one piece of glass with words on it; its height is its text plus fixed distances, 28, 34 or 50 points. In a bar the glass belongs to the group, not to the button. The toolbar at the bottom of a phone has its own pill, 48 high, where the bar at the top has 44; before, we assumed they were the same. All 13 text styles are listed with size, line height, weight and spacing. The app was not compared with these pages yet.
- **Also read on 2026-12-28: switch and slider, and the four things that open.** The thumb of a switch or a slider is white at rest and turns into clear glass, half as large again, while you hold it; no light appears under the finger. While you hold the slider its shadow is gone too. The switch does not follow the finger: it flips after 25 points of movement, and if it has not, then when you let go, when the finger leaves it, or when the touch is cancelled. An alert shrinks into place as it fades in; two buttons stand side by side if both fit, and long text scrolls above them. A sheet is glass with a small gap around it while it is partly raised, and solid near full height: the solid colour fades in behind the glass, which is then taken away. Glass below a sheet that darkens the page loses its bright edge, its shadow and part of its bending. An action sheet grows out of its button if the app names one; otherwise it comes as an alert. The app was not compared with these pages yet.
- **Still open from those readings:**
  - The gray button of an alert in light mode is about 17 levels darker than its glass in the reference pictures, and 31 by the reading.
  - By the reading, the tab lens does not stretch the same way to the left and to the right. No device has confirmed it.
  - The lens grows by 8 points on every side. How that growth arrives during a drag is not known.
  - The spot of light under the finger can follow one of two rules. We build the one that needs no measuring.
  - Whether a toolbar at the bottom and a banner answer a finger was not read. Until it is, the toolbar does and banners do not.
  - Not known for buttons: how the glass makes their words vibrant, how neighbouring pieces of glass flow together, and the timing of bar buttons that come and go.
  - Not known for sheets: whether the glass picks up the solid colour as it fades in behind it, and how glass below a sheet passes into its plainer look.
  - Not known for alerts: how much room a button needs beside its words, and how an alert makes way for the keyboard.
  - Not known for the slider: where exactly its track is held when it stretches at an end.

The app also has things the model does not: your sliders for blur, white tint, contrast and depth, and the frosted surfaces. You decided on 2026-12-25 that all glass sliders go. They are removed together, before step 1, each at today's default. The choice between Normal and None stays, and so does the setting for the menu's motion. The user choices the real system offers (clear or tinted, less transparency, more contrast, borders) come with the steps that support them. The frosted surfaces keep their look.
