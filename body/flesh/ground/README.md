# The ground

The crust everybody stands on, drawn from the very heights Bun's paws read.

```blood
let crust = flesh.ground.crust(bones, soil, soil.shade(solids), spine, flesh.ground.FOREST_COVER)   // once, while loading
land.add_forest(mut tray, mut film, crust, flesh.ground.SPREADS[2], pictures)                       // on every new tray
film.update(beat, bones, plan)
land.update(mut film, beat.lens)                                                                    // each beat, before film.run()
```

- `crust` takes about a fifth of a second. `Crusting.step` does the same in small pieces, so a page can go on showing how far it is.
- Keep `flesh.ground.Land` in the lent memory. The crust can go once the card has it, or stay for the next tray.
- `pictures` are those named in `FOREST_PAINT`, in that order, each opened with `Photo { color, repeat: true }`.
- `SPREADS` goes by tier, low to ultra.
- Offer the ground after what stands on it. A rock in front then saves the floor behind it.

## What lies on it

```blood
let strewer = flesh.ground.Strewer.new(move field, move litter)                 // once. It owns lists: keep it in a box
let weave = flesh.ground.weave(bones, floor, spine, soil, shade)                // once, while loading
ridges.add(mut tray, mut film, weave, pictures[0])                              // both before the ground
crumbs.add(mut tray, mut film, flesh.ground.STREWN[2], pictures[0])
ridges.update(mut film, beat.lens)                                              // each beat, with the land
std.hot.with_box_mut<flesh.ground.Strewer, ()>(kept) { mut s => crumbs.update(mut film, mut s, beat.lens) }
```

- **Crumbs** are loose leaves and pebbles, strewn by `skeleton` in squares of 2 m round the lens. A square is strewn once and kept until it is left behind. Only the row of new squares costs anything.
- **Ridges** are roots across the path and soil gathered round heavy stones: low strips laid over the hillside, drawn as far as 16 m. They lie in the card from the start, tied into squares of 8 m.
- Keep `Crumbs` and `Ridges` in the lent memory.

## How it lies

The land is cut into patches 16 m wide, each woven at four levels of detail. Every level keeps all points of the rim, so any two patches close without a skirt. A square that bows by more than a centimeter gets a heart, a point in its middle. A steep patch stays fine at any distance until the triangles run out.

All patches at all levels lie in one buffer. Each beat a few taps are turned to the patches in view, nearest first. Nothing is sent to the card for it.

## The coast

```blood
let beach = flesh.ground.beach(bones, bag, soil, soil.shade(solids), spine)       // once, while loading, about half a second
// or, in short steps: let b = flesh.ground.Beaching.new(), then b.step(bones, bag, soil, shade, spine) until it says true, then b.take()
let covers = flesh.ground.Covers { colors, reliefs }                              // two stacks, in the order of COVERS
stone.step_coast(mut masonry, mut tray, mut film, strand, thrift, covers, rock)   // until true, and first: the land reads its shore and noise
land.add_coast(mut far, mut tray, mut film, beach, flesh.ground.SPREADS[2], stone, strand.cave, bay.words(), shallows, covers, rock)
land.update(mut film, beat.lens)                                                  // each beat, before film.run()
far.update(stone.hall, beat.lens)
```

- `prints.add(mut tray, mut film, tier, bay.words(), shallows)` before the sea, and `spray.add(mut tray, mut film, bones.seed, stone.noise)`. Each beat, before `film.update`: `prints.update(mut film, beat, bones)` and `spray.update(mut film, beat)`. Keep `Prints` and `Spray` in the lent memory. Prints last a minute and a half on dry sand and go where the tide washes. Sand flies back past Bun with every stroke of his paws.
- `colors` and `reliefs` come from `surface.stack(768, 768, 5, ..)`. Layer by layer they hold `COVERS`, and in the second those with `-n` behind their name. `rock` is `flesh.stone.COAST_PAINT`. `bay` is `flesh.soundings(bones)`, and `shallows` comes from it.
- Keep `flesh.ground.Far` in the lent memory.
- **`bay.ichor`** says how each cover lies, for the land and for the tops of the cliffs, so the ground runs on under a rock without a seam. **`cave.ichor`** does the same for the light in the sea cave and its wet stone.
- **Wet sand** follows every wave by `surf.ichor`. A low sun on it is held to its own gold.
- **The far land** is one coarse mesh from where the detailed ground ends. Beside the cave its squares are cut upright.
- A steep green hillside keeps no dark smear beneath its rocks. The grass hides most of that shade.

## The mountains

```blood
let snow = flesh.ground.peaks_snow(bones, bag, soil, floor)                       // once, while loading, about a quarter of a second
let laying = flesh.ground.Laying {}                                               // on every new tray, a part at a call until it gives back both
land.step_peaks(mut drifts, mut trail, mut laying, mut tray, mut film, snow, zones, tier, pictures) // .Some([footing, marks]), pictures as in PEAKS_PAINT
trail.update(beat, snow.blanket)                                                  // each beat, before film.run()
land.update(mut film, beat.lens)
drifts.update(mut film, beat)
trail.run()
```

- `Snowing` lays the same snow in short steps: `step(bones, bag, soil, floor)` until it says true, then `take()`. Keep it in a box meanwhile.
- `bag` is the mountains' shapes, `floor` is `skeleton.World.Peaks.floor()`. Keep `flesh.ground.Drifts` and `flesh.ground.Trail` in the lent memory, and `snow.blanket` as long as the world is open.
- **`Blanket`** is the snow as it is drawn: loose powder on top of what Bun stands on, banks grown into the land, and the edges of open water rounded off. It also says where the ice is, how far its shore, and where water is open. The mirror on the ice starts from here.
- **Pictures, not points,** tell snow, slate, ice and open water apart, so no edge follows the grid.
- **His trail** is a picture of the 64 m around him that wraps at its edges: how far the snow is pressed, what was pushed up beside it, and the cuts of his paws in ice. `Trail` draws a few marks on it in a small tape of its own, and only in a beat that leaves some. The clock his paws fall by is `marrow.Patter`, the same his steps are heard by.
- **The fine snow** round him, 14 m wide on high, takes its heights from pictures, so his furrow is a real dent and nothing is sent when it moves with him. The wide ground ducks out of its way. Low goes without.
- **The hills beyond** are one coarse sheet under it all. Its last 32 m thin out over the sky behind, drawn a second time as a veil. Nothing is dotted away.
- **The lips** of snow over the ice are a strip of their own along the shore, since no height can overhang.
- **`ice.ichor`**, at the root of `flesh`, has the depths of the ice, its cracks and the cuts of Bun's paws, for the ground and for whoever lays the mirror on it.

## What was tried

Skipping layers that another one hides, with `sample_grad` inside branches, gave the same picture and was up to a third slower on WebGL2. All layers are read.
