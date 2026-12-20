"""One test call to Sarvam AI text-to-speech. Saves Hindi audio to tts_test.wav.

Run from the repo root:  python tools/tts_test.py
The key is read from SARVAM_API_KEY (environment or the repo's .env file).
"""
import base64
import os
from pathlib import Path

from sarvamai import SarvamAI

ROOT = Path(__file__).resolve().parent.parent


def load_env():
    env = ROOT / ".env"
    if env.exists():
        for line in env.read_text(encoding="utf-8").splitlines():
            key, sep, value = line.partition("=")
            if sep and not line.lstrip().startswith("#"):
                os.environ.setdefault(key.strip(), value.strip())


load_env()
if not os.environ.get("SARVAM_API_KEY"):
    raise SystemExit("SARVAM_API_KEY is not set. Add it to .env first.")

client = SarvamAI(api_subscription_key=os.environ["SARVAM_API_KEY"])
text = "नियुद्ध का मतलब है: बिना हथियार के अपना बचाव करना।"

response = client.text_to_speech.convert(
    text=text,
    language_code="hi-IN",
    model="bulbul:v3",
    speaker="shubh",
)

out = ROOT / "tts_test.wav"
out.write_bytes(base64.b64decode("".join(response.audios)))
print(f"request_id: {response.request_id}")
print(f"text: {text}")
print(f"saved: {out} ({out.stat().st_size} bytes)")
