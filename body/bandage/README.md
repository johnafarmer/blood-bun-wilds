# Bandage

Wraps the page and everything that goes with it, from the folder with `workspace.blood`:

```sh
blood run --release bandage.main              # seals it all in out/
blood run --release bandage.main -- arcade    # seals the one for the arcade in dist/, without the words behind ?tools=1
blood run --release bandage.main -- serve     # opens the tap on loopback, port 8147. Another number picks another port
```

Use Clang and wasm-ld 19 or newer. If an older Clang comes first, set `BLOOD_CC=clang-20`. Only the WebAssembly link leaves the veins open for the browser. Native tests use the ordinary linker.

| In `out/` | What it is |
| --- | --- |
| `index.html`, `needle.js`, `field.css`, `golden-berry.svg` | the clean dish |
| `skin.css`, `ui/` | what the menus wear: their style sheet, which `skin` writes, and their font and pictures |
| `heart.wasm` | all the Blood there is |
| `bags/` | the worlds, the dogs and the sounds, as the [bank](../bank/README.md) packs them, and the ledger that names them |
| `gills/` | the page of the long wave, with a module and a clean dish of its own. It takes its bags from the ones above |

**The arcade's build** is the same game with other lips. `out/` comes in through `tongue`, which answers to `?tools=1`, and `dist/` through `lips`, which knows none of it. The long wave does the same: `conch` in `out/gills/` tells where Bun is, and `clam` in `dist/gills/` keeps shut. When the arcade's build is packed, both modules and pages are searched for the words of `tongue` and `conch`, and one that is found stops the build. The ordinary build stops when one of them is missing, so the lists stay true.

Its two pages also say where they lie, `/bun-wilds/` and `/bun-wilds/gills/`. The arcade opens `/bun-wilds` as well, and there everything a page asks for by `./` would be looked for one folder too high. To try them, serve `dist/` under that name. Every other build works in any folder.

**The wave is hidden, not shut.** `RIDE_IS_OPEN` in `skin/words.blood` is the one switch. With `true` there, the title shows the wave to whoever finds it, in every build, and its address leads everybody else to the title. With `false` only the test words of the ordinary build lead there, and the build stops when a page, a style sheet or a list says its name.

The bags are packed again in every build, in about ten seconds, so page and bags always belong together.

What to press: space or a gamepad's lower button sets off from the title and jumps, WASD or the left stick runs, shift or the trigger dashes, Q, X or the right face button spins, the mouse or the right stick looks around, P or start pauses. Lose the graphics device, resize, or hide the tab: Bun is where he was.
