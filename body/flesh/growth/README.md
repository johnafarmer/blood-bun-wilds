# The forest

Keep a zeroed `Growth` and `Woodland` in the lent memory. Use the same beds, sprigs, stands and cards the page sowed for the forest. The three pictures are clamped. Open `plants/leaves` in color and `plants/relief` as numbers, both upright as stored. Open `trees/woodland` in color with the rows flipped.

```blood
// Each new tray, before the ground.
let leaves = flesh.growth.Leaves { color, relief }
growth.add(mut tray, mut film.tape, forest, leaves, sprigs)?
woods.add(mut tray, profiles, stands, cards)?

// Each beat, before film.update. Use the direction toward the sun from daylight.
let scenery = woods.update(mut film, beat.lens, stands, cards)
growth.update(mut film, beat, beds, sprigs, sun, scenery)
```

All beds share one stream per shape. Each trunk gets a place before the closest crowns and blades spend the rest of the triangle budget. The middle branches serve both the detailed and the simpler lighting draws. A single profile turns toward the lens. Crossed profiles keep their original turn.

WebGPU sends just the occupied rows of each shape. WebGL2 takes all the shapes together in one fresh buffer.

On WebGPU from Medium through Ultra, the meadow, the marram on the dunes and nearby firs in the peaks draw their outlines first. High and Ultra also do this for nearby forest crowns with overlapping sprays. Only the nearest leaves need their relief and light. Both draws bend the same rows. Low and WebGL2 draw each patch once.

The broadleaf sprays and the coastal heath are original paintings made in Blood. `leaflet.blood` grows the twigs, veins and blades. `twigs.blood` puts four paintings of each kind on a sheet with matching relief. One connected spray picks one painting and moves together in the wind. The bark and fruit keep their place on the bank's sheet in the same draw.

On High and Ultra, mature broadleaf trees keep the four corners of each close spray on their lighter branches. Eight views of that tree go onto one sheet at opening time. Its flat shape faces the eye and blends the two nearest views around the tree's own turn. Where two shapes meet they cover complementary pixels.

On High and Ultra the thinnest twigs use one strip of bark. Another layer of small leaves grows on the closest branches. The forest floor has its own original paintings, the fern, young beech, bramble and wood sorrel in `underwood.blood`. Each clump takes its position, tilt, wind and bend from the patch where it grows.

The sun has its own rows of middle branches, chosen by the trees’ distance from Bun. The light through their leaves stays on the same patch of ground as the camera turns or a tree changes detail. The western stands beside the meadow leave an opening for the morning sun. The birches along the path and the young trees still cast their own shade.

The farther woods share one draw. A change of view repacks the stream from the first stand that moved. WebGPU keeps the rows before it on the card. WebGL2 takes the whole visible stretch. When the order holds, only the count has to change.

From Medium up, the outer leaves of the far woods take light from the sunny side of each stand. The pine profiles turn with the eye, with the brighter flecks in the needles catching the sun. The whole profile sways from the root. The mesh follows the clear margins of the woodland sheet to keep the empty sky out of the draw.

## The coast

Use the two pictures from `coast-plants` and the shrubs from the seed bag, each opened with `shrub()`. The five stretches of hills stay on the card. They have no stream to fill each beat.

From Medium up, two crossed views carry each clump of heath. The tallest, widest clumps follow the hollows. `heather.blood` paints the stones, grass and heather into the four sprays at opening time. The two sides of each pine lean together over a tuft at its foot.

```blood
growth.add(mut tray, mut film.tape, coast, leaves, sprigs, .Coast)?
flesh.growth.hills(mut tray, leaves.color, shrubs)

// Each beat, before film.update.
growth.update(mut film, beat, beds, sprigs, sun)
```

Marram and flowers take light from the open sky. Between the eye and Bun a whole tuft folds away. Underwater, each anemone draws in along the second shape it carries. The shells stay put in the wind and the sand sinks as Bun digs.

From Medium through Ultra, the dunes take shape as the bank opens. Each fan and loose blade gets its own arch and shade. Both sides of a seed head taper to a fine tip and bend with the stalk beneath it.

## The mountains

Use the two pictures from `peaks-plants` and the groves from the seed bag, each opened with `card()`. Open `peaks-trees/woodland` in color with the rows flipped. Keep `air`, twelve floats, in the lent memory. Write the evening colors there each beat, four numbers apiece for zenith, horizon and glow.

```blood
growth.add(mut tray, mut film.tape, peaks, leaves, sprigs, .Peaks)?
flesh.growth.mountains(mut tray, mut film.tape, growth, sprigs, profiles, groves, air)

// Each beat, before film.update.
growth.update(mut film, beat, beds, sprigs, sun, groves.len().to_u32() * 2)
```

The low sun finds even firs behind the eye. Each keeps two cones inside its crown for the shadow. A run under a bough shakes the heavy snow loose in patches. For the snow in the air, take `growth.powder[0..growth.puff_count.to_u64()]` after the update. A bough's puffs have no `push`; those of the mountains' animals do.
