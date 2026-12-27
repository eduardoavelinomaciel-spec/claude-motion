"""Sound for the 19h app Reels: scene bed, soft whoosh into the app, chime on the signature; the trending music goes on in the app.

    APP_ID=2026-12-29 python3 -m sfx sfx/cues/caraderica_app.py
"""

import math
import os

from sfx.samples import load as _load
from sfx.synth import SR, bandnoise, chime

ID = os.environ["APP_ID"]
TIMELINE = "timelines/caraderica-app.json"
OUT = f"public/caraderica-app-{ID}.wav"
TARGET_LUFS = -24.0  # baixo de propósito: a música entra no app

V = os.path.abspath("public/audio/vidiq") + "/"


def rub(dur, fc=1300):
    n = int(dur * SR)
    s = bandnoise(n, lambda k: fc * (0.7 + 0.5 * math.sin(math.pi * k / n)), q=0.7)
    return [x * math.sin(math.pi * k / n) ** 1.5 for k, x in enumerate(s)]


def score(mix, tl):
    kind = next(v["sound"] for v in tl["videos"] if v["id"] == ID)
    d = tl["app"]
    if kind == "agua":
        mix.put(0, _load(V + "pour.wav", 0.5, 3.2, fade_in=0.2, fade_out=1.0), 0.4)
        mix.put(d * 0.55, _load(V + "splash2.wav"), 0.25, 0.1)
        mix.put(d * 0.8, _load(V + "drops.wav"), 0.3, 0.2)
    elif kind == "gota":
        for k in (0.1, 0.45, 0.8):
            mix.put(d * k, _load(V + "drop.wav"), 0.4, 0.1)
    else:
        t, i = 0.2, 0
        while t < d - 0.8:
            mix.put(t, rub(0.8), 0.2, 0.2 - (i % 3) * 0.2)
            t, i = t + 0.95, i + 1

    v = next(x for x in tl["videos"] if x["id"] == ID)
    mix.put(tl["app"] - 0.05, _load(V + "feather.wav"), 0.35)
    for s in v["screens"]:
        if s["at"] > tl["app"]:
            mix.put(s["at"], _load(V + "feather.wav"), 0.18, 0.2)
        if "ringAt" in s:
            mix.put(s["ringAt"], _load(V + "drop.wav"), 0.4)
    mix.put(tl["end"] + 0.15, chime([698.46, 880.0, 1046.5], dur=1.1, tau=0.45), 0.12)
