# The shore of the ride

The long green shore beside the wave, the arch he rides under, and the sand he comes home to. All of it is the coast's own sand, turf, rock, wood and scrub. The arch is the one new shape, and is carved from a formula while the world loads, so nothing is downloaded for it.

```blood
let places = flesh.instep.Places { arch: rush.ARCH_FOOT, half: rush.ARCH_HALF, high: rush.ARCH_HIGH, rest: rush.REST, quilt: rush.QUILT }
let wading = flesh.instep.Wading.new(places, flesh.instep.CUTS[tier])
while !wading.step(bones, bag, { x, along => rush.beach(x, along) })? {}   // once, while loading, in short steps
let shore = wading.take()
while !shore.step(mut instep, mut masonry, mut tray, mut film, thrift, leaves, covers, rock) {}   // for every recording, before the sky
instep.look_alive(mut film, beat, sea)                                     // each beat, before film.update. `sea` is how high the water stands at the beach
instep.update(mut film, beat)                                              // each beat, after it
```

- Everything it needs is in `shore.bag`, which the [bank](../../bank/README.md) packs beside the worlds' own. `bag` is that bag.
- `covers` are the two stacks filled as `COVERS` says, `rock` the pictures in `PAINT`, and `leaves` is `coast-plants/leaves`.
- `bones` may be empty. What it has placed stands on the shore too.
- The lens has to see 3 km, or the headland beyond the quilt is cut off.

Round the quilt:

```blood
nook.settle(places, bag, { x, along => rush.beach(x, along) })                             // once, while loading
while !nook.step(mut gardening, mut tray, mut film, bag, plants, silver, instep.stone.noise, rahn.pose.place)? {}   // for every recording, after the shore
nook.update(mut film, beat, sun, berries, since)                                          // each beat, before film.update
```

- `silver` are the two pictures of `coast-wood/silver`, for the log.
- `since` is the seconds since Bun let the berries go, and below zero as long as he has them. The bowl is empty until then, and eight fill it.

## Who decides what

The ride says where the arch and the quilt are and how high the sand lies. `places.blood` counts everything else from there. How the land changes along the way is in `chapters.blood`, laid out by hand round the arch and by chance elsewhere, and the few pieces set down by hand are in `dressing.blood`.

- From the water to well past the quilt the sand is the ride's to the last bit, and nothing hard stands on it.
- The door of the arch is 5 m wider to each side and 10 m higher than the ride asks for.
- Past the quilt the sand runs out into the sea as a low point. So the sun goes down over water, seen from the wave, from the barrel and from the quilt.

## How it is made

- **The land** is one strip of rows that follow the water's edge, close together round the arch and the quilt.
- **The arch** is measured layer by layer and cut into triangles where rock meets air. `CUTS` says how coarse, by tier.
- **Cliffs, stacks, boulders and driftwood** go through `Stone.step_shore`. None is ever left out for its distance, so nothing pops in.
- **The last of the sea** (`skim.ichor`) is a thin sheet over the sand that the water may reach. `lap.ichor` says where its edge is right now, and the sand asks there too: dark and shiny just behind the edge, darker for as far as the water ever gets, and never red.
- **Scrub** goes through `flesh.growth.hills`.
- **The corner by the quilt** (`nook.blood`): a low dune with grass and flowers, round stones and a few shells, each set down by hand. The way from the board stays free, wherever it lies. The bowl (`bowl.blood`) is turned from an outline and stands where Bun's berries fall and nobody steps.
- **The log** behind the quilt (`log.blood`) is bent from a table and wears the coast's silver wood. It throws no shadow: the sun stands low behind it, and the two on the quilt would lie in the dark.
- **The gold** comes from `flesh.swell.evening(home)`, more of it with every step from the board to the quilt. The sand has it from the sun, and turns from cream to peach within 46 m of the quilt.
- **One gull** keeps far ahead of the board, and stays over the point in the end.
