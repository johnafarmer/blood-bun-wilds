# Leeches

They cling to a browser of their own, without a window or a sound, and draw out what a built page knows. From the folder with `workspace.blood`:

```sh
blood run --release leeches.main -- --page NAME=WHERE --out DIR     # pictures and frame times
blood run --release leeches.main -- --page NAME=WHERE --play all    # a friend plays it, title to ending
```

`WHERE` is a folder with a built page, or an address. Give `--page` again to hold two versions side by side.

| To | Say |
| --- | --- |
| see only one world, or places of your own | `--world peaks`, `--places FILE` with lines of world, meters and a name |
| choose the picture setting, the graphics and the size | `--tier ultra`, `--backend webgl2`, `--size 1920x1080` |
| time longer, or go round all pages in turn | `--frames 120`, `--rounds 3` |
| film three seconds from each place with a key held | `--film 3 --hold KeyW` |
| play with one device | `--play keyboard`, `gamepad` or `touch` |
| send one who whirls where it helps, or all the way for fun | `--play all --friend whirls`, `merry` |
| go through all three worlds in one page, three times round | `--play keyboard --tour 3` |
| take the card away in the middle of a run | `--play keyboard --lose 20` |
| change worlds many times without playing them | `--play keyboard --tour 10 --stay 3` |
| see whether the camera and Bun do as the hand says | `--wander keyboard`, `gamepad`, `touch` or `all` |
| choose how the browser treats the mouse | `--mouse held`, `refused`, `claimed` or `all` |
| share a card with others | `--turn FILE`, locked for each run and let go of in between |

In `DIR`: a picture for each place, `index.html` with all of them side by side, `chart.txt`, and `frames.csv` with every single frame.

**What a time means.** The page is held and given one frame at a time, and each is timed until the card is done with it. It is the whole cost of a frame, with nothing overlapping. A busy machine shows in it, so every chart says how busy it was. Compare only what was taken in the same sitting, and go round more than once.

**Where a friend gets the ground from.** A page of Blood carries it in its bags, and he plays on that, so a built folder is all a machine needs. For a page without bags, or one at an address, the worlds are raised from the lists of pieces in `assets/`.

**What a page has to understand** is in `tongue.blood`. It is opened with `?tools=1`. A page packed for the arcade does not answer to that.

**What a played run tells.** The clock, the falls and the berries stand beside `bench`, the same friend without any page. A real page gives him a picture only every other step, so he is a second quicker or slower and may meet another berry. Below the table are the late frames by stretches of 10 m, and what the page weighed before and after. The gamepad is a stand-in for the browser's own list of them, and a phone here is a size and fingers, not a phone.

**What a tour counts.** Back at the title after every visit: the handles Blood holds, its memory, canvases, nodes, sounds and the loops among them, devices, buffers, textures and pipelines, all as the browser finds them alive after clearing up. The first two rounds may still grow, since code that has once run keeps a few small things. Whatever has grown by one a round after that is named, and the tour fails. Blood's memory is never given back, only used again, so it is judged only in a tour of six rounds or more, by its second half.

**What a mouse can do.** It goes in whole pixels and stops a little beside the page, where the screen would end. A page asks the browser to hold it, and there are three answers. `held`: it stands still and every movement arrives, for as long as the hand likes. `refused`: the browser says no. `claimed`: the browser says yes and lets the mouse run on all the same, so the page believes it and hears nothing more past the edge. Near the edge such a browser pushes the mouse back, in vain, and every push reaches the page as a move of nothing, so there are some of those as well. The last two are put in front of the browser's own words before the page's script runs. A tour and a stroll go once with each. Where nothing holds the mouse, the hand first tries whether the camera follows it as it is, and else drags with the button down.

**What a stroll tells.** He looks round left and right three times, whips round, runs back, circles, hops and dashes while he turns, stops in the middle of a turn and goes on, and runs with every key there is while the camera looks three ways. Each line holds what the hand asked for against what the camera did, in degrees, and says how long the camera stood still under a moving hand, how far it leapt by itself in one frame, and how far Bun ran off the way he was sent. Clear ground is not empty, so a stone may push him aside for a moment. Hold a page against another on the same ground before you blame it.

**Another browser.** `--browser` takes any program that answers like a Chromium. A small one of your own that hands everything on to Firefox or WebKit will do. Friends, strolls and mice are the same there. What the browser weighs is not told, so those numbers say nothing, and a tour has nothing to count. That WebKit draws and thinks like Safari's but is not Safari, and a thumb is an event made in the page.

A run fails when the page reports an error, draws without a card, draws with the wrong graphics, or when the friend does not get home.
