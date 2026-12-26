# The bank

Packs what the art tools export into bags, and lets it out again in the page.

```sh
blood build bank.main -o out/bank
./out/bank assets out/bags
```

The long wave has two bags for its own page, with its sounds and its shore. `shore` is 3,891,862 bytes, against 5,651,986 for the two bags of the coast it is taken from. Both are in the ledger, and no world asks for them.

It runs from this folder's root, where `CREDITS.md` is, writes the bags and their `ledger.txt`, and prints what went in, what came out, and how far off the worst point is. Every shape is squeezed, let out again and held against the original before it is let into a bag. One that is too far off stops the build.

Bun and Rahn each have a basket. It is folded the same way as a bag, and every place, color, joint and weight in it is exactly the one they were combed with.

## The ledger

`ledger.txt` has a line for each bag: its name, its file, its size, its seal, when it is wanted and by which world.

```blood
let ledger = bank.open_ledger(text)?
let at: u64 = 0
while ledger.next(mut at) is .Some(e) {
    if e.when == .Title && e.feeds("forest") { }   // fetch e.file, with e.seal as `integrity`
}
```

`title` is what the first picture waits for, `early` what has to be heard once play begins, and `later` may come while Bun is on his way.

A bag's file name holds the start of its own SHA-256, so it changes when anything inside does and may be cached for good. Ask for the ledger afresh each time, and for a bag the way `cache_for` says. Given the seal as `integrity`, the browser refuses a bag that is not the one meant.

Nothing the worlds use is in two bags. Only `swell` and `shore`, for the page of the long wave, repeat what it needs of the others, so that page need not ask for all of those. What worlds share has a bag of its own: Bun, Rahn, the sounds of the two dogs and of what every world is made of, the grass the forest shares with the coast, the notes the coast shares with the peaks.

`donor/orders.blood` says what goes where. Everything in it needs a line in `CREDITS.md`, and every line there has to belong to something. Otherwise nothing is packed.

## What a player downloads before play begins

In bytes. Those of the first version are models, pictures and sounds, counted by a server while the page loaded, without the three small pictures on the title. The bags have the land in them as well, which the first version worked out in the page.

| World | First version | For the title | Then, before play | Bags together |
| --- | --- | --- | --- | --- |
| Forest | 14,785,274 | 9,099,686 | 1,048,952 | 10,148,638 |
| Coast | 11,403,017 | 7,455,542 | 1,131,277 | 8,586,819 |
| Peaks | 11,715,878 | 8,523,503 | 863,098 | 9,386,601 |

Rahn and the later sounds follow while Bun is on his way.

## Letting it out

```blood
let bag = bank.open(bytes)?
let tray = bank.Tray.new()
bag.thaw(i, mut tray)?
```

`bag.thaw_some(i, mut tray, most)?` lets out the same shape a little at a time and says when it is whole.

`tray.scabs` (or `tray.fluff` for the dogs) and `tray.corners` are ready for a vertex and an index buffer: see `shape.blood` for the attributes. Nothing is parsed, `open` allocates nothing, and one tray serves every shape, so it only grows for the largest. Shapes stand alone. A page can take only those its tier shows, one at a time between frames.

| To get | Do |
| --- | --- |
| a place in meters | `shape.from + at.xyz * shape.span` |
| a place on the picture | `shape.uv_from + uv * shape.uv_span` |
| what to draw at a distance | `bag.piece(n)`, then its `looks` from `first_look` on, nearest first |
| a dog's joints | `bag.joint(n)`, in the order the coat counts them |

A piece's number is its place in the world's kits, first to last, the same as `marrow.Placed.piece`.

## Pictures

```blood
let p = bag.picture(i)
if p.veiled() { bag.develop(p, mut sheet)? }   // sheet is now a whole WebP
else { bag.film(p) }                           // so is this, where it lies
```

`bag.develop_some(p, mut sheet)?` with a `bank.Sheet` does it one row of patches at a time.

Hand the bytes to the browser as a `Blob`, open it with `createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })`, upload it as RGBA8 and let the card make the mipmaps. Decoding happens off to the side, not on the page's own thread.

Colors are the very bytes the art tools wrote. Only the see-through channel, the veil, is squeezed again: at most 16 shades, fitted to the picture, 44 dB at the very least and 50 dB where that is possible. The dogs' is exact.

### Why WebP and not a format the card keeps

Measured on 20 pictures of the forest and the dogs:

| Stored as | Download | On the card | Against the original |
| --- | --- | --- | --- |
| WebP, opened by the browser | 6.1 MB | 4 bytes a pixel | the same |
| Card blocks (BC7, one mode), squeezed as well as we can | 14.5 MB | 1 byte a pixel | 44 to 48 dB on most plain colors, 23 to 36 dB on the relief maps |
| AV1 stills at 42 dB | about a seventh less than WebP on the ground | 4 bytes a pixel | a second loss on top of the first |

Blocks cost more than twice the download and spoil the relief maps, which keep three unrelated numbers in one pixel. Where memory matters more, the plain colors can still be turned into blocks on the card after loading.

## The land

```blood
bag.raise(mut bones)?          // as it was lent, with nothing in it
bag.light(mut plan)?
let seeds = bag.seeds()?       // for skeleton.Field.unpack
```

`bones` is two mebibytes, so it is always lent and never made on the stack. Bones, heights, light and seeds come back to the last bit: the picture, the paws and the dice that sow the plants all read the same heights.

`walk.blood` goes through `marrow.Bones` and `marrow.LightPlan` field by field, and the same steps write and read. A field that is new there has to be added here, and a test says so until it is.

## Sounds

`bag.sound(i)` is the MP3 as it was, right where it lies. Hand the browser a copy to decode, because it takes away what it is given.

## How it gets small

1. **Triangles** say which recent edge they share and which recent point they reach for. New points are numbered as they appear, so most triangles are two tiny numbers.
2. **Points** are guessed from the triangle next door: straight across the shared edge, or like one of its ends. Only the miss is written down. Each group of numbers picks the guess that costs least.
3. **The miss** goes through a coder with 16 kinds to a cell that learns as it goes. What nobody could guess drips past as plain bits.

A bag is as small as it gets. A server that compresses it again gains nothing, so what is on disk is what goes over the wire.

## What it promises

| | World | Dogs |
| --- | --- | --- |
| Places | within 1 mm | exact |
| Directions | within 1 degree | within 1 degree |
| Colors, joints, weights | | exact |
| Places on a picture | within a fifth of a texel | exact |
| Tones | within 1/5000, flat ones exact | |
| Triangles | same ones, same order | same ones, same order |
| Bones, ground, light, seeds | exact | |
