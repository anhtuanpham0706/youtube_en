"""Load ElevenLabs and nov.ai.vn settings from .env at the project root without replacing exported values."""

import os
from pathlib import Path
import re

STUDIO = Path(__file__).resolve().parent.parent
SETTING = re.compile(
    r"""^\s*(?:export\s+)?(ELEVENLABS_API_KEY|ELEVENLABS_VOICE_ID|ELEVENLABS_MODEL_ID|NOVAI_API_KEY)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^#"'\r\n]*))\s*(?:#.*)?$"""
)


def load_studio_env(path=STUDIO / ".env"):
    try:
        lines = path.read_text(encoding="utf-8-sig").splitlines()
    except FileNotFoundError:
        return
    for line in lines:
        match = SETTING.fullmatch(line)
        if match:
            key, double_quoted, single_quoted, plain = match.groups()
            value = double_quoted if double_quoted is not None else single_quoted
            os.environ.setdefault(key, plain.strip() if value is None else value)
