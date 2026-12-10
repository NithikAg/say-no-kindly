# Say No, Kindly

Anesthesia 2026 Hackathon, Prompt 3: What Nobody Taught Us

## Problem
Many of us were never taught how to refuse. We either give in or snap.

## Solution
A private practice space:
1. **Practise** real situations, including the push-back that comes after your first answer.
   You can pick a reply or type your own and get instant, on-device feedback.
2. **See** your clarity, kindness and self-respect scores.
3. **Write** your own real message in a warm, short or firm style, then copy it or send it on WhatsApp.

Also includes six situations, saved progress and best scores, a reply-style result and dark mode.

## Run it
No install or build step. Download the files and open `index.html` in a browser.

To host: GitHub repo → Settings → Pages → Deploy from a branch → `main` / root.

## Structure
| File | Role |
|---|---|
| `index.html` | Page structure |
| `styles.css` | Design, mobile layout, accessibility |
| `data.js` | Scenario content |
| `game.js` | Yes or No quick-fire game |
| `runner.js` | Boundary Runner arcade game |
| `app.js` | Practice flow and message builder |

## Technical choices
- Plain HTML, CSS and JavaScript: fast, with no dependencies.
- Content is separate from logic, so adding a scenario needs no code changes.
- No backend or tracking. Progress is saved in the browser. Typed text stays on the device unless the user sends it via WhatsApp.
- Keyboard friendly and respects reduced motion.

## Disclosure
Built with AI assistance (Claude), including code and scenario text. No other pre-existing boilerplate.

## Limits
Typed replies are checked by simple keyword rules (mainly English), which can misread meaning. Scores are a learning aid, not a psychological assessment.


