# The glass model

This folder is the only model of Localica's glass. A brief, a design note or a review cites this folder and no older model document. It was merged on 2026-12-25 from three approved documents; the merge added no research. Forty-seven readings of iOS 26 were added from 2026-12-28 to 2026-12-30 (ED, PL, TL, IG, GB, TY, SW, OP, GP, GA, SE, TP, LE, FL, EO, PR, SL, ML, AW, SB, RG, LG, TN, NB, SR, QT, GR, PS, SD, TG, DT, SH, MH, RW, MD, MC, MB, MO, FT, PK, SO, NA, LC, SC, BS, PN and GS under Sources).

If you are not an engineer, read [STATUS.md](STATUS.md) and stop there.

## Parts, in the order in which they are built

| File | What is in it |
| --- | --- |
| [00-shared.md](00-shared.md) | What every part needs: symbols, variants, inputs, order of evaluation, what a screen without headroom changes, how soft edges stay free of steps, settings and their defaults |
| [01-color-filter.md](01-color-filter.md) | Blur, colour change and fill behind the regular button. **First piece to build** |
| [02-refraction.md](02-refraction.md) | How the edge bends the picture. The outline of every shape as a formula, which thing has which corner and curve, concentric corners |
| [03-edge-highlights.md](03-edge-highlights.md) | The bright line and the coloured bleed |
| [04-shadow.md](04-shadow.md) | The shadow |
| [05-adaptation.md](05-adaptation.md) | Light, dark, brightness behind the glass, accessibility |
| [06-size.md](06-size.md) | The same recipe at another size |
| [07-clear-and-tint.md](07-clear-and-tint.md) | Clear glass, dimming, tint and what cuts it at the outline |
| [08-press.md](08-press.md) | A button under a finger, which surfaces answer one, the light on glass that holds rows and buttons, springs, touch glow, the mark of the chosen tab and the thumbs of a switch and a slider under a finger; one table of how every kind of thing that can be tapped shows a finger; rows of a list on glass |
| [09-appear-disappear.md](09-appear-disappear.md) | Coming, going, joining |
| [10-popup.md](10-popup.md) | The menu that grows from its button. Keeps the section numbers §1 to §16 of the approved motion spec |
| [11-families.md](11-families.md) | Controls, loupe, tab bar, switch and slider at rest and not available, buttons of an alert and derived recipes. Not needed for the first pieces |
| [12-open.md](12-open.md) | Everything unknown, and what holds until it is known |
| [13-buttons.md](13-buttons.md) | Glass buttons at rest, of each kind and size, tinted and switched off; bars and their groups, and which sign, word and side a button there has; buttons without glass at rest, switched off and deleting |
| [14-text.md](14-text.md) | Text styles, which element uses which, the title of a page, distances |
| [15-sheets-and-alerts.md](15-sheets-and-alerts.md) | Alert, sheet, action sheet and popover: layers, distances, size and place, coming and going, one over another, a tap beside it; the bar of a sheet; the menu of Control Center |
| [16-scroll-edge.md](16-scroll-edge.md) | How the page fades out under a bar, what the glass above it takes from that, and the words of the status bar |
| [17-pages.md](17-pages.md) | How one page follows another: the slide, the swipe back, a change of tabs, the same in a sheet; one table of what each piece in front of the pages does meanwhile |
| [tables.md](tables.md) | Worked numbers by size and brightness |
| [twin/](twin/) | The popup motion as a program, with its expected output |

Files 00, 11 to 17 and tables are not build steps. They exist so that a shared rule, an unknown or a table is stated once and the parts stay short. 13 to 17 were added last and stand after 12 so that no number changes. Each build step starts with what main has at commit c28744cf and what is missing; 13 to 17 were not compared yet.

## How to read a row

`| 2.1.6 | law and value | tag | source |`

The number is the row's permanent name; cite it as "model 2.1.6". The source is `GV:n`, `CM:n` or `FS:n`, line n of a frozen document (below), then that document's own evidence. ED, PL, TL, IG, GB, TY, SW, OP, GP, GA, SE, TP, LE, FL, EO, PR, SL, ML, AW, SB, RG, LG, TN, NB, SR, QT, GR, PS, SD, TG, DT, SH, MH, RW, MD, MC, MB, MO, FT, PK, SO, NA, LC, SC, BS, PN and GS name a section or a numbered reading of a later source.

| Tag | Meaning | May code use it? |
| --- | --- | --- |
| settled | Read exactly, published by the platform's owner, or computed from such values | Yes |
| settled law, input open | The rule is known; which case a live surface is in is not. The row names the case in force | Yes, for the named case |
| settled; … open | Settled except for the part named | Yes, except that part |
| approximation | A chosen simplification or a value measured on footage, with its known error | Yes, under its name |
| open | Not known. The row or [12-open.md](12-open.md) says what holds meanwhile | Only what holds meanwhile |

"P" in a source marks a published statement, W1 to W15 the page it is on. Lengths are material units, drawn as one dp each (assumption G7). "a / b" is dark / light where the row says so.

## Names that look alike

- G1 to G21 and G27 to G119 are rows of 12-open.md. The popup spec has its own gap list with some of the same ids (G22 to G26 are left to it): inside 10-popup.md a gap id means its §16; elsewhere it is written "§16 G2".
- S01 to S61, P1 to P5 and names with a dash (D-…, FP-…, GG-…, C-…) come from CM. BR01 to BR151 are inputs of its branch table.
- Public variant, material variant 0 to 15, bare base, subvariant and flex variant are five separate numberings.
- In sources: E3 is the materials extract, E5 the transitions extract, RA the resolve-A extract, A followed by N and a number the A ledger, DN the disclosures note. "E3 N04" is not "A N04", and "E3 V01" is not "contract V1".
- The popup's motion was read from build 24B156 and compared with 23G90; its melt and all other parts were read from 23G90. In 10-popup.md "26" is 23G90 and "27" is 24B156, and a row that holds for one of them says so.

## How a value may change

1. Only a later source that LEAD approved, or a decision by LEAD, changes a value. A screenshot, a taste or a finished build does not.
2. Change the row where the value is stated. It is stated once; other places point to it. Change its tag and source in the same edit, and the worked table if it has one.
3. An open value becomes settled only with its evidence. Until then the app keeps what the row says is in force.
4. A change to §3 to §11 of the popup must be made in the twin too, its output must be produced again, and `check.js` gets the new sha256 of both. Row 9.4 is also in `twin/FLUID-SPEC.md`, because the program checks it; keep both equal.
5. When a piece reaches main, update its "On main" table and STATUS.md.

To check the twin: `cd twin && node reference-twin.js | cmp - reference-twin.out`. No output means identical. It takes about 50 seconds.

To check the tree, from the top of the repository: `node check.js . <folder that holds the sources' folders>`. It compares numbers, ids and tags, not sentences: a reworded sentence needs a reader.

## Sources

All in Localica's working notes, outside this repository, frozen; needed only to follow a line number.

| Name | File | sha256 |
| --- | --- | --- |
| GV | `0-fable-localica-glass-variants-d-1224/GLASS-VARIANTS-MODEL.md`, revision D; `derived-tables.txt` and `WEB-SOURCES.txt` beside it | e3f11b7a989aaa4990515450c94dae34bf8d63e645b89266fea30d81fde72776 |
| FS | `0-fable-localica-fluid-spec-f-1223/FLUID-SPEC.md`, revision F | 87191e56ad550a60fa90696e4c0db6af04fed323bc5039149f99fab838486f3c |
| CM | `1005-ios-interaction-parity/astra-1005-canonical/CANONICAL-MODEL.md`; `BRANCHES.tsv` beside it | ad0ae49b01603c9994e3a97373fe317addfa31ad9b7caffa8c82a7f2f42c4f28 |

Added on 2026-12-28, from GA on 2026-12-29, each a static reading of build 23G90 with its numbered readings; nothing was run on a device or measured (GA, TP, LE, PR, ML, RG, NB, GR, PS, SD, SH, MH and RW also ran some of their laws as numbers, outside a device). One result of SH, the outline, was afterwards compared with a device picture (2.21.9). Named by title, with the sha256 of the result. Their marks S, C (in SE, TP and FL: L, in LE: SI) and O are settled, settled law with input open, and open here.

| Name | Reading | sha256 |
| --- | --- | --- |
| ED | Glass edge light and tab bar | 32d77d31c53931eb5a25c9311bd5f6cba864bf3e064763110aef86f507bf74ed |
| PL | The pill button on the glass of an alert | 1b1627723d9279476b3a65707da1010861d52e4d70713fc98bca8ccc4e4b03bf |
| TL | The tab bar selection under a finger | 1f44bea37f3c29e1626faf8f2152923cbea3c7b1ae4d8916c8bc9c65d469a203 |
| IG | What interactive glass does under a finger | 78e37903be45ef3be1e2d2d1376535e29fa1e74c3a748f1406b19b35656f83b6 |
| GB | How a glass button and a group of them are put together at rest | 543f896aca9c8048cd22a9e4f30609f12769e2f1fe968226728e44177a2fa272 |
| TY | Text styles of iOS 26 | 4e1c5382459e40b794191558fc8235f159cc133870177250dc3fd78aa54a55f5 |
| SW | The switch and the slider | bb6c05780266bea514b7e872641569136ce04dbc78fd30f7cd87b9c1009d56f4 |
| OP | How an alert, a sheet, an action sheet and a popover are built, and how they come and go | 71aab22f398889cad4f2bf142aca2bffee1f984a320d1d41dceb1f95b9f5442a |
| GP | Six gaps in the glass model: sheet, switch, slider, alert, action sheet and popover, glass below a sheet. It continues SW and OP | a496574c13b89eebad26f9bac359325acb4ab744fa215576141b333fdcf52549 |
| GA | How a piece of glass appears and disappears | c9e1eb26ffbe1195c394524801ebb975af3116466fe128680ac4fcf5fd9b19b5 |
| SE | The scroll edge effect | 9f870d1a77bcf27df700e60c2a0735e341634e778882c433e22e49c454a4b6c9 |
| TP | Where the title of a navigation bar stands | 3f3acc2b00fbde261f86b6193a3b478f87ee1c4644e956f2e361111d8075cd92 |
| LE | What the clear lens draws at its edge besides the bend | fbafe3538d0f9343dde68978a2d0c99b2b94af86f27b99aabeb66667e1a347cc |
| FL | The light under a finger | e1f1c86ff2ab5c9d2ba4c724e054868923c09575aa2cb6ff5fa3cb2e40737e6a |
| EO | Which views get the scroll edge effect | 71fc7d883a3b514c8555f9bc90f69d0a7e49701f7fb29e0fa466452009d1b992 |
| PR | Pressed rows and buttons that are not glass | 157ca49aadca689baaee7f1d04da7c38eaa7ac03874fb066fe7475d47ce5612c |
| SL | The light under a finger on large glass that holds things | 198c9422a1246ff37041ce7cf2d40e590c9b1d20bb43a3ce56516dd478174193 |
| ML | A held menu item in light over a white page | ddefa0c7d89ee25fb33ea9f549a2f651d55dd816b61637233f9088b5e4261032 |
| AW | Alert, action sheet, popover: distances and small rules. It continues OP and GP | 6511014a049bea7ecb64336d2e1fdc801caaae0f9f852fc85ec24843502bb94b |
| SB | The words and icons of the status bar over a scrolling page | 65c0576798e558af3586c756808d156106738971c104161152136951e4279821 |
| RG | A list row on glass under a finger | aa93311ccceaa7c11ea2285b695f8d9956858283355f0818aa6d31624aa81a5f |
| LG | The thumb's lens on glass | 38dc51806831cb9abc2823d932a44509400fb41c3fb4de504641b3bdad549eac |
| TN | Tinted and switched-off glass buttons | caa6770a640353748b084c45e74957f37ffc9627841b5e9f79696317a410eb67 |
| NB | Buttons without glass at rest and switched off | cb2ae42652d7515d601a371642407eff74c728064fc09d67e766d11c3e8d7c97 |
| SR | The tab bar and its lens while a finger drags | 101a76c86832796a2f8d3c542e0cc52382ec554325f33877af7edf5f085b6ff0 |
| QT | The thumb of a switch in a quick tap | 1ab0242bf76d26eedc4f22ca33d42a61a2a7c09a6b89e98bf34ef7c9222a9089 |
| GR | The light of a touch while the finger moves, and onto other glass | 4678fcc1ff2cbea3ffad202e80f2534c949eaaea75a8d5f8a83eb291fa9d4567 |
| PS | Does holding one piece of glass change the others | 90b41600530de3e54fd0a406768dff0363dd6b5b0ab52505c6f5befd36ec0f72 |
| SD | Where track, thumb and coloured part of a slider lie | 47ad2303036b11f8abac8cedb5375cd4a263336fce7663a9955294698ff6e23d |
| TG | How the tab bar's mark is gripped | 9e74d79087a440fe7291191ab76dda215361bf69668571ccaf4967d5d1ede783 |
| DT | How soft gradients are kept free of steps | 4dec05f17e9a9e9b14b89b073df400dd58d8c699db8bb80d86cbd27c2e5003f5 |
| SH | The shapes of iOS 26 and how they are drawn | d9ad51ba6479b59c886ffe8149f2ad6dbf5d9883a8f610440831ef01b5f15688 |
| MH | What a held menu item shows. Its corrections win where the two differ | ae03aa8ced8f008473e76a9fb5f61061a20c13983fbaf69d16cc54a835a1c66f; corrections bac017161b635ac0f828bb7fa9de97812d496d061f431032d07372945f7dbf55 |
| RW | When the gray of a list row comes and goes | 960d02281523e2a73ae74d049c0f8813d4c1dc83f304af9cf083ef8d39be92ae |

Added on 2026-12-30, all about the popup, static readings of build 23G90 that also ran laws as numbers outside a device; MD, MB and MO looked at 24B156 as well. Marks as above; "run" in FT is S.

| Name | Title | sha256 |
| --- | --- | --- |
| MD | The distance inside the melt of a menu: what is blurred, how the outline is found, who reads it | f54b378c9209c44889ccdf4cf7771e2b8c069b35fc921ce7f3ee877587e4ee00 |
| MC | The same, read a second time without knowledge of the first | e034e4a6c6470de6ef02479a3f139ad92308f2ca220080f11bfc2fbbcf8f482e |
| MB | The blur of the melt: passes, samples, switches | 31a3f01ef516ab9128b62e93116ece549af63532b849cf61d2a395062bee3ed6 |
| MO | The popup's motion of 24B156 compared with 23G90 | 78c7fb7eff2243b2fd743764c2b14a577a99dfcb1492ec9e449d1ba3ed9f59d1 |
| FT | A menu's flight when the page or the button below it goes | 2fc6ddae425834ac85b88e0c80b2da6930a090bd67334d7671f2d1d88198a86e |

Added on 2026-12-30, about pressing, controls and the bar of a sheet, static readings of build 23G90 that also ran laws as numbers outside a device; all six looked at 24B156 as well. Marks as above; "run" is S, "read" is S if the reading says no less. PK is the newest: where it and SO differ, it holds, but for what CONFLICTS.md, items 83 and 84, leaves undecided.

| Name | Title | sha256 |
| --- | --- | --- |
| PK | One table for all kinds of things that are pressed; the pill's fade; what a scroll does | 9dd02e778fa3f89ce448ff25c5583dc0eb511e7d3c44d779db7fe0f9a56844e1 |
| SO | Sliding from one item to the next in an alert, a menu and the menu of Control Center | dca7f7548171806dea2469dc6a5519152faabe7aef8475782fe078cd0239c408 |
| NA | A switch and a slider that are not available | c9027fc7696501250aec1131807fc7ed258dee9e1bf6a4f2ff5aaac2ca854b6a |
| LC | The rectangle that the lens of a switch captures | be8e142be4b34efc6417b3838abd91e087c06f799ef9207c5758a9be8662b070 |
| SC | What a switch draws while its thumb lifts | 56919583cdfa4a31cd5ff0c507c7a121b50daf491ce8fbf765589a4aa2868154 |
| BS | The buttons and the title in the bar of a sheet | ee98812a81507167fa3c8275f4d610d446023bef8e5aa45a219f4eca58d215fa |

Added on 2026-12-30, about pages that follow one another, static readings of build 23G90 that also ran UIKit's own code on objects made for it, outside a device; both looked at 24B156 as well. Marks as above; "run" is S, "read" is R. GS is the newer: where the two differ, it holds, but for what CONFLICTS.md, item 93, leaves undecided. For the change of tabs GS adds to FT.

| Name | Title | sha256 |
| --- | --- | --- |
| PN | How one page follows another: slide, swipe back, titles, bars, sheets | ba25bd2c03d3d7f1e48a5106c8010d040206a2bcb23ae073b21e844abe500471 |
| GS | The glass in front of the pages during a slide, under a finger and at a change of tabs | b36cc7d08adeb2327d4585c025330b70ffd6375ec4eb083b40c416b4c7f7000a |

Where the three documents disagreed, the later approved one won. The list of those cases, and of what the readings contradict (`CONFLICTS.md`), the place of every old section (`MAP.md`) and the check script (`check.js`) are at the top of this repository, beside `model/`.
