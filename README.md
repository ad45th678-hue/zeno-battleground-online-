# ZENO BATTLEGROUND ONLINE

A starter online multiplayer arena prototype. The new map uses wilderness, trees, rocks and military bunkers (no houses or cars). It includes a mobile joystick, look-around swipe, player avatars and live position syncing with Socket.IO.

## Run locally
1. Install Node.js 18 or newer.
2. Extract this folder.
3. Open a terminal in this folder and run:
   ```bash
   npm install
   npm start
   ```
4. Open http://localhost:3000

To test multiplayer on one Wi-Fi network, open the host computer's LAN IP plus `:3000` on other devices.

## Make it public
Deploy this folder to a Node.js hosting provider that supports persistent WebSocket connections, set the start command to `npm start`, then share the public HTTPS URL. The host must allow WebSocket/Socket.IO traffic.

## Important
This is an early multiplayer prototype, not a finished BGMI-scale battle royale. Players can see each other and their movements are synchronized. Shooting currently shows a shared shot effect; server-authoritative hit detection, matchmaking, accounts, anti-cheat, optimized 50-player networking, and production hosting still need to be implemented. Do not expose it publicly as a competitive game until server-side validation and abuse protection are added.
