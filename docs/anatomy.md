# Anatomy

Bun Wilds in one language. Blood decides everything, draws everything and builds everything. The page is a clean dish to pour it in.

## The body

Every organ is a folder in `body/`, and one Blood package.

| Organ | What it does | Runs |
| --- | --- | --- |
| `marrow/` | What every other organ is made from: seeds, small maths, the flat shapes they hand each other | everywhere |
| `paws/` | Bun's movement and collision, one fixed step at a time | everywhere |
| `skeleton/` | The worlds: ground, solids, paths, placements, planting, light, and the checks that a level can be finished. The page sows the plants with it, and asks its `floor` what lies under a paw | both |
| `pulse/` | The fixed step, the rules of a run, the delivery, saves | everywhere |
| `nerves/` | Keyboard, gamepad and touch into one `Wish` | everywhere |
| `gaze/` | The camera | everywhere |
| `rush/` | A long wave with one truth for card and board, and Bun riding it: the board, the course, the eye behind it. As warm in there as in `paws/` | everywhere |
| `dogs/` | Bun and Rahn on screen: rig, gait, faces, coat | everywhere |
| `ichor/` | The shader language. One source gives WGSL, GLSL ES 3.00 and the Blood that fills its uniforms | at build |
| `stain/` | The shape of a compiled shader: `ichor` writes it, `arteries` reads it | everywhere |
| `veins/` | The bridge to the browser: handles, calls, events, and `needle.js` | page |
| `arteries/` | Drawing: one set of buffers, textures, pipelines and passes over WebGPU and WebGL2 | page |
| `flesh/` | What a world looks like: light, ground, rocks, plants, water, sky, animals, the finish. `flesh/instep/` is the shore of the ride and the arch over it | page |
| `throat/` | Sound: beds, steps, birds, music | page |
| `skin/` | Title, menus, HUD, touch buttons | page |
| `stamina/` | How much picture the machine has the breath for: a few trial frames before the title, an eye on the card in play, and a watch for the next frame once a card was lost | page |
| `visit/` | Bun is home with Rahn: leads his paws and his picture through the delivery, wherever the quilt lies | everywhere |
| `heart/` | Starts the organs in order and beats once a frame. The only one that knows them all | page |
| `tongue/` | The ordinary way in: the heart, and behind `?tools=1` the words for whoever plays by program, measures or films | page |
| `gills/` | The page of the long wave: a module of its own, so no other world carries a drop of it | page |
| `conch/` | The ordinary way in to it: the gills, and behind `?tools=1` the words for whoever plays by program, measures or films | page |
| `clam/` | The way in to it for the arcade: the gills, and not a word more | page |
| `lips/` | The way in for the arcade: the heart, and not a word more | page |
| `bank/` | Packs models, textures, sound and levels into bags, and reads them back | both |
| `bandage/` | Wraps the built module in its page, puts a whole build in `out/` or, for the arcade, in `dist/`, serves it | at build |
| `friends/` | Test players of every skill. They play Bun, so it is as warm in there as in `paws/` | at build |
| `garden/` | A bench for the drawing layer, with a page of its own. It measures, and no game ever loads it | page |
| `leeches/` | Clings to a browser: plays, films and measures the built page | at build |

An organ depends on `marrow` and on what the table below allows, and on nothing else.

| Organ | May also use |
| --- | --- |
| `skeleton` | `paws` (a level is checked by running it) |
| `pulse` | `paws`, and `skeleton` for its `floor` |
| `rush` | nothing more. Its wave is drawn in `flesh/swell/`, from the same `wave.ichor` |
| `ichor` | `stain` |
| `arteries` | `veins`, `stain` |
| `flesh` | `arteries`, `stain`, `dogs`, `skeleton` for sowing, `bank` for reading, and `veins` for its `Page` and `Tape`, which drawing hands through. Only `flesh/swell/` may read `rush/`, through `use rush.wave` in Ichor. `flesh/instep/` is told by `gills` where the ride has its places and how high its sand lies |
| `throat`, `nerves` | `veins` |
| `skin` | `veins`, and `pulse` for the save |
| `stamina` | `flesh` for its `Pace`, `arteries`, `veins` |
| `visit` | `pulse`, `dogs` |
| `heart` | all that run in the page, `skeleton` for its floor and for sowing, `bank` for reading |
| `gills` | `rush`, `pulse` for the save and for the run to the quilt with `paws`, `skeleton` for its sand, `visit` and `gaze` for the homecoming, `stamina`, `flesh`, `arteries`, `veins`, `stain`, `nerves`, `dogs`, `skin`, `throat`, `bank` for reading |
| `conch`, `clam` | `gills`, `veins`, and `rush` for telling where Bun is |
| `tongue`, `lips` | `heart`, `veins`, and `flesh` for the names of the picture settings |
| `bank` | `skeleton` when packing, nothing when reading |
| `friends` | `paws`, `skeleton`, `pulse`, `rush`, `dogs` |
| `garden` | `veins`, `arteries`, `stain`, and `ichor` while it is built |
| `bandage`, `leeches` | anything |

## Laws

1. **Blood decides, the page carries out.** `needle.js` is the only JavaScript. It opens the module, lends it memory, and passes calls and events through by name. It holds no rule, no number and no word of the game. When no module comes, the words for that stand in the page itself, and the needle only uncovers them. Whatever Blood asks for lies on its tray, and Blood says from which place on: while another picture is made beside the one on screen, each has a stretch of its own, so letting one go never clears what the other holds.
2. **State is flat and lent.** Blood keeps nothing between two calls, so the page lends one zeroed piece of memory and hands it back each time. Everything in it is `@repr(C)`, with fixed arrays and a count beside each. An enum in it is `@repr(u8)`, or the page may not lend it. A field that should not begin at zero is set in `start`.
3. **Never carry a large struct by value.** The stack in the browser is one mebibyte and `Bones` alone is two. Borrow it, or fill it in place.
4. **Nothing allocates in a frame.** Loading may use `Vec`. A step and a frame may not.
5. **The same steps everywhere.** 120 fixed steps a second on every tier. Same seed and same hands, same run. No clock and no browser randomness below `heart`.
6. **One truth for each thing.** Ground, solids, movers and water height come from the same numbers for the picture and for the paws.
7. **Two backends, one source.** Every shader is written once, in Ichor. Everything has to work without compute and without storage buffers, because WebGL2 has neither. WebGPU may do more where that is faster, never where it is needed to be right.
8. **A tier pays only for what it shows.** What a tier turns off costs nothing on that tier.
9. **The same origin only.** No inline script, no `eval`, no workers from blobs, no request to anybody else. The page works under any base path and inside a strict content policy: `script-src 'self' 'wasm-unsafe-eval'`. The arcade's build alone names its place, because the arcade also opens it without the slash at the end, where `./` means the folder above. No threads: the page is not cross-origin isolated.
10. **One binary32 rounding for each operation in `paws`**, in the order written, so the same run gives the same bits in the browser and on the bench.
11. **An organ is only finished once it is sewn in.** Whoever grows a part also hangs it in the `heart`, in the same go or right behind it. On a shelf it is worth nothing: nobody sees it, and nobody notices when something else breaks it.
12. **Whatever moves says where it was.** The picture is smoothed over time, and it follows each thing back by the place it had a beat ago. Give that place, bent and turned as it was then. Without it a thing drags its own ghost behind, or is wiped out while it flies. In a pause nothing was anywhere else.
13. **A canvas gets a new size right before it is drawn on.** The size wipes it. Given behind a finished picture, it shows the player an empty one.
14. **Nothing is drawn on a device that was given back.** Stop first, then let it go: after one frame too many a browser may never call for another. When a card goes by itself, that cannot be helped, so `stamina` waits for the next frame, and the page says so when none comes.

## Space

Meters, seconds, radians. `x` east, `y` up, `z` south. Right-handed. Heading 0 looks along `+z` and grows toward `+x`, so forward is `(sin h, 0, cos h)`. A model faces `+z`, with its origin on the ground under the middle of the body. Bun stands 0.42 m at the shoulder.

## One beat

1. `nerves` turns devices into a `Wish`.
2. `heart` adds real time to a budget and `pulse` runs whole steps: drifters, then `paws`, then the rules. A long frame drops time past 0.1 s.
3. `heart` fills `marrow.Beat` with the state between the last two steps.
4. `gaze` sets the lens.
5. `dogs`, `flesh`, `throat` and `skin` read the beat and never write it.
6. `arteries` sends the frame.

## Tone

**In front it is Bun Wilds:** warm, lush and sweet. The page, its title, its words and the README show no blood at all.

**Behind, it is a bloody mess, on purpose:** the console, the page source, file and function names, comments, build output, errors, test names. It should reward somebody who keeps digging.

- **Nice clean bloody fun.** Clots, drips, transfusions, leeches, x-rays. Dry wit. Nobody gets hurt, nothing is cruel, nothing is sad.
- **Bun and Rahn never bleed.** Not in a file, a name, a comment, a test or a joke. `paws/`, `dogs/` and `friends/` have warm, clean names, and so does every line about either dog elsewhere. When a bloody tool handles a dog's files, it says so kindly: they travel in the `basket`, never in a blood bag.
- **Nothing about death.** No autopsy, coroner, corpse, grave or butcher, in any name, comment or test. This blood is alive.
- **Rahn naps in the sun.** He is safe, warm and content everywhere, and never part of a joke.
- **It is still good code.** A name says what the thing does first and bleeds second. `clot_draws` for merging draw calls is good. `gore7` is not. One joke a file is plenty.
- Never swear words, never real violence, never real medicine that somebody could follow.
- Somebody who finds the hidden parts of the game in the source earned them. The README and the page do not mention them.

## From outside

Pictures, sounds and letters are CC0 or made for this game, and each has a line in `CREDITS.md`. Formulas somebody else worked out are in `THIRD-PARTY-NOTICES.md`.

## Checks

From this folder: `blood check`, `blood lint` and `blood test --release`. Tests that open files or a browser carry the tag `native`, and `blood test --engine vm --skip-tag native` runs all the others without a build. One of them hands every shader to a Chromium, which needs no graphics card for that, only to be on the machine. Pictures and frame times come from a machine with a graphics card. A time has two numbers: the card's own clock, and pictures per second running freely. Never estimate one.
