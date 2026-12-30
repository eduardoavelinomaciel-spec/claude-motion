import math
from sfx.synth import pad, envelope, bandnoise, chime, SR
from brands.mentecura.assinatura import assinatura
TIMELINE = "brands/mentecura/video-01/timeline.json"
OUT = "brands/mentecura/video-01/som.wav"
TARGET_LUFS = -18.0  # baixo de propósito: é um vídeo para acalmar

def breath(dur, f0, f1):
    n = int(dur * SR)
    a = bandnoise(n, lambda k: f0 + (f1 - f0) * k / n, 0.7)
    return [v * math.sin(math.pi * k / n) ** 1.5 for k, v in enumerate(a)]

def score(mix, tl):
    d, cyc = tl["duration"], tl["inhale"] + tl["exhale"]
    F, Dm, Bb = [87.31, 174.61, 261.63, 329.63], [73.42, 146.83, 220, 349.23], [116.54, 174.61, 233.08, 293.66]
    b = tl["breath"]
    chords = [(0, F), (b, Dm), (b + tl["inhale"], Bb), (b + cyc, F), (b + cyc + tl["inhale"], Bb), (tl["end"], F)]
    l, r = pad(d, chords, envelope([(0, 0.6), (1.5, 1), (d - 1.5, 1), (d, 0.6)]), xfade=1.5)
    mix.put_stereo(0, l, r, 0.12)
    for i in range(tl["cycles"]):
        t = b + i * cyc
        mix.put(t, breath(tl["inhale"], 500, 1300), 0.10)
        mix.put(t + tl["inhale"], breath(tl["exhale"], 1000, 350), 0.10)
    mix.put(tl["end"], chime([349.23, 523.25, 698.46]), 0.05)
    assinatura(mix, tl, 349.23)
