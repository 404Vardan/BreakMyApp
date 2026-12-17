"""Rules that hold for any web app."""
from __future__ import annotations

import re

from ..models import Attack, Violation
from ..runner import Outcome
from ..util import match_endpoint, route_template, short

BROKEN_WORDS = re.compile(r"(?<![\w-])(NaN|undefined|null|Infinity|\[object Object\])(?![\w-])")


def broken_values(text: str) -> set[str]:
    return set(BROKEN_WORDS.findall(text or ""))


def check(attack: Attack, out: Outcome, ctx: dict) -> list[Violation]:
    found: list[Violation] = []
    templates = ctx.get("endpoint_templates", [])
    baseline = ctx.get("baseline", {})

    for snap in out.snaps:
        if snap.status in (404, 410):
            found.append(Violation("DEAD_LINK", snap.route, None, f"{snap.path} answered HTTP {snap.status}",
                                   {"status": snap.status, "path": snap.path}, snap.step))
        if snap.status and snap.status >= 500:
            found.append(Violation("SERVER_ERROR", snap.route, attack.field,
                                   f"{snap.path} answered HTTP {snap.status}",
                                   {"status": snap.status, "path": snap.path}, snap.step))
        new_words = broken_values(snap.text) - broken_values(baseline.get(snap.route, ""))
        if new_words and not (snap.status and snap.status >= 400):
            word = sorted(new_words)[0]
            found.append(Violation("BROKEN_VALUE", snap.route, attack.field,
                                   f'{snap.path} shows "{word}" where a real value should be',
                                   {"value": word, "path": snap.path}, snap.step))
        if snap.probe:
            found.append(Violation("HTML_INJECTION", snap.route, attack.field,
                                   f"Typed HTML was rendered as a live element on {snap.path}",
                                   {"path": snap.path}, snap.step))

    for call in out.api + out.requests:
        if call["status"] >= 500:
            endpoint = match_endpoint(call["method"], call["path"], templates)
            body = call.get("body")
            detail = f" · response: {short(body, 80)}" if body else ""
            found.append(Violation("API_SERVER_ERROR", endpoint, attack.field,
                                   f"{call['method']} {call['path']} answered HTTP {call['status']}{detail}",
                                   {"status": call["status"], "request": call.get("json"), "response": body,
                                    "method": call["method"], "path": call["path"]}, call["step"]))

    for asset in out.failed_assets:
        found.append(Violation("BROKEN_ASSET", route_template(asset["page"]), asset["path"],
                               f"{asset['path']} on {asset['page']} answered HTTP {asset['status']}",
                               {"asset": asset["path"], "status": asset["status"], "path": asset["page"]},
                               asset["step"]))

    for err in out.page_errors:
        found.append(Violation("JS_ERROR", route_template(err["path"]), None,
                               f"Uncaught error on {err['path']}: {err['message']}",
                               {"message": err["message"], "path": err["path"]}, err["step"]))
    return found
