<div align="center">

<img src="assets/readme/banner.svg" alt="BreakMyApp: AI built your app. Our AI breaks it before your users do." width="100%">

<br>

<img src="https://img.shields.io/badge/Python-3.12-ffd400?style=for-the-badge&logo=python&logoColor=black&labelColor=0a0a0a" alt="Python 3.12">
<img src="https://img.shields.io/badge/Playwright-real_Chrome-ffd400?style=for-the-badge&logo=playwright&logoColor=white&labelColor=0a0a0a" alt="Playwright">
<img src="https://img.shields.io/badge/FastAPI-live_updates-ffd400?style=for-the-badge&logo=fastapi&logoColor=white&labelColor=0a0a0a" alt="FastAPI">
<img src="https://img.shields.io/badge/SQLite-storage-ffd400?style=for-the-badge&logo=sqlite&logoColor=white&labelColor=0a0a0a" alt="SQLite">

<br><br>

**An autonomous QA agent for web apps.**<br>
Give it a link. It explores your app in a real browser, tries to break it the way real people would,<br>
and reports only the bugs it can **prove**.

<br>

[Why](#why-breakmyapp) · [Features](#features) · [How it works](#how-it-works) · [Results](#results) · [Getting started](#getting-started)

</div>

<br>

<div align="center">
<img src="assets/readme/terminal.svg" alt="A BreakMyApp test run" width="92%">
</div>

<br>

## Why BreakMyApp

People now ship web apps built with AI coding tools. They look finished, but they often break the moment a real user types a negative number, double-clicks a button, submits an empty form or calls the API directly.

Most testing tools expect you to write or describe tests, set up projects and connect pipelines.<br>
**BreakMyApp asks for one thing: a link.**

## Features

<table>
<tr>
<td width="50%" valign="top">

**🔗 Zero setup**<br>
No test scripts, no configuration, no code. Paste a URL and start.

</td>
<td width="50%" valign="top">

**🗺️ Explores on its own**<br>
Maps every page, form, button, link and API endpoint within your site.

</td>
</tr>
<tr>
<td valign="top">

**🧪 Tests like real people**<br>
Four AI testers misuse your app in four different ways.

</td>
<td valign="top">

**🛡️ Proof, not opinions**<br>
A bug counts only if it happens **2 out of 2** times, each in a fresh browser.

</td>
</tr>
<tr>
<td valign="top">

**₹ Plain-English reports**<br>
Screenshot, exact steps, a replayable trace and what the bug costs you.

</td>
<td valign="top">

**🤖 Fix with your AI**<br>
A ready-made prompt for Cursor, Claude, Lovable or any AI coding tool.

</td>
</tr>
<tr>
<td valign="top">

**🔁 One-click re-check**<br>
After a fix, the same steps are replayed. Fixed bugs turn green.

</td>
<td valign="top">

**📋 Honest coverage**<br>
Lists what it couldn't test instead of claiming everything passed.

</td>
</tr>
</table>

## How it works

<div align="center">
<img src="assets/readme/flow.svg" alt="Explorer, AI testers, rule book, double-check, report" width="100%">
</div>

<br>

| | Tester | What it does |
|:---:|---|---|
| 🟣 | **The Hacker** | Types unexpected values into each field: negative and huge numbers, very long text, HTML. Reuses promo codes. |
| 🔵 | **The Impatient User** | Double-clicks every submit button and counts what gets created. |
| 🩷 | **The Confused Grandparent** | Submits empty forms and puts the right data in the wrong fields. |
| 🔷 | **The Back-door Tester** | Calls the API directly with wrong types, missing fields and prices sent by the client. |

> **The AI proposes. Rules decide.**<br>
> Bugs are confirmed by fixed rules (*a total can never be negative*, *one click can never create two orders*), never by a model's opinion.

| Replays that broke the rule | Result |
|:---:|---|
| **2 of 2** | 🔴 Proven bug |
| **1 of 2** | 🟠 Needs a human look |
| **0 of 2** | ⚪ Ruled out |

**Health score** = `max(0, 100 − 25 × Critical − 10 × High − 5 × Medium − 2 × Low)`, counting proven bugs that aren't fixed yet.

## Results

BreakMyApp ships with **DemoKart**, a test shop with 12 planted real-world bugs, so results can be measured against a known answer key.

<div align="center">

<img src="https://img.shields.io/badge/bugs_found-12_%2F_12-ffd400?style=for-the-badge&labelColor=0a0a0a" alt="12 of 12 bugs found">
<img src="https://img.shields.io/badge/false_alarms-0-3ddc84?style=for-the-badge&labelColor=0a0a0a" alt="0 false alarms">
<img src="https://img.shields.io/badge/proven_twice-12_%2F_12-ff2e2e?style=for-the-badge&labelColor=0a0a0a" alt="12 of 12 proven twice">
<img src="https://img.shields.io/badge/full_test-under_4_min-f2f0e6?style=for-the-badge&labelColor=0a0a0a" alt="Under 4 minutes">

</div>

The agent never reads the answer key. Only the scoring tool uses it, after the test is finished.

<details>
<summary><b>DemoKart's 12 planted bugs</b></summary>
<br>

| ID | Bug | Severity |
|---|---|---|
| B01 | Negative quantity gives a negative total | Critical |
| B02 | API crashes for a product that doesn't exist | High |
| B03 | "Today's Deals" link leads to a missing page | Medium |
| B04 | Double-clicking "Place order" creates two orders | High |
| B05 | The same coupon can be applied again and again | Critical |
| B06 | Sign-up accepts an empty form | Medium |
| B07 | A very long review crashes the product page | High |
| B08 | A huge quantity shows "NaN" in the cart | Medium |
| B09 | Checkout with an empty cart throws a JavaScript error | High |
| B10 | API crashes when quantity is text | Medium |
| B11 | API trusts a price sent by the browser | Critical |
| B12 | A product image is missing | Low |

</details>

## Getting started

**Requirements:** Python 3.12+

```bash
python -m venv .venv
.venv\Scripts\activate            # Windows  (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
playwright install chromium
```

**Run a test against the demo shop**

```bash
uvicorn demo_shop.app:app --port 8000            # start DemoKart
python -m agent scan http://127.0.0.1:8000        # explore, attack, prove, report  (add --headed to watch)
python tools/score.py                             # compare the results with the planted bugs
```

**Fix and re-check**

```bash
python demo_shop/fix.py B01 B05                   # switch on fixes for two bugs
python -m agent retest                            # replay the last test's bugs: fixed ones turn green
python demo_shop/fix.py reset                     # bring every bug back
```

**Run the backend**

```bash
uvicorn server.main:app --port 8100               # API docs at http://127.0.0.1:8100/docs
```

Each test is saved in `artifacts/missions/<id>/`, with `report.md`, `report.json`, and a screenshot and Playwright trace for every bug (`playwright show-trace trace.zip`).

<details>
<summary><b>Configuration</b></summary>
<br>

Settings come from environment variables or a `.env` file:

| Variable | Purpose |
|---|---|
| `BMA_ALLOWLIST` | Hosts the agent is allowed to visit |
| `BMA_MAX_PAGES` / `BMA_MAX_ACTIONS` / `BMA_MAX_SECONDS` | Limits for one test |
| `BMA_HEADED` | Show the browser while testing |
| `GEMINI_API_KEY` | Optional. Only rewords explanations; never decides a bug |

BreakMyApp works fully offline without an AI key.

</details>

<details>
<summary><b>API</b></summary>
<br>

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/missions` | Start a test |
| `GET` | `/api/missions/{id}/events` | Live progress (Server-Sent Events, resumable) |
| `GET` | `/api/missions/{id}/map` | The app map |
| `GET` | `/api/bugs` | Proven bugs |
| `POST` | `/api/bugs/{id}/retest` | Re-check one bug |
| `POST` | `/api/missions/{id}/retest-all` | Re-check every bug in a test |

</details>

<details>
<summary><b>Project structure</b></summary>
<br>

```
agent/          the testing agent
  scout.py        explorer: maps the app
  attacks/        the four AI testers
  rules/          the rule book
  verifier.py     double-checker (2 out of 2)
  reporter.py     reports, ₹ impact, fix prompts
demo_shop/      DemoKart, the test shop with planted bugs
server/         FastAPI backend with live updates
tools/          scoring against the planted bugs
```

</details>

## Responsible use

Only test applications you own or have permission to test. BreakMyApp never leaves the site it was given.

<br>

<div align="center">
<img src="assets/readme/tape.svg" alt="" width="100%">
<br><br>
<sub>Built for <b>WoxHack 2026</b> · Problem Statement 1.4: Autonomous Universal QA &amp; Testing Agent</sub>
</div>
