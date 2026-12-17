# BreakMyApp

**AI built your app. Our AI breaks it before your users do.**

BreakMyApp is an autonomous QA agent for vibe-coded apps (WoxHack 2026, problem 1.4). Give it a URL. It maps
the app in a real browser with no test scripts, attacks it with three personalities and an API attacker, and
reports only the bugs it can reproduce 2 out of 2 times in fresh browsers, each with steps, a screenshot,
a Playwright trace, the ₹ impact and a fix prompt for your AI coding tool. After you fix something, it
re-tests and tells you what turned green.

The full build spec is [docs/PROJECT_SPEC.md](docs/PROJECT_SPEC.md); the stretch features (Prompt Forensics,
Vaccinate Your AI, Bug Reels, Promise Checker, Human vs AI Duel) are in
[docs/SIGNATURE_FEATURES.md](docs/SIGNATURE_FEATURES.md).

## Run it

```powershell
.venv\Scripts\Activate.ps1
uvicorn demo_shop.app:app --port 8000          # terminal 1: DemoKart, the shop with 12 planted bugs
python -m agent scan http://127.0.0.1:8000      # terminal 2: map, attack, prove, report (--headed to watch)
python demo_shop/fix.py B01 B05                 # "fix" some bugs while the shop runs
python -m agent retest                          # replay the last mission's bugs: fixed ones go green
python tools/score.py                           # compare with the planted bugs -> web/public/scoreboard.json
python demo_shop/fix.py reset                   # bring every bug back for the next demo
uvicorn server.main:app --port 8100             # terminal 3: the backend for the dashboard
```

The backend (FastAPI, SQLite in `breakmyapp.db`) runs missions in the background and streams their events live.
API docs: http://127.0.0.1:8100/docs. Main endpoints: `POST /api/missions` (start), `GET /api/missions/{id}/events`
(live Server-Sent Events, resumable with `Last-Event-ID`), `GET /api/missions/{id}/map`,
`GET /api/missions/{id}/frames/latest`, `GET /api/bugs`, `POST /api/bugs/{id}/retest`,
`POST /api/missions/{id}/retest-all`, `POST /api/bugs/{id}/demo-fix` and `POST /api/demo/reset` (demo shop only),
`GET /api/scoreboard`, `GET /api/artifacts/{path}`.

First-time setup: `python -m venv .venv`, then `pip install -r requirements.txt` and `playwright install chromium`.

Missions are saved in `artifacts/missions/<id>/`: `report.md`, `report.json`, and per bug a `screenshot.png`
(problem outlined in red) and `trace.zip` (open with `playwright show-trace`). Settings come from
environment variables or a `.env` file (see `agent/config.py`): `BMA_ALLOWLIST`, `BMA_MAX_PAGES`,
`BMA_MAX_ACTIONS`, `BMA_MAX_SECONDS`, `BMA_HEADED`, and an optional `GEMINI_API_KEY`.

## How it works (what to tell the judges)

| Role | What it does | Code |
|---|---|---|
| Scout | Follows every same-site link, reads inputs, buttons, links and images, and reads the API description (`/openapi.json`). Puts one item in the cart to see pages an empty cart hides, then opens those again with an empty cart. Passive checks: dead links, missing files, JavaScript errors, server errors. | `agent/scout.py` |
| Hacker | Types weird values into one field at a time: -5, 0, 99999999, 1.5, empty, 10,000 characters, HTML, SQL-like text. Applies promo codes it read on the site again and again. | `agent/attacks/hacker.py` |
| Impatient User | Double-clicks every submit button and counts the records it created. | `agent/attacks/impatient.py` |
| Confused Grandparent | Submits forms empty, puts an email in the phone box and a phone number in the email box. | `agent/attacks/grandparent.py` |
| API attacker | Sends every endpoint malformed requests: wrong types, missing fields, ids that don't exist, extreme numbers, prices from the client. | `agent/attacks/api.py` |
| Rules engine | Decides what is a bug with fixed rules, never an AI opinion: negative money, discount above subtotal, cart price different from the catalogue, one click creating two records, empty form accepted, HTTP 5xx, JavaScript errors, NaN on screen, dead links, missing files. | `agent/rules/` |
| Verifier | Replays every suspect twice in fresh browsers. 2/2 is a confirmed bug, 1/2 a suspected issue, 0/2 is discarded. | `agent/verifier.py` |
| Reporter | Bug card, ₹ impact from observed values only, fix prompt, health score. | `agent/reporter.py`, `impact.py`, `fix_prompt.py` |
| Re-test | Replays a bug's saved steps twice: 0/2 fixed, 2/2 still broken, 1/2 inconclusive. | `agent/orchestrator.py` `run_retest` |

Health = max(0, 100 − 25 × Critical − 10 × High − 5 × Medium − 2 × Low), counting confirmed, unfixed bugs.

**"Did you just hard-code the shop's bugs?"** No. The planted bugs live only in `demo_shop/`. The agent never
reads `planted_bugs.json`; only `tools/score.py` does, after the scan, to count what was found.

**"Is the LLM deciding what's a bug?"** No. It's optional (Gemini, off without a key) and only rewords
explanations. Every bug comes from a rule and a 2/2 replay.

## DemoKart's planted bugs

| ID | Bug | Rule |
|---|---|---|
| B01 | Negative quantity gives a negative total | NEG_MONEY |
| B02 | API crashes for a product that doesn't exist | API_SERVER_ERROR |
| B03 | Today's Deals link leads to a missing page | DEAD_LINK |
| B04 | Double-clicking Place order creates two orders | DUPLICATE_RECORD |
| B05 | The same coupon can be applied again and again | DISCOUNT_EXCEEDS_SUBTOTAL |
| B06 | Sign-up accepts an empty form | EMPTY_FORM_ACCEPTED |
| B07 | A very long review crashes the product page | SERVER_ERROR |
| B08 | A huge quantity shows NaN in the cart | BROKEN_VALUE |
| B09 | Checkout with an empty cart throws a JavaScript error | JS_ERROR |
| B10 | API crashes when quantity is text | API_SERVER_ERROR |
| B11 | API trusts a price sent by the client | TOTAL_MISMATCH |
| B12 | A product image is missing | BROKEN_ASSET |

## Status

Built: the agent (all roles above), DemoKart, re-test, scoreboard tool, the backend with live events (port 8100)
and the dashboard (`cd web; npm install; npm run dev`, port 3000).
Next: the 3D landing page, then the signature features.
