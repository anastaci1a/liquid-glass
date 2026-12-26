# The glass model

This folder is the only model of Localica's glass. A brief, a design note or a review cites this folder and no older model document. It was merged on 2026-12-25 from three approved documents; it adds no research. It is private: nothing public (issues, commits, code comments) may quote it or name a platform.

If you are not an engineer, read [STATUS.md](STATUS.md) and stop there.

## Parts, in the order in which they are built

| File | What is in it |
| --- | --- |
| [00-shared.md](00-shared.md) | What every part needs: symbols, variants, inputs, order of evaluation, settings and their defaults |
| [01-color-filter.md](01-color-filter.md) | Blur, colour change and fill behind the regular button. **First piece to build** |
| [02-refraction.md](02-refraction.md) | How the edge bends the picture |
| [03-edge-highlights.md](03-edge-highlights.md) | The bright line and the coloured bleed |
| [04-shadow.md](04-shadow.md) | The shadow |
| [05-adaptation.md](05-adaptation.md) | Light, dark, brightness behind the glass, accessibility |
| [06-size.md](06-size.md) | The same recipe at another size |
| [07-clear-and-tint.md](07-clear-and-tint.md) | Clear glass, dimming, tint |
| [08-press.md](08-press.md) | Springs, swelling, touch glow |
| [09-appear-disappear.md](09-appear-disappear.md) | Coming, going, joining |
| [10-popup.md](10-popup.md) | The menu that grows from its button. Keeps the section numbers §1 to §16 of the approved motion spec |
| [11-families.md](11-families.md) | Controls, slider, loupe and derived recipes. Not needed for the first pieces |
| [12-open.md](12-open.md) | Everything unknown, and what holds until it is known |
| [tables.md](tables.md) | Worked numbers by size and brightness |
| [twin/](twin/) | The popup motion as a program, with its expected output |

Files 00, 11, 12 and tables are not build steps. They exist so that a shared rule, an unknown or a table is stated once and the parts stay short. Each part starts with what main has at commit c28744cf and what is missing.

## How to read a row

`| 2.1.6 | law and value | tag | source |`

The number is the row's permanent name; cite it as "model 2.1.6". The source is `GV:n`, `CM:n` or `FS:n`, line n of a frozen document (below), then that document's own evidence.

| Tag | Meaning | May code use it? |
| --- | --- | --- |
| settled | Read exactly, published by the platform's owner, or computed from such values | Yes |
| settled law, input open | The rule is known; which case a live surface is in is not. The row names the case in force | Yes, for the named case |
| settled; … open | Settled except for the part named | Yes, except that part |
| approximation | A chosen simplification or a value measured on footage, with its known error | Yes, under its name |
| open | Not known. The row or [12-open.md](12-open.md) says what holds meanwhile | Only what holds meanwhile |

"P" in a source marks a published statement, W1 to W15 the page it is on. Lengths are material units, drawn as one dp each (assumption G7). "a / b" is dark / light where the row says so.

## Names that look alike

- G1 to G21 are rows of 12-open.md. The popup spec has its own gap list with some of the same ids: inside 10-popup.md a gap id means its §16; elsewhere it is written "§16 G2".
- S01 to S61, P1 to P5 and names with a dash (D-…, FP-…, GG-…, C-…) come from CM. BR01 to BR151 are inputs of its branch table.
- Public variant, material variant 0 to 15, bare base, subvariant and flex variant are five separate numberings.
- In sources: E3 is the materials extract, E5 the transitions extract, RA the resolve-A extract, A followed by N and a number the A ledger, DN the disclosures note. "E3 N04" is not "A N04", and "E3 V01" is not "contract V1".
- The popup was read from build 24B156, all other parts from 23G90. No number is carried from one to the other.

## How a value may change

1. Only a later source that LEAD approved, or a decision by LEAD, changes a value. A screenshot, a taste or a finished build does not.
2. Change the row where the value is stated. It is stated once; other places point to it. Change its tag and source in the same edit, and the worked table if it has one.
3. An open value becomes settled only with its evidence. Until then the app keeps what the row says is in force.
4. A change to §3 to §11 of the popup must be made in the twin too, and its output must be produced again. Row 9.4 is also in `twin/FLUID-SPEC.md`, because the program checks it; keep both equal.
5. When a piece reaches main, update its "On main" table and STATUS.md.

To check the twin: `cd twin && node reference-twin.js | cmp - reference-twin.out`. No output means identical. It takes about 35 seconds.

To check the tree, from the top of the repository: `node check.js . <folder that holds the sources' folders>`. It compares numbers, ids and tags, not sentences: a reworded sentence needs a reader.

## Sources

All under `feedback/issues/` of the Localica workspace (`/mnt/disk1/live/projects/localica/`), outside this repository, frozen; needed only to follow a line number.

| Name | File | sha256 |
| --- | --- | --- |
| GV | `0-fable-localica-glass-variants-d-1224/GLASS-VARIANTS-MODEL.md`, revision D; `derived-tables.txt` and `WEB-SOURCES.txt` beside it | e3f11b7a989aaa4990515450c94dae34bf8d63e645b89266fea30d81fde72776 |
| FS | `0-fable-localica-fluid-spec-f-1223/FLUID-SPEC.md`, revision F | 87191e56ad550a60fa90696e4c0db6af04fed323bc5039149f99fab838486f3c |
| CM | `1005-ios-interaction-parity/astra-1005-canonical/CANONICAL-MODEL.md`; `BRANCHES.tsv` beside it | ad0ae49b01603c9994e3a97373fe317addfa31ad9b7caffa8c82a7f2f42c4f28 |

Where they disagreed, the later approved one won. The list of those cases (`CONFLICTS.md`), the place of every old section (`MAP.md`) and the check script (`check.js`) are at the top of this repository, beside `model/`.
