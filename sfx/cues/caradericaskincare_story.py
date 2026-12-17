"""Sound for the Cara de Rica Stories: effects only, no music (no pad). One cue sheet, run once per timeline:

    python3 -m sfx sfx/cues/caradericaskincare_story.py --timeline timelines/caradericaskincare-story1.json --out public/caradericaskincare-story1.wav

Each optional key in the timeline gets its own sound, so every Story timeline works here.
"""

import random

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, pop, whoosh

TIMELINE = "timelines/caradericaskincare-story1.json"
OUT = "public/caradericaskincare-story1.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
NOTES = [523.25, 587.33, 659.25, 698.46]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    put = mix.put
    random.seed(7)
    drop = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.4, fade_out=0.5)
    check = mono(A + "sfx-modern-click-box-check-1120.mp3")

    for t in tl.get("ripples", []):
        put(max(t, 0), drop, 0.38, random.uniform(-0.15, 0.15))
    if "circle" in tl:
        put(tl["circle"], whoosh(0.6, 300, 1500, peak=0.3), 0.08)
    if "label" in tl:
        put(tl["label"], pop(1200, 800, dur=0.06), 0.08)

    put(tl.get("title", 0), whoosh(0.4, 500, 2600, peak=0.5), 0.12)
    if "line" in tl:
        put(tl["line"], whoosh(1.4, 300, 1200, peak=0.5, q=0.6), 0.05)
    if "card" in tl:
        put(tl["card"], whoosh(0.6, 300, 1800, peak=0.6), 0.12)
        put(tl["card"] + 0.3, pop(800, 400), 0.16)
    if "count" in tl:
        for k in range(3):
            put(tl["count"] + k, blip(523.25 - k * 65.4, dur=0.25, tau=0.07), 0.13)
        put(tl["count"] + 3, pop(1046.5, 523.25, dur=0.15), 0.18)
    for i, t in enumerate(tl.get("items", [])):
        put(t, pop(900 + i * 140, 450 + i * 60), 0.2, -0.3 + i * 0.2)
        put(t + 0.02, blip(NOTES[i % 4], dur=0.35, tau=0.1), 0.1, -0.3 + i * 0.2)
    if "sub" in tl:
        put(tl["sub"], whoosh(0.3, 800, 2600, peak=0.4), 0.06)
    for i, t in enumerate(tl.get("checks", [])):
        put(t, check, 0.2, -0.3 + i * 0.2)
    if "fix" in tl:
        put(tl["fix"] + 0.2, sparkle, 0.28, 0.3)
    if "footer" in tl:
        put(tl["footer"], whoosh(0.35, 600, 2400, peak=0.45), 0.09)
        if "count" not in tl and "fix" not in tl:
            put(tl["footer"] + 0.15, check, 0.22, 0.3)
        put(tl["footer"] + 0.2, chime([698.46, 880.0, 1046.5], dur=1.6, tau=0.6), 0.09)
