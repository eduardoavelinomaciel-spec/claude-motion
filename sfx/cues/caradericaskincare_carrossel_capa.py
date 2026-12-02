"""Sound for the animated cover of the "Comece aqui" carousel (3 s)."""

from sfx.synth import chime, envelope, pad, pop, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-carrossel-capa.json"
OUT = "public/caradericaskincare-carrossel-capa.wav"
TARGET_LUFS = -14.0

BED = [174.61, 261.63, 329.63, 392.0, 440.0]


def score(mix, tl):
    dur = tl["duration"]
    mix.put_stereo(0, *pad(dur, [(0, BED)], volume=envelope([(0, 0.6), (0.4, 1), (dur - 0.4, 1), (dur, 0)])), gain=0.04)
    mix.put(tl["underline"], scratch(0.6), 0.12, 0.2)
    mix.put(tl["wordmark"], whoosh(0.4, 600, 2400, peak=0.5), 0.10)
    mix.put(tl["sparkle"], pop(1568.0, 1046.5), 0.2, 0.5)
    mix.put(tl["sparkle"] + 0.05, chime([698.46, 880.0, 1046.5], dur=1.4, tau=0.5), 0.12, 0.3)
