# Bun and Rahn

Keep a `dogs.Skeleton`, a `dogs.Bun` and a `flesh.coat.Coat` in the page's memory. Call `flesh.coat.fit` with the basket and the skeleton, then start Bun with that skeleton.

On a new device, call `flesh.coat.open_pictures` once with Bun's basket and two distinct event numbers. On the first number's success call `locks_picture(mut surface)`, on the second call `pile_picture(mut surface)`. Keep both results as `Pictures { locks, pile }`. A negative event number means that picture could not be opened.

For each recording call `coat.add(mut tray, mut film.tape, basket, pictures)`. It chooses the skin, the long locks and the number of layers of fine down from the tray's budget. Only the little silhouette casts a shadow. The skin, the locks and the face receive it.

Each frame, after Bun moves, call `coat.update(bun.pose)` before updating and running the film. Call `coat.cut()` alongside `film.cut()` to start a new view without carrying over the last pose.

## Rahn on the quilt

Keep a separate `dogs.Skeleton`, `dogs.Rahn` and `flesh.coat.Home` in the page. Fit his basket and start him before settling the quilt. He shares Bun's two pictures.

1. Call `home.add(mut tray, mut film.tape, basket, pictures)` with Rahn's basket. This records the light shapes as well as the ones for a close view, sharing the same paints.
2. Call `home.settle` on the same tray and tape, with Rahn, the world's bag of shapes, the two plant pictures in `Cloth`, the quilt placement, the goal, the spare berries' resting places and the ground height function. This is a single fitting. The quilt follows the land before it yields under him. The berries use the same folds and the very same fruit as the ones along the path.
3. Each beat, after `rahn.update(beat)`, call `home.update(mut film, rahn)` before `film.update`. Call `home.cut()` with `film.cut()`. His sight along the path chooses whether he is out of view, resting in the distance, near, or right beside Bun.
