<p align="center">
  <a href="https://arcade.johnf.work/bun-wilds/"><img src="docs/pictures/cover.webp" width="100%" alt="Bun Wilds in cream and gold letters with small green leaves, and a blueberry between two sprigs under them. In warm evening light Bun, a small cream dog with caramel ears, sits on a patchwork quilt under a huge oak and tilts his head, beside his big shaggy brother Rahn, who naps with his chin on his paws. Wildflowers and tall grass grow all around."></a>
</p>

<h2 align="center"><a href="https://arcade.johnf.work/bun-wilds/">Play it in your browser</a></h2>

A sunny browser game about a small dog gathering blueberries for his older brother.

Play as Bun, a small cream dog with caramel ears, running, hopping and dashing through a huge lush forest, a sunny coast and snowy peaks. Gather blueberries along the way and bring them to Rahn, his older, bigger, shaggy brother, who naps in the sun at the end of each world, wakes just enough to enjoy them, and dozes off again with Bun curled up beside him. There are no enemies, no lives and no score to beat, and nothing to install.

## The worlds

![Bun in each of the three worlds. He splashes through a clear forest stream toward a stepping stone, trots over warm sand to a wooden footbridge with his paw prints behind him, and slides across a dark blue lake under green northern lights.](docs/pictures/worlds.webp)

- **Forest:** Run through meadow grass, cross stepping stones and leafy branches, and pass a waterfall into a quiet clearing.
- **Sunny coast:** Bound over dunes, tide pools and driftwood, dig berries from sandy mounds, and ride sea spouts to a warm beach.
- **Snowy peaks:** Leap through deep powder, slide down a frozen stream and across a wide clear lake under northern lights, and reach a warm cabin.

## How to play

| | Keyboard and mouse | Gamepad | Touch |
| --- | --- | --- | --- |
| Run | `W` `A` `S` `D` or the arrows | left stick | left thumb |
| Look around | mouse | right stick | right thumb |
| Jump, and hop again in the air | `Space` | bottom button | jump button |
| Dash, and dig | `Shift` | left button | dash button |
| Spin | `Q` | right button | spin button |

Hold jump to go higher. A spin in the air gives Bun one more jump. A fall puts him back at the last berry bush with every berry kept.

The game needs a browser with WebGPU or WebGL2. It sets its picture to what the machine can do, and the menu has the settings, a left-handed layout among them.

## Built in Blood

The whole game is written in [Blood](https://blood-lang.org), a real programming language, which sounds dramatic for a sunny game about blueberries. Movement, camera, renderer, a shader language called Ichor, sound, menus and build tools are all Blood. The only JavaScript in the game is `needle.js`, 117 lines that pass browser calls through to one WebAssembly module. The module is 5.6 MB, or 0.84 MB squeezed with Brotli, and draws with WebGPU or WebGL2.

How it all hangs together is in [docs/anatomy.md](docs/anatomy.md). Wear boots.

## Build and run

On Linux you need [Blood](https://blood-lang.org) 0.0.21, and Clang and wasm-ld 19 or newer. Where Clang has a number in its name, as on Ubuntu, say which with `export BLOOD_CC=clang-19`.

`tools/transfusion.sh` brings exactly that Blood into a folder of your choice, checks its seal and prints where it is. `blood pkg fetch` gets the few packages the build tools use:

```sh
export PATH="$(tools/transfusion.sh "$PWD/.blood/kit"):$PATH"
blood pkg fetch
```

Then build the game into `out/` and serve it at <http://127.0.0.1:8147>:

```sh
blood run --release bandage.main
blood run --release bandage.main -- serve
```

And the checks:

```sh
blood check && blood lint && blood test --release
```

Some tests hand the shaders and small pages to a Chromium. It has to be able to draw, with a graphics card or with a Vulkan driver that does without one (`mesa-vulkan-drivers` on Ubuntu).

## Credits and license

Made by John Farmer. The source is available for noncommercial use, under the [PolyForm Noncommercial License 1.0.0](LICENSE.md).

Required Notice: Copyright (c) 2026 John Farmer (https://arcade.johnf.work/bun-wilds/)

Outside textures, sound recordings, font and instrument samples are CC0. [CREDITS.md](CREDITS.md) thanks everybody by name and says how the rest was made. A few formulas keep licenses of their own, in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
