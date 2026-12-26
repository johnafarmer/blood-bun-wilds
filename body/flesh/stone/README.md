# Stone and wood

Everything hard that Bun stands on, jumps over or crawls through, set down exactly where his paws feel it.

```blood
let pile = flesh.stone.pile(bones, bag, { name => flesh.stone.forest_trait(name) })?   // once, while loading
let shore = flesh.stone.shore(bones)
stone.add_forest(mut tray, mut film, pile, shore, flesh.stone.thrift(tier), pictures)  // on every new tray, before the ground
film.update(beat, bones, plan)
stone.update(mut film, beat)                                                           // each beat, before film.run()
```

`Piling.step` builds the same pile in small pieces.

On the coast, with `soil` and `spine` from `skeleton`:

```blood
let strand = flesh.stone.strand(bones, bag, soil, spine)?                              // once, while loading, about 0.2 s
// or, in short steps: let s = flesh.stone.Stranding.new(), then s.step(bones, bag, soil, spine)? until it says true, then s.take(bones, bag, spine)
let masonry = flesh.stone.Masonry {}                                                   // on every new tray, and then until it says true:
stone.step_coast(mut masonry, mut tray, mut film, strand, flesh.stone.coast_thrift(tier), covers, pictures)  // pictures as in COAST_PAINT
```

In the mountains, with `floor` from `skeleton.World.Peaks.floor()`:

```blood
let pile = flesh.stone.peaks_pile(bones, bag, soil, floor)?                            // once, while loading, about 0.1 s
// or, in short steps: let c = flesh.stone.Cragging.new(), then c.step(bones, bag, soil, floor)? until it says true, then c.take()
stone.add_peaks(mut tray, mut film, pile, zones, flesh.stone.peaks_thrift(tier), pictures)  // pictures as in PEAKS_PAINT
```

- Keep `flesh.stone.Stone` in the lent memory. `bag` is the world's shapes.
- `pictures` are those named in `FOREST_PAINT`, in that order, each opened with `Photo { color, repeat: true }`.
- `stone.spilled` counts copies that found no draw this beat. It stays zero on every tier from the start to Rahn.

## How it lies

A piece's points are on the card once. All its levels of detail are measured in one box, so one row of 20 numbers stands any of them up. Each beat picks what is drawn, nearest first, and writes only those rows: up to sixteen copies to a draw. `pose.ichor` says what a row holds.

A tap turns each draw for the lens and for every cascade alone. Copies stand nearest first, so a cascade that ends early takes the first few and leaves the rest. Past the first cascade a cliff casts the shadow of its coarsest look.

Two levels of detail share the pixels while one gives way to the other. The pattern moves with the phase of the lens, so smoothing over time dissolves it.

Logs on the water and springy mushrooms need nothing from the shaders of their own. How high a log rides and how far a mushroom is squashed are worked out here, for this beat and the last.

## The coast

- **The arch and the headland** share one shape. It is sculpted in Blender and lies here as `headland.glb`, with its bounds. The coast bag takes those for the arch and keeps the kit's solids. `coast_trait` leaves the walls covered by this shape out of the picture and the shadows.
- **`bay.ichor`**, at the root of `flesh`, says how sand, earth, turf and pebbles lie. The cliffs wear it on their level tops and the ground wears it beside them, by place alone, so no seam shows.
- **One side by chance.** A tile is laid on from three sides, but each pixel reads only one and smoothing over time melts them together.
- **Its depth is settled first.** Cliff stands behind cliff there and costs much to light. The surface is then lit once, just where it is seen. Measured at the headland, that halves the cost.
- **The cave** hides itself: from before its mouth only what shows through the opening is drawn, and deep inside nothing of the land is. Plain boxes in its walls and roof keep the sun off when nobody looks at them.
- **Landmarks** keep their last look from anywhere in the bay. The slim stacks wear a crown of turf made here.
- The bridge gives in the wind, and its shadow with it.
- **A board** lies by the boat, under the rope. `board.blood` makes it. Nobody can touch it.
- **The fringe of grass** along the cliffs' edges is part of their shape. `blades.blood` finds the single blades as a piece is unpacked and draws them slender and bent over. The wind that moves the grass beside them moves them too, by `fringe.ichor`.

## The mountains

- **`alpine.ichor`**, at the root of `flesh`, says how slate, snow and ice are read. The ground wears the same.
- **One number in each point** tells stone, snow, trodden snow, slabs of ice and hanging ice apart, and one shader draws them all.
- **Snow spills over every lip.** `lips.blood` works out how far below a lip each point of bare rock lies, and how much snow hangs there: much from the belly of a column, little in the folds between two.
- **The walls across the gorge** get 35 more crags than Bun can touch, where no shoulder of them reaches his way.
- Their depth is settled first here too. On the ledges that takes the stone from 0.73 to 0.46 ms.
- `Evening`, at the root of `flesh`, has the colors of the sky as the night comes. Ice holds them.

## The shore

`shore` is a map with four numbers for every point of the ground: its height, the waterline, drifting spray, and how near water is. Stone and wood read it to know where they are wet, buried or splashed, so a log that drifts through a creek gets wet as it goes.
