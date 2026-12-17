# Tanky

A 2D tank battle for 1–4 players: alone against computer tanks, 2–4 players sharing one iPad, or online with each player on their own device. No build step: it is a static site (`index.html` plus a few assets) that runs on GitHub Pages.

**Play now: https://v1k02.github.io/Tanky/**

## Home screen
The home screen has three big buttons, **Solo vs bots** (you against computer tanks), **Local battle** (everyone around one iPad) and **Online battle** (each player on their own device), plus **Garage**, **Controls** and **Sound**. Your coin balance is in the top-right corner, and tanks roam the arena behind the menu.

## Solo vs bots
Play alone against 1–3 computer tanks (Rusty, Bolt and Sprocket), first to 3, 5 or 7 rounds.
- **Easy:** bots drive slowly, aim loosely and take their time to shoot.
- **Normal:** bots lead moving targets, sometimes dodge shells, try ricochet shots and pick up power-ups.
- **Hard:** quick, accurate bots that dodge most shells, bank shots off walls to hit you behind cover and grab every power-up.

Bots plan routes around walls and water, shoot through crates in the way, and also fight each other. You play with your equipped skin and your controls sit at the bottom (landscape) or below the arena (portrait). Solo wins don't pay coins.

## Modifiers
Every setup screen (solo, local and the online room) has a **Modifiers** bar. It starts folded up and shows which modifiers are on; tap it to open the full list (the game remembers whether you left it open). Turn on any mix of them, or tap **Surprise me** for 2 random ones:
- **Ice Age:** the whole arena turns to slippery ice
- **Super Bounce:** shells bounce 6 times and fly longer
- **One Hit:** every tank has just 1 health
- **Turbo:** tanks drive and turn much faster
- **Trigger Happy:** everyone always has rapid fire
- **Power-up Rain:** power-ups drop every couple of seconds
- **Trick Shots:** shells only hurt after a bounce
- **Night:** solo and online, the arena is pitch black and you only see the area around your own tank (bots can't see in the dark either, so they hunt for you). Once you're knocked out you can watch the survivors. On a shared iPad, where everyone looks at the same screen, it's dark with light around every tank

Active modifiers are shown under the arena name at the start of each round. Online, the room creator picks them and everyone else sees the choice live. Your last choice is remembered.

## Portrait phones and tablets
Tanky also plays with the device held upright. The arena turns a quarter turn so it runs down the screen, and the controls move into the space above and below it instead of covering the map:
- **Online:** the scoreboard runs across the top, the arena sits in the middle and your joystick and fire button are underneath. Turning the device mid-match switches layouts instantly.
- **One device:** with 2 players, one sits at each end of the phone or tablet and each gets their own controls beyond their end of the arena. With 3–4 players, the extra players take the long sides as usual.
- Arranged control positions are saved separately for portrait and landscape.

## Coins and the Garage
- Win an online match to earn coins: 50 for beating one rival, plus 25 for each extra rival (75 with 3 players, 100 with 4). Local battles don't pay coins.
- Spend coins in the **Garage** on tank skins: Polka (100), Racer (120), Camo (150), General (180), Tiger (220), Shark (260), Hot Rod (320), Stealth (400), Chrome (500) and Royal (750). Preview each one in any team colour before buying.
- Your equipped skin is what everyone sees in online rooms. In a local battle, tap a tank on the setup screen to pick its skin from the ones you own.
- Skins keep the team colour on the turret, so players stay easy to tell apart.
- Coins and skins are saved on the device, in the browser's storage. Clearing the browser's site data resets them.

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
Open **Controls** from the home screen, or **Controls layout** from the local setup or pause menu, to change:
- Button size (small / medium / large) and spacing (close / normal / wide)
- Aiming: separate turret stick, or turret fixed to the tank (classic, hold to fire)
- Joystick that follows your finger, or one fixed in place
- Joystick reach (Normal, Large or Huge): how far from the joystick a touch still grabs it. A dashed ring shows the area while the settings are open. Touching the fire button itself always fires
- 2-player seating: short ends or long sides
- Fire button on the right or left hand, per player

Tap **Drag controls to arrange them** to move any joystick, fire button or score badge anywhere on screen (several people can drag at once); **Reset positions** puts them back.

Settings are saved on the device and preview live on the board behind the panel.

## Online play
1. One player taps **Online battle → Create room**. They get a 4-character room code and a link.
2. Up to 3 friends open the link (or tap **Online battle**, type the code and tap **Join room**) on their own phone, tablet or computer.
3. The room creator picks *First to* and the modifiers. Every player then taps **I'm ready**; the battle starts 2 seconds after the last player is ready (tap **Cancel ready** to stop it). Changing a setting un-readies everyone so nobody is surprised.
4. After a match everyone taps **Ready for rematch** to play again, or the room creator taps **Back to lobby** to change settings.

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
