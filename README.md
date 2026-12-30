# UGH! EVOLVE!

Every great invention takes 10 seconds. The sabre-tooth won't wait. A one-thumb stone age game for phone browsers.

**Play it:** https://blacksamson.itch.io/ugh-evolve
**Trailer:** https://youtu.be/7_1viRswiIM

Built for [Slapjam #4](https://itch.io/jam/slapjam-ai-4) (theme: "10 Seconds") by Black-Samson, with an AI coding assistant.

![A caveman lets go at the last moment and bonks a leaping wolf](media/perfect-bonk.gif)

## How to play

1. **Hold** to work on your invention. The clock climbs towards 10.00.
2. **Let go** to bonk a beast when it leaps at you.
3. Let go at the last moment for a **PERFECT**, which gives you a second and a ham.

A bite costs two seconds, and three bites end the age. Let go for too long and your work slips backwards. On a computer, use the mouse or the space bar. P pauses.

## The theme

Ten seconds is not a timer running out. It is what the player is trying to reach, five times, while something with teeth tries to stop them.

| Age | You invent | You fight with | New danger |
|---|---|---|---|
| 1 | Fire | A bone | Wolves leap |
| 2 | Spear | A torch | Sabre-tooths bluff. A sleepy, purring cat is faking. |
| 3 | Bow | A spear | Bats come in pairs |
| 4 | Wheel | A bow | A mammoth's slow charge tempts you to let go too early |
| 5 | Art | A wheel | All four beasts, in a fixed order you can learn |

Between ages there is a 10-second fishing round and a 10-second dinosaur ride. Food brings friends, and each friend blocks one bite. Endless mode, both bonus rounds and every single age can also be played from the menu.

| | | |
|---|---|---|
| ![A x3 PERFECT bonk](media/shot-1-perfect.png) | ![Bats swooping at night](media/shot-2-bats.png) | ![Riding a dinosaur over a rock](media/shot-3-dino.png) |

## How it works

There is no game engine and there are no image or audio files. The whole game is one 96 KB HTML file, font included.

- **Pictures** are drawn on a canvas by code, 60 times a second on a typical screen.
- **Sounds and music** are made live with the Web Audio API. The music gains an instrument in every age.
- **Rules** run in fixed steps, 120 times a second, so the game plays the same on slow and fast phones.
- **Best scores** stay in the player's own browser.

Danger is never shown by colour alone. A real attack also shows a "!" and makes a sound, and a bluffing sabre-tooth has half-closed eyes.

## Measured results

`test/balance.py` plays each age 200 times with simulated players. A "new player" reacts in about 0.4 seconds and is late for 30% of attacks.

| Age | New player wins | Average time | Fast mashing wins |
|---|---|---|---|
| 1 Fire | 185 of 200 | 16.3 s | 0 of 200 |
| 2 Spear | 190 of 200 | 14.6 s | 0 of 200 |
| 3 Bow | 200 of 200 | 13.7 s | 0 of 200 |
| 4 Wheel | 200 of 200 | 18.0 s | 0 of 200 |
| 5 Art | 200 of 200 | 13.3 s | 0 of 200 |

Simulated players are tidier than people, so real players will lose more often than this. The results vary a little between runs.

### The bug a real phone found

The first version passed every simulated phone test, but holding did nothing on a real iPhone. The code trusted one kind of touch signal, which a phone can cancel or lose. The game now uses touch events for fingers, and `test/touch.py` replays the awkward cases.

## Run it

Open `index.html` in a browser. To rebuild it after changing `src/`:

```
python3 scripts/build.py
```

This also makes `dist/ugh-evolve-itch.zip`, ready to upload to itch.io.

To run the tests:

```
pip install -r test/requirements.txt
playwright install chromium
python3 test/touch.py
python3 test/balance.py
python3 test/playthrough.py
```

## Project layout

```
index.html      the finished game, made by the build script
src/            the game in readable parts
  1-rules.js      tuning numbers, ages, beasts and scoring
  2-sound.js      every sound and the music
  3-draw-tools.js canvas helpers
  4-beasts.js     wolf, sabre-tooth, bat and mammoth
  5-caveman.js    the hero, his tools and the tribe
  6-scenes.js     backdrops, menus and the ending
  7-bonus.js      fishing and the dinosaur ride
  9-main.js       touch, mouse, keyboard and the game loop
scripts/        the build script
test/           balance, touch and full playthrough tests
media/          cover, screenshots and page art
```

To change how the game feels, start with `CFG` at the top of `src/1-rules.js`.

## Credits

- **Direction:** Black-Samson chose the stone age setting and the features, and tested on a real phone.
- **Claude (Anthropic):** game design help, code, artwork, sound and trailer.
- **Kokoro:** the AI narrator's voice in the trailer.
- **Font:** [Slackey](https://fontsource.org/fonts/slackey), under the Apache License 2.0. A copy is in `src/fonts`.
