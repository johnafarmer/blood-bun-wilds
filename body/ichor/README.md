# Ichor

The blood of the gods, and of every pixel here. A small shader language in Blood's own syntax. One source gives WGSL for WebGPU,
GLSL ES 3.00 for WebGL2, and a Blood file with both texts, a struct for every uniform block, and a flat description to build a
pipeline from. Nobody who writes a shader asks which of the two is running.

```sh
blood run ichor.main -- body/flesh           # pours every shader in the folder, and writes only what changed
blood run ichor.main -- --check body/flesh   # writes nothing, and says what is stale
```

`flesh/ground/leaf.ichor` is poured into `leaf_ink.blood` beside it, as `flesh.ground.leaf`: the package, the folders, the name. A shared
file leaves ink only when it has something for Blood. Ink whose source is gone is wiped away. The poured files are committed, and a test
here goes through the whole body and finds any beside its source that is not what that source says.

`blood run ichor.main -- leaf.ichor out.blood some.space` pours a single one anywhere.

## A whole shader

```blood
frame { clip: mat4, sun: vec3, time: f32 }        // shared by everything in the picture
material { tint: vec3, bark: texture }            // shared by everything made of it
object { place: mat4 }                            // this one thing

input { at: vec3, normal: vec3, uv: vec2 }        // from the vertex buffers, locations 0, 1, 2
varying { normal: vec3, uv: vec2 }                // from the corners to the pixels
output { color: vec4 }                            // targets 0, 1, ..

fn lit(normal: vec3) -> f32 { max(dot(normal, frame.sun), 0) }

fn vertex() -> vec4 {                             // gives back the place on screen
    varying.normal = mat3(object.place) * input.normal
    varying.uv = input.uv
    frame.clip * object.place * vec4(input.at, 1)
}

fn fragment() {
    let ink = material.bark.sample(varying.uv)
    if ink.a < 0.5 { discard }
    output.color = vec4(ink.rgb * material.tint * lit(normalize(varying.normal)), 1)
}
```

Leave out `output` for a pass that only draws depth, and `fragment` too when nothing is cut out of it.

## Values

- **Types:** `bool`, `i32`, `u32`, `f32`, `vec2` to `vec4`, `ivec2`.., `uvec2`.., `mat3`, `mat4` (columns), rows `[vec4; 3]`, and your
  own `struct Skin { at: vec3, normal: vec3 }`, built as `Skin { at: p, normal: n }`.
- **Numbers** without a point fit wherever a number is wanted: `p * 2`. Nothing else turns into anything by itself: `f32(i)`, `vec3(0)`.
- **Names:** `let x = 1.0`, and it may change later: `x += 0.5`. `const TAPS = 4` at the top is known before anything runs. `PI` is there.
- **Lanes:** `p.xz`, `ink.rgb`, `m[2]`, `row[i]`. One lane can be written: `p.y = 0`.
- **Whole numbers:** `& | ^ << >> %`, the same on every card, below zero too.
- **Choosing:** `if` is a value. `let side = if pixel.front { 1 } else { -1 }` costs no branch when both arms are plain. An `if` whose
  answer is a constant is gone, and so is whatever it kept out, unread. It may stand wherever a value may: in a sum, an argument, a field, an
  index, a `const`. A texture can only be chosen by an `if` of that kind.
- **Loops:** `for i in 0..TAPS { }`, or `0..=TAPS`. There is no other.
- **Functions** return their last value, or leave early with `return`. They can read every block, and take textures.

## Textures

They stand among the other fields of `frame`, `material` and `object`, and bring their own samplers.

| Type | For |
| --- | --- |
| `texture` | a picture. Also `texture<layers>`, `texture<cube>`, `texture<volume>` |
| `texture<depth>` | the depth of what was drawn, as an `f32` |
| `texture<compare>` | a shadow map |
| `texture<raw>`, `texture<whole>` | exact texels: floats that cannot be filtered, or a `uvec4` |

| Read | Gives |
| --- | --- |
| `t.sample(uv)` | the texel, at the right size. Pixels only |
| `t.sample_level(uv, 0)` | at a level you name. Anywhere |
| `t.sample_grad(uv, dx, dy)` | at the size these slopes ask for. Inside an `if`, too |
| `t.nearer(uv, depth)` | from a `compare` texture: 1 where nothing is in front, softened between texels |
| `t.load(ivec2(3, 4), 0)` | one exact texel |

With `layers`, the layer is an `i32` right after the place: `t.sample(uv, 2)`, `t.nearer(uv, 1, depth)`.

`sample`, `dpdx`, `dpdy` and `fwidth` compare neighbouring pixels, so all of them have to be there. Inside an `if` that depends on the
pixel, or after a `return` in one, they are refused.

## Sharing, and variants

`use air` at the top brings in everything from `air.ichor`: its blocks, structs, constants and functions, each file once. It is looked for
beside the shader, then in each folder above, up to the one that holds `package.blood`. The nearest one wins. A file without stages only holds things for others. Pour it too: its Blood has the structs for the blocks written in it, one for
all shaders that use them.

`use rush.wave` in `flesh/swell/` brings in `body/rush/wave.ichor`. A plain name inside that file stays in `rush/`. A check follows both kinds of `use` all the way through.

```blood
use air

choice TAPS = 4                     // what it is when nobody chooses
choice MOTION = false

variants {                          // one shader each, all in one Blood file
    low: TAPS = 0
    high: TAPS = 9, MOTION = true
}

output { color: vec4, motion: vec2 if MOTION }
```

The generated file then has `enum Cut { Low, High }` and `pour(cut)`. An `if` that asks a choice keeps only the arm that is true, and
the other may name things this variant does not have. Fields of `input`, `varying` and `output`, and textures, can hang on a choice.
The numbers in a block cannot, since one struct fills it for every variant.

## Both sides

What floats on the water has to know how high it is, and so does what draws it. Write it once:

```blood
@both fn height(at: vec2, time: f32) -> f32 { sin(at.x * 0.8 - time) * 0.3 }
```

The function works in shaders as any other, and the generated file has it as plain Blood:
`pub fn height(at: math.Vec2, time: f32) -> f32`. It sees only what it is handed: no blocks, no textures, no slopes. It can use
numbers, vectors of floats, rows, structs and constants, and call other functions. The two sides stay within a ten-thousandth of each
other, and `ichor --taste` holds them to it.

## What the card knows

`vertex.index`, `vertex.instance`, and for pixels `pixel.at` (in pixels, from the top left), `pixel.depth` (0 near, 1 far) and
`pixel.front`.

## Spells

`sin cos asin atan2 exp exp2 log2 pow sqrt abs sign floor ceil round fract min max clamp saturate mix step smoothstep length distance
dot cross normalize reflect transpose dpdx dpdy fwidth`. A single number joins in every lane: `max(p, 0)`. One line in
`spells.blood` teaches it another.

## Where things lie

Everything follows WebGPU: depth on screen runs from 0 to 1, y points up there, and the first row of a texture is its top. The GLSL
text turns itself around to match, so with WebGL2 front faces wind clockwise.

When two passes test for equal depth, write `@invariant fn vertex() -> vec4` on both and compute the same position in the same order.
Both paths then round the position alike across the passes. Use `@invariant(!CUT)` to mark only the variants that need it.

The last pass of a frame draws straight to the canvas, and says so: `@canvas fn vertex() -> vec4`. It lands the right way up on both.
`pixel.at` is not for it. Bring the place over in `varying` and multiply it by the size of the picture.

Group 0 is `frame`, 1 `material`, 2 `object`. The numbers are at binding 0, the textures follow in the order written, each with its
sampler right behind it. That order depends only on what is declared, so shaders that share a block's text can share its bindings.
A uniform block holds numbers, vectors, matrices, and rows of `vec3`, `vec4` and `mat4`. The Blood struct has every gap written out, so
its bytes can be sent as they lie.

## Tasting

```sh
blood run ichor.main -- --taste out/taste.html /path/to/chrome --enable-unsafe-webgpu
```

draws every shader in `corpus/` with both kinds of graphics in a real browser, and compares the pictures. A pixel may be 2 of 255 off
and no more. It also asks the card and Blood the same 4096 questions of every function for both sides. Without a browser it only writes the
page, which can be opened anywhere, and `--read` reports what came back there. `taste.js` is a rig, and no game ever loads it.

```sh
blood run ichor.main -- --sip /tmp/sip.html body/flesh          # a Chromium behind the folder, when it lies somewhere unusual
```

has a browser read every shader of a folder in both languages and build a pipeline of each, and draws none. The browser's own stand-in for a
card is enough for that. A test does the same with the whole body, so a text that only a browser would refuse is found before a page is built.
