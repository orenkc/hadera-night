# מאבן לפלדה (From Stone to Steel)

An original real-time strategy game for the browser, in Hebrew. Lead a settlement through seven eras, from stone clubs to tanks and jets, alone against the computer or with friends through an invite link. It belongs to the classic era-spanning RTS genre; its name, rules, units, models, maps, interface and sound are its own.

## Play with friends

1. On the title screen choose **להזמין חברים**. A six-letter code and a link appear.
2. Send the link. Whoever opens it lands in your lobby, no sign-up.
3. Set the map, teams, colours and computer players, then start. Up to six seats.

Browsers connect to each other directly (WebRTC). The public PeerJS server only introduces them, and its relay is the fallback when a direct line is impossible. Strict company or school networks may still block it. To use your own server add `?peer=https://host/path` to the address (all players).

- A player who drops out has 20 seconds to come back to the same seat (reload the page); then the computer takes over until they return.
- The host may look at another app to send the invite: friends who open the link meanwhile wait and get in once the host is back. If the phone throws the host's page away, reopening it brings back the same lobby or match under the same code.
- If the host is gone, the others keep trying to reconnect, or continue alone against the computer. A computer makes a steadier host than a phone.
- A match against the computer is saved in the browser and can be continued.

## What makes it more realistic

| | |
| --- | --- |
| Ground | Height gives sight and range, hills block direct fire, slopes, fords and rain slow you, woods give cover |
| Supply | Ammunition and food run out away from home; supply wagons and trucks refill and treat troops |
| Morale | Losses, flanking and being surrounded break a squad, and it runs |
| Facing | Hits from the side and rear count more, above all on tanks |
| Ballistics | Arrows, boulders, shells and bombs fly in real time and can be dodged; artillery needs somebody to spot for it |
| Aircraft | Planes carry a few bombs and go back to the airfield to rearm |
| Day, night, weather | Everyone sees less at night and in rain; muskets suffer from wet powder; modern troops have night vision |
| Economy | Everything runs out: a tree holds 100 wood, a stone rock 450, a metal rock 520, an oil deposit 6,000, and a field must be sown again (40 wood) after 600 food. Each spot has room for a few people only: 2 at a tree, 3 at a bush, deer or field, 4 at a rock. Goods are carried by hand to the nearest store, market prices move |
| Fire | A badly damaged building keeps burning until it is repaired |

Win by destroying every enemy production building, or by holding a wonder for eight minutes.

There are no ships in this version: water is an obstacle with fords.

## Controls

Left-drag selects, right-click orders, right-drag sets a line to form up on, `A` then click attacks on the way, `Ctrl+1-9` stores a group. The command card follows the left side of the keyboard by key position, so it works in a Hebrew layout. On a phone: drag to pan, pinch to zoom and turn, tap to select and to order. Names and amounts stand over the resources (`N` hides them). The help screen in the game has the rest.

## Code

- `src/sim/`: the whole match as a deterministic state machine without a browser: map generator, paths, economy, combat, computer player. No `Math.random`, no clock, no `Math.sin`.
- `src/net/`: the host numbers every command and sends the list on; each browser computes the same world. State hashes are compared every five seconds, and a browser that differs or joins late gets the host's full state.
- `src/models/`: people, horses, machines and buildings built in code, with solved arms and baked shading.
- `src/render/`: Three.js on WebGL 2. Scanned ground and building textures, trees drawn from scanned plants, sun and shadows, fire, smoke and weather.
- `src/audio.js`: every sound and the score are synthesised.

```bash
npm run dev                          # then open /steel/
node tools/steel/test/rules.mjs      # one staged check per rule
node tools/steel/test/sim.mjs min=40 # two computer players, twice in parallel, must stay identical
node tools/steel/test/net.mjs        # three browsers over WebRTC
node tools/steel/test/lobby.mjs      # what phones do to a host: dropped lines, reloaded pages
node tools/steel/test/public.mjs     # two browsers through the public introduction server
node tools/steel/test/input.mjs mouse   # real mouse and keyboard; `touch` for a phone
npm run build && node tools/steel/test/dist.mjs
node tools/steel/bake.mjs            # after changing a model
```

`?q=low|mid|high` sets the graphics, otherwise the game chooses by device and adapts the resolution to the frame rate.

## Credits

Ground, wall and roof scans, the plants behind the tree sprites and the sky are from [Poly Haven](https://polyhaven.com) (CC0), listed in `public/steel/CREDITS.json`. Everything else was made for this game. Fonts: Suez One and Heebo (SIL OFL).
