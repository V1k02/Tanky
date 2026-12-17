# Tanky

A 2D tank battle for 2–4 players, either sharing one iPad or online with each player on their own device. No build step: it is a static site (`index.html` plus a few assets) that runs on GitHub Pages.

**Play now: https://v1k02.github.io/Tanky/**

## Play
- Lay the iPad flat in landscape. With 2 players, sit at the left and right ends; 3–4 players also take the bottom and top edges.
- Drag on your round pad to drive. Tanks have momentum: they accelerate, brake and drift. Pull the stick backwards to reverse.
- Drag the fire button to aim the turret separately (a dotted line shows the ricochet path), let go to shoot. A tap fires straight ahead.
- 5 shells per load. When the gun is empty it must reload (about 2 s); a partly used gun slowly tops up while you hold fire.
- Shells ricochet off walls twice and bounce off each other, and can hit you on the rebound.
- Surfaces: ice is slippery, mud is slow and grippy, water stops tanks but shells fly over it.
- 12 arenas: Dunes, Courtyard, Fortress, Maze, Ruins, Frozen Lake, Mud Flats, Oasis, Ice Rink, Swamp, Glacier, Crossfire.
- Shoot crates for power-ups: shield, repair, triple shot, rapid fire (faster shooting and reloading).
- Last tank standing wins the round; first to 3/5/7 rounds wins the match.

Keyboard (for testing on a computer): Red = WASD, Q/E turret, Space fire; Blue = arrows, comma/period turret, Enter fire.

## Controls layout
Open **Controls layout** from the main menu or the pause menu to change:
- Button size (small / medium / large) and spacing (close / normal / wide)
- Aiming: separate turret stick, or turret fixed to the tank (classic, hold to fire)
- Joystick that follows your finger, or one fixed in place
- Joystick reach (Normal, Large or Huge): how far from the joystick a touch still grabs it. A dashed ring shows the area while the settings are open. Touching the fire button itself always fires
- 2-player seating: short ends or long sides
- Fire button on the right or left hand, per player

Tap **Drag controls to arrange them** to move any joystick, fire button or score badge anywhere on screen (several people can drag at once); **Reset positions** puts them back.

Settings are saved on the device and preview live on the board behind the panel.

## Online play
1. One player taps **Play online → Create room**. They get a 4-character room code and a link.
2. Up to 3 friends open the link (or tap **Play online**, type the code and tap **Join room**) on their own phone, tablet or computer.
3. The room creator picks *First to* and taps **Start battle**.

How it works: devices connect directly to each other with WebRTC using [PeerJS](https://peerjs.com) (bundled in `vendor/`). The free PeerJS cloud server only introduces the devices; if a direct connection is impossible (some mobile or office networks), PeerJS's public relay is used. The room creator's device runs the game, so it should be the one with the steadiest connection, and it has to stay in the foreground: if that tab or app is put in the background, the match freezes for everyone.

Online play does not work when the game is opened inside Claude (that sandbox blocks WebRTC); use the GitHub Pages address.

Self-hosting the matchmaking server (optional): run [`peer`](https://github.com/peers/peerjs-server) somewhere and add `?peerhost=your.host&peerport=443&peerpath=/` to the game URL.

## Hosting on GitHub Pages
The repository is ready to serve as is (`.nojekyll` makes GitHub serve the files unchanged).
1. On GitHub open the repository → **Settings → Pages**.
2. Under *Build and deployment* choose **Deploy from a branch**, pick the branch with the game and the **/ (root)** folder, then **Save**.
3. After a minute the game is live at `https://<your-user>.github.io/<repo>/`. Open it in Safari on the iPad and use **Share → Add to Home Screen** for a full-screen app with its own icon.

## iPad tips
- Turn off **Settings → Multitasking & Gestures → Gestures** (or use Guided Access) so four-finger swipes don't switch apps mid-battle.
