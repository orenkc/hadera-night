# ינשוף: משלוחים בחדרה, ביום ובלילה

> The same site also holds a second, separate game: [מאבן לפלדה](steel/README.md), a real-time strategy game under `/steel/`.

**[Play / לשחק](https://orenkc.github.io/hadera-night/)**

A night-shift delivery rider on a scooter in Hadera, Israel. Three.js, WebGPU with an automatic WebGL 2 fallback, Hebrew RTL interface, for phones and computers.

The map covers Eco Park and all of Beit Eliezer: 3.8 square kilometres, 58 km of streets, 2,461 buildings. Choose on the start screen which neighbourhood the shift starts in.

Take an order, collect it, deliver it, type the door code, get paid. There is no last shift: a day passes in ten real minutes, the next one follows, and the money is saved in the browser.

- **Map:** the map button (or **N**, or a click on the minimap) opens the whole area. Pick a place from the list or touch any street, and the arrow takes you there.
- **Garage (orange on the map):** softer suspension, cheaper damage, a road computer that warns of cameras and cuts fines, tyres, engine, heated box. Three levels each.
- **Courier office (green):** hire up to eight couriers. They ride the real street graph from shop to door, you meet them on the road, and they bring in money, a little even while the game is closed. They can be trained and given faster scooters.

- **Late:** the payout drains every second after the deadline, and after 75 seconds the customer cancels.
- **Food:** crashes, kerbs, slides, hard turns and hard braking spoil it. Its condition sets the tip.
- **Door codes:** customers often text the wrong one, then an excuse with the right one.
- **Near miss:** passing a moving car with less than about a metre to spare pays a bonus that grows with a streak.
- **Police:** running a red light, passing a speed camera or patrol car above 58 km/h (the limit is 50), and riding on pavements all cost money. Cameras are marked on the minimap.
- **Other fines:** hitting cars or people, falling, cancelled orders.

## Day, night and weather

- **Sun:** follows the real sky over Hadera for today's date, so sunrise, sunset and shadow angles are right. Lamps and windows come on at dusk.
- **Weather:** clear, clouds, drizzle, rain, thunderstorm, fog and sharav (desert dust). It changes by itself, or pick one under the settings. **T** steps through them.
- **Roads:** rain soaks them within half a minute, the sun dries them slowly. Wet roads mirror the city and grip less, and customers tip more in the rain.
- **"עכשיו בחדרה":** the present time and the actual forecast from [Open-Meteo](https://open-meteo.com) (CC BY 4.0). Only this option makes a network request, and it carries nothing but the town's coordinates. Without a connection the weather is invented and the game says so.

The city runs on its own: 24 cars, taxis and patrol cars, three buses that serve the stops, 56 pedestrians (fewer of each on phones) who wait for green, and signals in the Israeli order (blinking green, yellow, red, red with yellow).

## On a phone

Open the address in Chrome or Safari and hold the phone either way round.

- **Left thumb:** touch anywhere in the lower left and drag to steer.
- **Right thumb:** throttle, brake, slide.
- **Orders and door codes:** tap them.
- **Look around:** drag in the middle of the screen. The round buttons at the top pause, change the camera and mute.
- **Install:** use "Add to Home Screen" for a full-screen icon. iPhones only go full screen this way.

Phones get smaller textures, a shorter detail range, fewer cars and a simpler mirror, about 21 MB of files on the first visit (13 MB where the host compresses). The resolution adapts to the frame rate. Tested on emulated phones in both orientations; frame rate on real phones has not been measured.

## Film mode

Press **V**, or the button on the start screen, for a vertical 9:16 camera with nothing drawn over the picture. Add `?film` to the address to open straight into it.

| Key | Action |
| --- | --- |
| B / N | Next shot / lock the current one |
| G | Autopilot, or ride it yourself |
| K | Start and stop recording, 1080 x 1920 with sound |
| V | Leave |

The recorder saves MP4 where the browser can encode it, otherwise WebM.

## Run

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `dist/` (any static host; it must be served over http, not opened as a file).

| Key | Action |
| --- | --- |
| W / ↑ | Throttle |
| S / ↓ | Brake, then reverse |
| Space | Rear brake: with steering it slides the tail |
| A D / ← → | Steer, or turn on the spot when stopped |
| E / X | Take or skip an order |
| 0-9 | Door code (or click the keypad) |
| M | Mute |
| Mouse drag | Look around |
| C / R / H / Esc | Camera / back to road / hide HUD / pause |

There is gamepad support (triggers, stick, A to accept or enter the code), not yet tested on real hardware. URL switches: `?webgl` forces WebGL 2, `?q=low|mid|high` sets quality, `?dpr=1` pins resolution.

## What is real and what is invented

- **Real (OpenStreetMap, through Overture Maps):** street centrelines and names, one-way directions, bus stops, the park, building footprints, paths and pond, for Eco Park, the streets around it and Beit Eliezer. Two of the signal sites are real.
- **Assumed:** OSM lists a floor count for only 34 of the 2,461 buildings. The rest are estimated from the footprint and seeded by building id, so heights in Beit Eliezer are mostly guesses, and so are its tiled roofs.
- **Horizon:** the four tall chimneys of the Orot Rabin power station stand in their true direction and roughly their true height (250 to 300 m). Their spacing is an estimate, and so are the hills.
- **Planting:** invented. Each street has one main kind of tree, sometimes after its name. Palms, eucalyptus, cypress and citrus are typical of the area, but not surveyed. Jacarandas flower all year here.
- **Invented:** the other signalled crossings, speed cameras, bus routes, house numbers, customers, traffic, façades, balconies, shops, signs, the delivery brand, parked cars, lamp and tree positions, kerb lines and road widths. Nothing was traced from Street View or Google imagery.

## Credits

- Map data © OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright), via Overture Maps release 2026-12-16.0. `public/data/ecopark.json` is a derived database under the same licence.
- PBR scans and the night HDRI: Poly Haven, CC0. Full list in `public/textures/CREDITS.json`.
- Models (scooter, rider, cars, ficus trees, street props) and the leaf atlas are original, generated by the Blender scripts in `tools/models`.
- Fonts: Heebo, Rubik, Secular One, Suez One, Karantina, Varela Round, all SIL OFL.

## How it works

- `src/render/lights.js`: every lamp and signs in a 2D grid, shaded per pixel; the nearest lamps swap to real shadow-casting lights.
- `src/render/materials.js`: wet ground with puddles and roughness-stretched planar reflections, interior-mapped windows, rain beads.
- `src/render/env.js`, `daylight.js`, `sky.js`, `rain.js`: one set of sun, sky and weather numbers read by every material, the travelling sun shadow, the drawn sky and the rain. `src/game/weather.js`: sun position and weather, testable without a browser.
- `src/render/post.js`: closed-form light haze, fog, bloom, AgX grade.
- `src/world`: façades from footprints, kerbs, extruded and tube-bent Hebrew signs.
- `src/game/ride.js`: scooter dynamics (lean with inertia, tyre slip, kerbs, falls). `traffic.js`: cars on the street graph and near misses. `shift.js`: orders and money. `texts.js`: everything people text you. `sound.js`: all audio, synthesised.
- `src/world/blocks.js`, `bldgen.js`, `bldworker.js`, `stream.js`: silhouettes for the whole city, light facades around the rider and full detail next to them, built per block in a worker and dropped again. Kerbs, paint and sign letters stream the same way.
- `tools/map/bake.mjs`: works out shop fronts, door lamps and delivery addresses ahead of time (run it after `build.py`). `src/world/mask.js`: road or pavement underfoot, from a run-length file.
- `src/ui/touch.js`: thumbs. `public/textures/m`: phone-sized textures.
- `src/render/uber.js`: one material for all hard surfaces, so a car is one draw call. `people.js`: pedestrians with baked vertex animation.
- `src/game/signals.js`, `peds.js`, `police.js`, `autopilot.js`, `director.js`, `film.js`: city systems and cameras.
- `src/game/business.js`: money, upgrades and couriers. `src/ui/shop.js`: their panels. `src/world/crew.js`: couriers on the road.
- `src/world/roads.js`: street graph with one-way streets, routing.
- `tools/map`, `tools/textures`, `tools/models`: the asset pipeline.

## Tests

```bash
node tools/test/play.mjs shots/tmp
```

Plays a full delivery in Chromium with real key presses, reading the code off the chat bubble, and saves screenshots. Add `--webgl` for the fallback, `--deliveries=3` for more.

- `map.mjs`: the big map on a computer and on phones held both ways.
- `business.mjs`, `career.mjs`: prices, couriers, days and saving, in numbers and in the page.
- `soak.mjs`: ten-minute stretches at simulation speed. `live.mjs`: the normal real-time loop.
- `moments.mjs`: slide, near miss, late payout, fall, audio levels, camera at every stop.
- `ride.mjs`: controls and collisions. `shots.mjs`: fixed views.
- `feel.mjs`, `traffic.mjs`, `city.mjs`, `law.mjs`: physics, traffic, city life and every police rule in plain Node.
- `smooth.mjs`, `heavy.mjs`, `cost.mjs`: frame-time spikes and geometry budgets. `cine.mjs`, `record.mjs`: film mode and the recorded file. `ui.mjs`: window sizes. `life.mjs`, `tour.mjs`: photographs.
- `sky.mjs`: sunrise times, weather rules, the forecast and a full day in one shift.
- `phone.mjs`: the phone version on an emulated device, driven by real multi-touch, for example `node tools/test/phone.mjs shots/tmp "iPhone 14 landscape"`.
