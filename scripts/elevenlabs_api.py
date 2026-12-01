"""Call ElevenLabs using project credentials and report only safe error fields."""

import json
import os
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from studio_env import load_studio_env

ERROR_CODES = {
    "missing_permissions", "insufficient_permissions", "invalid_api_key",
    "quota_exceeded", "subscription_required", "character_limit_exceeded",
    "insufficient_credits", "voice_not_found",
}


class ElevenLabsError(RuntimeError):
    def __init__(self, endpoint, status, code=None, *, method="POST"):
        self.status = status
        self.code = code
        reason = f" ({code})" if code else ""
        super().__init__(f"{method} {endpoint} returned HTTP {status}{reason}.")


def post_json(endpoint, payload, *, output_format=None, timeout=60):
    return request_json("POST", endpoint, payload, output_format=output_format, timeout=timeout)


def get_json(endpoint, *, timeout=25):
    result, _ = request_json("GET", endpoint, timeout=timeout)
    return result


def request_json(method, endpoint, payload=None, *, output_format=None, timeout):
    load_studio_env()
    key = os.environ.get("ELEVENLABS_API_KEY")
    if not key:
        raise RuntimeError("ElevenLabs key: no. Put ELEVENLABS_API_KEY in .env at the project root (see .env.example).")
    query = "?" + urlencode({"output_format": output_format}) if output_format else ""
    request = Request(
        f"https://api.elevenlabs.io{endpoint}{query}",
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8") if payload is not None else None,
        headers={"Content-Type": "application/json", "Accept": "application/json"},
        method=method,
    )
    request.add_unredirected_header("xi-api-key", key)
    try:
        with urlopen(request, timeout=timeout) as response:
            try:
                result = json.load(response)
            except (ValueError, UnicodeError):
                raise RuntimeError(f"{method} {endpoint} returned invalid JSON.") from None
            cost = response.headers.get("character-cost")
            return result, int(cost) if cost and cost.isascii() and cost.isdigit() else None
    except HTTPError as error:
        code = None
        try:
            detail = json.loads(error.read(65536)).get("detail")
            if isinstance(detail, dict) and isinstance(detail.get("status"), str):
                if detail["status"] in ERROR_CODES:
                    code = detail["status"]
        except (AttributeError, OSError, TimeoutError, ValueError):
            pass
        raise ElevenLabsError(endpoint, error.code, code, method=method) from None
    except (URLError, TimeoutError):
        raise RuntimeError(f"Could not connect to ElevenLabs for {method} {endpoint}.") from None
