"""Scope and budget enforcement. The agent never leaves the allowed hosts and stops when a budget runs out."""
from __future__ import annotations

import re
import time
from urllib.parse import urlparse

from .config import Config

# Paths the agent never visits unless a mission explicitly includes them.
SKIP_PATHS = re.compile(r"/(logout|log-out|signout|sign-out|delete|remove|admin|__demo)(/|$|\?)", re.I)


class BudgetExceeded(Exception):
    pass


class Policy:
    def __init__(self, config: Config, target_url: str, owner_confirmed: bool):
        self.config = config
        self.hosts = set(config.allowlist)
        target_host = urlparse(target_url).hostname
        if owner_confirmed and target_host:
            self.hosts.add(target_host)
        self.target_allowed = target_host in self.hosts
        self.actions = 0
        self.started = time.monotonic()
        self.blocked: list[dict] = []

    def allows(self, url: str) -> bool:
        parts = urlparse(url)
        if parts.scheme in ("data", "blob", "about", "javascript"):
            return True
        return parts.hostname in self.hosts

    def skip_path(self, path: str) -> bool:
        return bool(SKIP_PATHS.search(path))

    def charge(self, n: int = 1) -> None:
        self.actions += n
        if self.actions > self.config.max_actions:
            raise BudgetExceeded(f"action budget of {self.config.max_actions} used up")
        self.check_time()

    def check_time(self) -> None:
        if self.elapsed > self.config.max_seconds:
            raise BudgetExceeded(f"time budget of {self.config.max_seconds}s used up")

    @property
    def elapsed(self) -> float:
        return time.monotonic() - self.started
