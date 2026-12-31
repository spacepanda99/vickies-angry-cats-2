# Vickie’s Angry Cats 2 — Revenge of the Raccoons

This editable browser game starts from the original game at 6db5241. The sequel has a separate local save, a new opening cartoon and 16 new levels. Play in landscape.

## Play or edit

Run `python3 -m http.server 3000 --bind 127.0.0.1` here and visit http://127.0.0.1:3000/. Use `?level=3` through `?level=16`, or any other valid level number, to jump into a level for testing. The original unlock code 7272 also works on a locked level.

- Edit `workshopLevels()` in sequel.js to change the layouts, cat order, and machines. The same file contains the opening skit and workshop artwork.
- game.js handles the physics, cats, menus, camera and scoring. backdrop.js draws the room.
- Run `python3 tools/standalone.py ../Vickies-Angry-Cats-2.html` to rebuild the single-file edition with the project's audio and fonts embedded.
- With Python Playwright and Chromium installed, run `python3 tests/campaign.py` to simulate winning shots and check local duel state. The tests do not contact Firebase.

## Multiplayer

Play a friend uses the original game's Firebase service, rooms and lobby. The sequel filters players and checks room versions, with separate local player and room keys. Before a separate public launch, configure an independent Firebase backend in duel.js and review the database rules. This package does not deploy anything. The online mode needs an internet connection.

## Install and update

Use GitHub Pages with the main branch and the repository root as the publishing source. Open the published HTTPS page in Chrome, then choose Install app (on some phones, Add to Home screen → Install). The purple CeCe icon launches the sequel independently of the original.

Online launches fetch the latest published code. Returning to a backgrounded app checks for changed files and waits until the menu to reload if a level or duel is in progress. Offline launches use the saved game files. Some audio may be unavailable until played online. Keep the same site address and Chrome profile to retain local progress. The downloadable single-file HTML edition is a snapshot and cannot update itself.

Run `python3 tests/install.py` with Playwright and Chromium to check installation, simulated releases, offline startup and saved progress.
