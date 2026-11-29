"""Sound for the end card (subscribe, like, comment). Times from anime/timeline-end.json.

    python3 -m sfx sfx/cues/endcard.py
"""

from sfx.synth import blip, chime, click, envelope, pad, pop, whoosh

TIMELINE = "anime/timeline-end.json"
OUT = "anime/out/endcard.wav"
TARGET_LUFS = -14.0

WARM = [174.61, 261.63, 349.23, 440.0, 523.25]
TUNE = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0]


def score(mix, tl):
    b, dur = tl["beats"], tl["duration"]
    put = mix.put
    vol = envelope([(0, 0), (1.0, 1), (dur - 3, 1), (dur, 0)])
    mix.put_stereo(0, *pad(dur, [(0, WARM)], volume=vol), gain=0.045)
    t, i = 0.5, 0
    while t < dur - 2:
        put(t, blip(TUNE[i % len(TUNE)], dur=0.5, tau=0.18), 0.05, -0.2 + (i % 3) * 0.2)
        t += 0.8
        i += 1
    put(b["title"], whoosh(0.4, 500, 1800, peak=0.3), 0.1)
    for k in ("sub", "like", "com"):
        put(b[k], pop(500, 1000), 0.18)
    for k, f in (("subClick", 1046.5), ("likeClick", 1174.66), ("comClick", 1318.51)):
        put(b[k], click(2400, 0.03), 0.3)
        put(b[k] + 0.03, chime([f, f * 1.25, f * 1.5], dur=1.0, tau=0.3), 0.07)
    put(b["comClick"] + 0.3, pop(400, 700), 0.15)
