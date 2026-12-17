"""Sound for the animated cover of Post 1 "Preciso confessar..." (3 s): a soft key tap per typed word."""

from sfx.samples import load_stereo as load
from sfx.synth import chime, pop, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-post1-capa.json"
OUT = "public/caradericaskincare-post1-capa.wav"
TARGET_LUFS = -14.0


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    key = mono("public/audio/mixkit/sfx-modern-click-box-check-1120.mp3")
    mix.put(0, whoosh(0.6, 300, 1400, peak=0.3), 0.08)
    for i, t in enumerate(tl["words"]):
        mix.put(t, key, 0.22, -0.25 + 0.1 * i)
    mix.put(tl["underline"], scratch(0.5), 0.12, 0.2)
    mix.put(tl["sparkle"], pop(1568.0, 1046.5), 0.2, 0.5)
    mix.put(tl["sparkle"] + 0.05, chime([698.46, 880.0, 1046.5], dur=1.3, tau=0.5), 0.12, 0.3)
