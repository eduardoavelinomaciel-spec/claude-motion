"""Sound for the 08/12 "Dica do dia" Story (7 s). Effects only, every time from the timeline."""

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-story-dica-0812.json"
OUT = "public/caradericaskincare-story-dica-0812.wav"
TARGET_LUFS = -14.0
NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 1046.5]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    put = mix.put
    check = mono("public/audio/mixkit/sfx-modern-click-box-check-1120.mp3")
    sparkle = mono("public/audio/mixkit/sfx-magic-sparkle-touch-3083.mp3", 0, 1.4, fade_out=0.5)
    put(tl["line1"], whoosh(0.45, 500, 2400, peak=0.5), 0.10)
    put(tl["strike"], scratch(0.45), 0.2, -0.2)
    put(tl["line2"], whoosh(0.45, 500, 2600, peak=0.5), 0.10)
    put(tl["accent"], scratch(0.55), 0.10, 0.2)
    put(tl["accent"] + 0.3, sparkle, 0.26, 0.4)
    for i, t in enumerate(tl["dots"]):
        pan = -0.45 + i * 0.15
        put(t + 0.05, check, 0.30, pan)
        put(t + 0.05, blip(NOTES[i], dur=0.3, tau=0.09), 0.07, pan)
    put(tl["footer"], whoosh(0.35, 600, 2400, peak=0.45), 0.08)
    put(tl["footer"] + 0.2, chime([698.46, 880.0, 1046.5], dur=1.6, tau=0.6), 0.09)
