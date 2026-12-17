# Slipstream Arcade | Six games

Choose a game in the top menu. Switching games abandons the current round. Each has a separate local top five and a 30-second clock. Space starts a round. For grid games use a pointer or number keys 1 through 9 in reading order, with 1 at top left.

- Orbit is the original circular timing challenge described below.
- Star Hunt rewards tapping the star among decoys before time expires.
- Echo plays progressively longer patterns to repeat from memory.
- Upcount shuffles nine numbers to clear in order.
- Sky Run uses three lanes. Tap a lane or steer with the arrow keys to evade striped barriers.
- Blackout generates solvable light boards by applying reversible cross-shaped flips to an empty board.

For a demo show the menu, play Orbit, then switch to Echo and Blackout to show how different skills are tested. Random layouts vary between players. Rankings are for casual play.

# Slipstream | Event Mini Game
A visitor has 30 seconds to beat the best flight at the booth. Each successful gate reverses the ship. The player must read the next gap as the ship accelerates. The signed number beside the streak shows how far ahead or behind the local leader they are at that instant.

## Run
Open index.html directly in a modern browser. For a stable storage origin run python3 -m http.server 8080 --bind 127.0.0.1 here and visit http://localhost:8080. No remote dependencies. For GitHub Pages publish the directory containing index.html at the root.

Click Start flight. Press Space or tap the playfield when the white ship reaches the lime gate. White center hits earn double. Enter a nickname or skip. Unattended results close after 20 seconds. The five highest scores and their timestamped hits stay in this browser only. Use Reset scores between events. This is a casual leaderboard, editable by anyone with device access. Use supervised stations.

## Method
Canvas draws original vector shapes and Web Audio synthesizes feedback. The simulation integrates angular velocity against elapsed time, including the interval before each input. Gate half-width is 0.34 radians and perfect tolerance is 0.11. Speed rises from 2 to 4.3 radians per second. A fixed repeating gap sequence makes successive flights comparable. The leader comparison uses recorded cumulative points, so no network or second player is needed.

## Check
Run node verify.cjs with Node 18+ for a simulated two-round test. For browser QA install Python Playwright with pip install playwright and python -m playwright install chromium then run python test.py. Check sound, fullscreen, touch latency and repeated handoffs on the actual device.

## Submission preparation
Category 3. Open this folder in WebStorm. Make a substantive development pass such as tuning the speed curve with real booth playtests, debug advance and tap, and rerun the tests. Document actual tool usage and changes. This package was generated with Codex without a JetBrains IDE. Publish the source with LICENSE, host the build and link a public YouTube demonstration under three minutes. Confirm final rules at https://cloud9.devpost.com/rules.

## Suggested 90-second demo
0–10s Show the offline station and explain the short queue constraint.
10–40s Play one full flight. Show a center hit, reversal and broken streak.
40–50s Save the score.
50–80s Challenge the first run and point out the live score difference.
80–90s Skip results and show the clean handoff.
