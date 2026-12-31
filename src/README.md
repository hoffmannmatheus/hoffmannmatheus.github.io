# serra

A quiet walk in the Serra Catarinense, in the browser. Static files only, no server.

    npm install
    npm run dev      # http://localhost:5173/serra/ : the website around it and live source
    npm run build    # writes ../serra, the folder that GitHub Pages serves. Commit both

`_config.yml` next to this folder keeps GitHub Pages from publishing it. `../serra` is generated: edit here, never there.

The walk is `/serra/`, its page is `public/index.html` (the opening words and the menu's "about" text are in there), credits are `public/CREDITS.txt`, controls are listed in `src/menu.js`. `/serra/sleep/` is a page of its own: sound only, no WebGL, slow hours, a fade-out timer.

Keys: tap `1` / `2` for the previous / next hour and `3` / `4` for the weather, or hold them and it runs until you let go. `E` sits down, pets Urso, picks up a stick; a click throws it. `F` free camera. `G` auto walk: space continues to the next view, shift walks faster, any step takes over. `P` picture mode: time stands still; lens, tilt, light, focus, format, `Enter` saves a JPEG up to 3200 px. `Esc` the menu. The right mouse button zooms in.

`;` is the developer view: a live map (animals, who is singing) and, once the mouse is free, sliders for light, air and sound. They multiply the settings of the current hour (`TUNE` in `atmosphere.js`) and are not saved; "copy settings" puts the changed ones on the clipboard. Click the map to jump, `-` / `=` zoom it.

Add `?low` for the light version (phones get it automatically), `#serra-debug` for `window.__serra`.

## Languages

English and Brazilian Portuguese, switched in place by the flags (start page, menu, sleep page) and remembered in the browser. English is the default. `?lang=pt` or `?lang=en` in the address opens a page in that language, and the address follows the flags. Texts in the `.html` files carry their Portuguese in `data-pt` (`data-pt-alt`, `data-pt-href`... for attributes); texts made by the code are in `src/pt.js`, English on the left. `CREDITS.pt.txt` goes with `CREDITS.txt`. `src/lang.js` does the switching and is built as a file of its own.

## Where things are

- `../style.css` colours, type sizes, links and buttons for the whole site, home page included. The walk's own css is at the top of `src/main.js` and uses the same variables.

- `src/main.js` page side: start, keys, holding, prompts, enter/leave. `menu.js` the menu behind Esc. `src/world.js` puts the world together.
- `src/atmosphere.js` `TIMES`: the look of sunrise / 3 pm / sunset / night; `KEYS`: the sun, moon and light in between.
- `src/height.js`, `terrain.js` ground; `treegen.js`, `trees.js`, `leaves.js`, `grass.js` plants; `creatures.js` birds and the capsule modelling; `litter.js` what lies on the ground (grimpas, fallen limbs, sticks, stones, cow pats); `cattle.js` cows, bulls and calves: build, coats, walking, and what they do (`think`); `singers.js` `KINDS`: the perching birds, where they sit, how often and how loud they sing. `audio.js`: plays a sound from its source; `LV`: wind, crickets, frogs. Every sound has a position, and `facing()` makes what is behind you quieter. `dev.js` developer view.
- `pond.js` the açude's water and reeds; its shape and place are `PONDS` in `plan.js`. `creeks.js` cuts creek beds into the terrain and adds water, stones and plank bridges; the lines are `public/data/creeks.json`, where water would run. `farms.js` benches (`BENCHES` in `plan.js`: x, z, view azimuth), houses, sheds, chapel, lamps and chimney smoke; the places are `FARMS` in `plan.js`. The buildings are invented, not real ones.
- `plan.js` where things are: both açudes, the chalé, houses, benches, sitting rocks. Trails, clearings and the trees near the walk are baked: `public/data`.
- `atmosphere.js` `WEATHER`: what each weather adds to any hour. The high clouds (cirrus, altocumulus) and the overcast deck are in `glsl/sky.js`; the cumulus are volumes, in `clouds.js`, and their shadows cross the land (`cloudShade`).
- `clouds.js` the cumulus: 3D noise marched into a map of the sky dome, a strip per frame. `picture.js` picture mode; its soft focus is `dof` in `post.js`.
- `fetch.js` the stick: reach, flight, where it lands. Urso's part is in `dog.js` (`eager`, `chase`, `grab`, `bring`, `drop`, `offer`).
- `dog.js` Urso: `think` decides, `update` moves, `pose` places the legs. `trails.js` the trails as a network. `stroll.js` the walk that walks itself; `STOPS` are its stops.
- `props.js` hilltop rocks, salt trough, gate. `motes.js` insects in low sun, falling leaves, butterflies.
- `noises.js` synthesized wind, water and echo, shared by `audio.js` and `sleep.js`. `sleep.js` `VOICES`, `LONG`, `LEVEL`: which birds, how long each hour lasts, how loud. `BIRDS` in `sleep-page.js`: the less / medium / more choice. `PLACE`: where the steady sounds are. `sleep-page.js` its buttons, `radar.js` the radar, drawn from the same positions the sound uses.
- `src/player.js` the walker: start, speed, radius.
- `public/pics/` the pictures in "about": re-saved without metadata, small square ones beside them.
- `public/` baked data, recordings and `CREDITS.txt` (required attributions, keep it published).
- `tools/audio/cut.py` cuts the recordings.

Coordinates: metres, x east, z south, y up.

## For a soaring version later

- `src/wind.js` already gives a 3D wind at any point, with ridge lift and thermals. Birds, grass and sound read it.
- The terrain reaches about 18 km out from the origin, not just the walking circle.
- `player.js` is only a camera controller, so a glider can replace it.
