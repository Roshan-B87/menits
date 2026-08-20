"""
Rate Limiter for LLM API calls.
Prevents Groq API from being overwhelmed by rapid requests.
Uses a sliding-window approach per user.
"""

import time
import os
from collections import defaultdict
from fastapi import HTTPException

# Configuration via environment variables
MAX_REQUESTS_PER_MINUTE = int(os.environ.get("RATE_LIMIT_PER_MINUTE", "10"))
MAX_REQUESTS_PER_HOUR = int(os.environ.get("RATE_LIMIT_PER_HOUR", "60"))
GLOBAL_MAX_PER_MINUTE = int(os.environ.get("GLOBAL_RATE_LIMIT_PER_MINUTE", "30"))


class RateLimiter:
    """
    Sliding-window rate limiter.
    Tracks request timestamps per user and globally to enforce limits.
    """

    def __init__(self):
        # Per-user request timestamps
        self._user_requests: dict[str, list[float]] = defaultdict(list)
        # Global request timestamps
        self._global_requests: list[float] = []

    def _cleanup(self, timestamps: list[float], window_seconds: int) -> list[float]:
        """Remove timestamps outside the sliding window."""
        cutoff = time.time() - window_seconds
        return [t for t in timestamps if t > cutoff]

    def check_rate_limit(self, user_id: str) -> None:
        """
        Check if the user (and globally) is within rate limits.
        Raises HTTPException(429) if limit is exceeded.
        """
        now = time.time()

        # ── Global rate limit (per minute) ──
        self._global_requests = self._cleanup(self._global_requests, 60)
        if len(self._global_requests) >= GLOBAL_MAX_PER_MINUTE:
            raise HTTPException(
                status_code=429,
                detail="The AI assistant is experiencing high demand. Please wait a moment and try again."
            )

        # ── Per-user rate limit (per minute) ──
        self._user_requests[user_id] = self._cleanup(self._user_requests[user_id], 60)
        per_minute_count = len(self._user_requests[user_id])

        if per_minute_count >= MAX_REQUESTS_PER_MINUTE:
            raise HTTPException(
                status_code=429,
                detail=f"You're sending messages too quickly. Please wait a moment before trying again. "
                       f"(Limit: {MAX_REQUESTS_PER_MINUTE} messages per minute)"
            )

        # ── Per-user rate limit (per hour) ──
        hourly_timestamps = self._cleanup(self._user_requests[user_id], 3600)
        if len(hourly_timestamps) >= MAX_REQUESTS_PER_HOUR:
            raise HTTPException(
                status_code=429,
                detail=f"You've reached the hourly message limit. Please try again later. "
                       f"(Limit: {MAX_REQUESTS_PER_HOUR} messages per hour)"
            )

    def record_request(self, user_id: str) -> None:
        """Record a successful request for rate tracking."""
        now = time.time()
        self._user_requests[user_id].append(now)
        self._global_requests.append(now)

    def get_remaining(self, user_id: str) -> dict:
        """Get remaining request counts for a user (useful for response headers)."""
        self._user_requests[user_id] = self._cleanup(self._user_requests[user_id], 60)
        per_minute_used = len(self._user_requests[user_id])

        hourly_timestamps = self._cleanup(self._user_requests[user_id], 3600)
        per_hour_used = len(hourly_timestamps)

        return {
            "per_minute_remaining": max(0, MAX_REQUESTS_PER_MINUTE - per_minute_used),
            "per_hour_remaining": max(0, MAX_REQUESTS_PER_HOUR - per_hour_used),
        }


# Singleton instance
rate_limiter = RateLimiter()
