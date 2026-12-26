# Mera 2027 Era

A Snapchat Lens Studio (5.x) face-filter project that predicts your 2027 vibe when you open your mouth — solo or with a friend (with a **Dosti Score 2027** when two faces play together).

## Features

- **Mouth-Triggered Roulette Spin**: Opening your mouth triggers a 1.6-second card spin (`MouthOpenedEvent`) cycling through 7 prediction cards.
- **Weighted Random Outcomes**:
  | Card | Asset | Probability |
  | --- | --- | --- |
  | Main | `card_main.png` | 18% |
  | Paisa | `card_paisa.png` | 16% |
  | Topper | `card_topper.png` | 16% |
  | Travel | `card_travel.png` | 16% |
  | Glow | `card_glow.png` | 16% |
  | Nautanki | `card_nautanki.png` | 15% |
  | Golden | `card_golden.png` | 3% |
- **Two-Player Dosti Score**: Supports up to 2 faces (`Face 0` & `Face 1`). When both faces finish spinning, it displays a `Dosti Score 2027` between 70% and 100%.
- **Tap to Reset**: Tap anywhere on the screen (`TapEvent`) after spinning to reset the cards back to `card_mystery.png`.

## Project Files

- `Mera2027.js` — Main Lens Studio controller script.
- `SETUP.txt` — Quick step-by-step Lens Studio setup checklist.
- `card_mystery.png` — Default unrevealed mystery card texture.
- `card_main.png`, `card_paisa.png`, `card_topper.png`, `card_travel.png`, `card_glow.png`, `card_nautanki.png`, `card_golden.png` — Prediction card textures.
- `lens_icon.png` — Lens icon for publishing.

## Setup in Lens Studio (5.x)

1. Create a new project in **Lens Studio 5.x** and import all `.png` files along with `Mera2027.js`.
2. Add a **Head Binding** (`Face 0`, attach point: top of head), add a child **Image** using `card_mystery.png`, and position it above the head.
3. Duplicate the Head Binding setup for `Face 1`.
4. Add a **Screen Text** near the bottom inside the safe area.
5. Create a **Scene Object**, attach a **Script** component, and select `Mera2027.js`.
6. Bind the script inputs:
   - `results`: `card_main`, `card_paisa`, `card_topper`, `card_travel`, `card_glow`, `card_nautanki`, `card_golden` *(in this exact order)*
   - `mystery`: `card_mystery`
   - `card1`, `card2`: the two head-bound Image components
   - `prompt`: the Screen Text component
   - `ding`: *(optional)* AudioComponent from the Asset Library
7. Test in **Preview** (open mouth to spin, tap to retry) and on a phone with both one and two faces.
8. **Publish**:
   - **Name**: `Mera 2027 Era`
   - **Icon**: `lens_icon.png`
   - **Tags**: `2027`, `newyear`, `prediction`, `bestie`
